'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User, Permissions } from '@/interfaces';

interface IAuthContext {
  user: User | null;
  permissions: Permissions | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<IAuthContext>({
  user: null,
  permissions: null,
  isLoading: true,
  login: async () => false,
  logout: () => {},
});

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [permissions, setPermissions] = useState<Permissions | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const fetchUserAndPermissions = async () => {
    try {
      setIsLoading(true);
      const meRes = await fetch(`${PAYLOAD_URL}/api/users/me`, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (!meRes.ok) throw new Error('No autenticado');

      const { user: userData } = await meRes.json();
      setUser(userData);

      if (userData && userData.role === 'user') {
        const permsRes = await fetch(
          `${PAYLOAD_URL}/api/permissions?where[user][equals]=${userData.id}`
        );

        if (!permsRes.ok) throw new Error('Error al buscar permisos');

        const { docs: permsData } = await permsRes.json();

        if (permsData && permsData.length > 0) {
          setPermissions(permsData[0]);
        } else {
          setPermissions(null);
        }
      } else {
        setPermissions(null);
      }

    } catch (error) {
      setUser(null);
      setPermissions(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserAndPermissions();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${PAYLOAD_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        console.error('Error en el login');
        return false;
      }

      await fetchUserAndPermissions(); 
      return true;

    } catch (error) {
      console.error('Error de red en el login:', error);
      return false;
    }
  };

  const logout = async () => {
    await fetch(`${PAYLOAD_URL}/api/users/logout`, { method: 'POST' });
    setUser(null);
    setPermissions(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, permissions, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};
