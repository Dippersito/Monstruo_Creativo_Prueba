'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function Sidebar() {
  const { user, permissions, logout } = useAuth();

  if (!user) return null; 

  const isAdmin = user.role === 'admin';

  const canRead = (module: 'inventario' | 'ventas' | 'cobranzas') => {
    if (isAdmin) return true; 
    return permissions?.[module]?.canRead === true; 
  };

  return (
    <nav className="flex flex-col w-64 h-screen p-4 bg-gray-900 text-white shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Prueba MC</h2>
        <p className="text-sm text-gray-400">{user.nombre}</p>
      </div>

      <ul className="flex flex-col gap-2">
        <li>
          <Link href="/" className="block px-3 py-2 rounded-md hover:bg-gray-700">Dashboard</Link>
        </li>

        {canRead('inventario') && (
          <li>
            <Link href="/inventario" className="block px-3 py-2 rounded-md hover:bg-gray-700">
              Inventario
            </Link>
          </li>
        )}

        {canRead('ventas') && (
          <li>
            <Link href="/ventas" className="block px-3 py-2 rounded-md hover:bg-gray-700">
              Ventas
            </Link>
          </li>
        )}

        {canRead('cobranzas') && (
          <li>
            <Link href="/cobranzas" className="block px-3 py-2 rounded-md hover:bg-gray-700">
              Cobranzas
            </Link>
          </li>
        )}

        {isAdmin && (
          <li>
            <a 
              href={process.env.NEXT_PUBLIC_PAYLOAD_URL + '/admin'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block px-3 py-2 rounded-md text-yellow-400 hover:bg-gray-700"
            >
              Admin Panel (Payload)
            </a>
          </li>
        )}
      </ul>
      <div className="mt-auto">
        <button 
          onClick={logout} 
          className="w-full px-3 py-2 text-left text-red-400 rounded-md hover:bg-gray-700"
        >
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}