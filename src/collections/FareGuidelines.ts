import type { CollectionConfig } from 'payload'
import { adminOrApprovedMember, isAdmin } from '@/access/community'

export const FareGuidelines: CollectionConfig = {
  slug: 'fare-guidelines',
  admin: {
    group: 'Community Operations',
    useAsTitle: 'route',
    defaultColumns: ['route', 'suggestedFare', 'fareBasis', 'effectiveDate', 'published'],
  },
  access: { create: isAdmin, delete: isAdmin, read: adminOrApprovedMember, update: isAdmin },
  fields: [
    { name: 'route', type: 'text', required: true },
    { name: 'suggestedFare', type: 'number', required: true, min: 0 },
    { name: 'fareBasis', type: 'select', required: true, options: ['per-trip', 'per-passenger'] },
    { name: 'effectiveDate', type: 'date', required: true },
    { name: 'notes', type: 'textarea' },
    { name: 'published', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
  timestamps: true,
}
