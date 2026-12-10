import type { CollectionConfig } from 'payload'
import { adminOrOwner } from '@/access/community'

export const SecureFiles: CollectionConfig = {
  slug: 'secure-files',
  admin: {
    group: 'Community Operations',
    useAsTitle: 'label',
  },
  access: {
    create: ({ req }) => req.user?.collection === 'users' || req.user?.collection === 'admins',
    delete: adminOrOwner(),
    read: adminOrOwner(),
    update: adminOrOwner(),
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user?.collection === 'users') data.owner = req.user.id
        return data
      },
    ],
  },
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      access: { create: ({ req }) => req.user?.collection === 'admins', update: () => false },
    },
    {
      name: 'purpose',
      type: 'select',
      required: true,
      options: ['verification', 'profile-photo', 'complaint-evidence'],
    },
  ],
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'private, no-store')
      return headers
    },
  },
}
