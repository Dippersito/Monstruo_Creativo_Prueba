import { CollectionConfig } from 'payload';
import { User } from '../payload-types';
import type { Payload } from 'payload';

const checkPermission = async (
  reqPayload: Payload,
  user: User, 
  module: 'inventario', 
  operation: 'canCreate' | 'canRead' | 'canUpdate' | 'canDelete'
) => {
  if (!user || user.role !== 'user') return false;
  
  try {
    const perms = await reqPayload.find({
      collection: 'permissions',
      where: {
        user: { equals: user.id },
      },
      depth: 0, 
      limit: 1,
    });

    if (!perms.docs || perms.docs.length === 0) {
      return false;
    }

    const userPerms = perms.docs[0];
    
    return userPerms[module]?.[operation] === true;

  } catch (err) {
    console.error('Error al chequear permisos:', err);
    return false;
  }
};

export const InventoryItems: CollectionConfig = {
  slug: 'inventory-items',
  admin: {
    useAsTitle: 'nombre',
  },
  access: {
    create: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      if (user.role === 'admin') return true;
      return await checkPermission(req.payload, user as User, 'inventario', 'canCreate');
    },
    read: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      if (user.role === 'admin') return true;
      return await checkPermission(req.payload, user as User, 'inventario', 'canRead');
    },
    update: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      if (user.role === 'admin') return true;
      return await checkPermission(req.payload, user as User, 'inventario', 'canUpdate');
    },
    delete: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      if (user.role === 'admin') return true;
      return await checkPermission(req.payload, user as User, 'inventario', 'canDelete');
    },
  },
  fields: [
    { name: 'nombre', type: 'text', required: true },
    { name: 'sku', type: 'text', required: true, unique: true },
    { name: 'precio', type: 'number', required: true },
    { name: 'stock', type: 'number', required: true },
    { name: 'descripción', type: 'textarea' },
    {
      name: 'imágenes',
      type: 'relationship', 
      relationTo: 'media',
      hasMany: true,
    },
  ],
};
