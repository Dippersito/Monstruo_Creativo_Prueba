export interface User {
  id: string;
  email: string;
  nombre: string;
  role: 'admin' | 'user';
}

interface ModulePermissions {
  canRead: boolean;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
}

export interface Permissions {
  id: string;
  user: string | User;
  cobranzas: ModulePermissions;
  ventas: ModulePermissions;
  inventario: ModulePermissions;
}