import { CollectionConfig } from 'payload'

export const Permissions: CollectionConfig = {
  slug: 'permissions',
  admin: {
    useAsTitle: 'user',
  },
  
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'inventario',
      type: 'group',
      required: true,
      fields: [
        {
          name: 'canCreate',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'canRead',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'canUpdate',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'canDelete',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
  ],
}