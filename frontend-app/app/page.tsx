// app/page.tsx
import ProtectedPage from "@/components/ProtectedPage";
import Sidebar from "@/components/Sidebar";

export default function DashboardPage() {
  return (
    <ProtectedPage>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-100 min-h-screen">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="mt-2 text-gray-600">Bienvenido a tu panel de control.</p>
        </main>
      </div>
    </ProtectedPage>
  );
}
