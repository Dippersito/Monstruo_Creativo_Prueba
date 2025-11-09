import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600">403 - Acceso Denegado</h1>
      <p className="mt-4 text-lg text-gray-700">No tienes permisos para ver esta página.</p>
      <Link href="/" className="mt-6 px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">
        Volver al Inicio
      </Link>
    </div>
  );
}