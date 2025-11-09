import ProtectedPage from "@/components/ProtectedPage";
import Sidebar from "@/components/Sidebar";

export default function VentasPage() {
  return (
    <ProtectedPage permission={{ module: 'cobranzas', operation: 'canRead' }}>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-100 min-h-screen">
          <h1 className="text-3xl font-bold text-gray-800">Módulo de Ventas</h1>
        </main>
      </div>
    </ProtectedPage>
  );
}
