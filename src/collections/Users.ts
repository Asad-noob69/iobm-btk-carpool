import type { CollectionConfig } from 'payload'
import { adminOrOwner, isAdmin, isAdminUser } from '@/access/community'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    hidden: true,
    useAsTitle: 'fullName',
  },
  access: {
    admin: () => false,
    create: () => true,
    delete: isAdmin,
    read: adminOrOwner(),
    update: adminOrOwner(),
  },
  fields: [
    { name: 'fullName', type: 'text', required: true },
    { name: 'mobile', type: 'text', required: true, index: true },
    {
      name: 'membershipStatus',
      type: 'select',
      defaultValue: 'incomplete',
      saveToJWT: true,
      options: [
        'incomplete',
        'submitted',
        'under-review',
        'additional-info',
        'approved',
        'rejected',
        'suspended',
      ],
      access: {
        create: () => false,
        update: ({ req }) => isAdminUser(req.user),
      },
      admin: { position: 'sidebar' },
    },
  ],
  timestamps: true,
}
