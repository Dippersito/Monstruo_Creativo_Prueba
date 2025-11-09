// app/inventario/page.tsx
'use client';
import { useEffect, useState } from 'react';
import ProtectedPage from '@/components/ProtectedPage';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';

interface InventoryItem {
  id: string;
  nombre: string;
  sku: string;
  precio: number;
  stock: number;
}

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

function InventoryPageContent() {
  const { user, permissions } = useAuth();
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const isAdmin = user?.role === 'admin';
  const canCreate = isAdmin || permissions?.inventario?.canCreate;
  const canUpdate = isAdmin || permissions?.inventario?.canUpdate;
  const canDelete = isAdmin || permissions?.inventario?.canDelete;

  useEffect(() => {
    const fetchItems = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${PAYLOAD_URL}/api/inventory-items?page=${page}&limit=10`);
        const data = await res.json();
        setItems(data.docs);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error('Error fetching items:', err);
      }
      setIsLoading(false);
    };
    fetchItems();
  }, [page]);

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-100 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Gestión de Inventario</h1>
          {canCreate && (
            <button className="px-4 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700">
              Crear Nuevo Item
            </button>
          )}
        </div>
        {isLoading ? (
          <p>Cargando inventario...</p>
        ) : (
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Nombre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">SKU</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Precio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{item.nombre}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{item.sku}</td>
                    <td className="px-6 py-4 whitespace-nowrap">S/ {item.precio?.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{item.stock}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {canUpdate && (
                        <button className="text-indigo-600 hover:text-indigo-900 mr-4">
                          Editar
                        </button>
                      )}
                      {canDelete && (
                        <button className="text-red-600 hover:text-red-900">
                          Eliminar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-md disabled:opacity-50"
          >
            Anterior
          </button>
          <span>
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-md disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      </main>
    </div>
  );
}

export default function InventoryPage() {
  return (
    <ProtectedPage permission={{ module: 'inventario', operation: 'canRead' }}>
      <InventoryPageContent />
    </ProtectedPage>
  );
}
