import type { CollectionConfig } from 'payload'
import { isAdmin } from '@/access/community'

export const ApplicationStatusHistory: CollectionConfig = {
  slug: 'application-status-history',
  admin: { group: 'Activity & Audit', useAsTitle: 'status' },
  access: { create: () => false, delete: () => false, read: isAdmin, update: () => false },
  fields: [
    {
      name: 'application',
      type: 'relationship',
      relationTo: 'member-applications',
      required: true,
      index: true,
    },
    { name: 'status', type: 'text', required: true },
    { name: 'note', type: 'textarea' },
    { name: 'changedBy', type: 'text', required: true },
  ],
  timestamps: true,
}
