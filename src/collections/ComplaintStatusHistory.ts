import type { CollectionConfig } from 'payload'
import { isAdmin } from '@/access/community'

export const ComplaintStatusHistory: CollectionConfig = {
  slug: 'complaint-status-history',
  admin: { group: 'Activity & Audit', useAsTitle: 'status' },
  access: { create: () => false, delete: () => false, read: isAdmin, update: () => false },
  fields: [
    {
      name: 'complaint',
      type: 'relationship',
      relationTo: 'complaints',
      required: true,
      index: true,
    },
    { name: 'status', type: 'text', required: true },
    { name: 'note', type: 'textarea' },
    { name: 'changedBy', type: 'text', required: true },
  ],
  timestamps: true,
}
