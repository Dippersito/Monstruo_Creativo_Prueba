// components/ProtectedPage.tsx
'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface PageAuthProps {
  children: React.ReactNode;
  permission?: {
    module: 'inventario' | 'ventas' | 'cobranzas';
    operation: 'canRead' | 'canCreate' | 'canUpdate' | 'canDelete';
  };
}

export default function ProtectedPage({ children, permission }: PageAuthProps) {
  const { user, permissions, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.push('/login');
      return;
    }

    if (permission) {
      if (user.role === 'admin') {
        return;
      }

      const hasPermission = permissions?.[permission.module]?.[permission.operation];

      if (!hasPermission) {
        router.push('/unauthorized');
        return;
      }
    }

  }, [user, permissions, isLoading, router, permission]);

  if (isLoading || !user) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>;
  }

  return <>{children}</>;
}
