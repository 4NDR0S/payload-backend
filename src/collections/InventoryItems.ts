import { CollectionConfig } from 'payload';

const checkPermission = async (
  req: any,
  action: 'canRead' | 'canCreate' | 'canUpdate' | 'canDelete'
) => {
  if (!req.user) return false;

  if (req.user.role === 'admin') return true;

  const permissions = await req.payload.find({
    collection: 'permissions',
    where: {
      user: { equals: req.user.id },
    },
  });

  const userPermissions = permissions.docs[0];

  return userPermissions?.inventory?.[action] === true;
};

export const InventoryItems: CollectionConfig = {
  slug: 'inventory-items',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: ({ req }) => checkPermission(req, 'canRead'),
    create: ({ req }) => checkPermission(req, 'canCreate'),
    update: ({ req }) => checkPermission(req, 'canUpdate'),
    delete: ({ req }) => checkPermission(req, 'canDelete'),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'sku',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'stock',
      type: 'number',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
};
