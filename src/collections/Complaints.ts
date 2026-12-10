import type { CollectionConfig } from 'payload'
import { adminOrOwner, isAdmin, isAdminField, isMember } from '@/access/community'

export const Complaints: CollectionConfig = {
  slug: 'complaints',
  admin: {
    group: 'Community Operations',
    useAsTitle: 'referenceNumber',
    defaultColumns: ['referenceNumber', 'category', 'status', 'incidentDate', 'createdAt'],
  },
  access: { create: isMember, delete: isAdmin, read: adminOrOwner(), update: adminOrOwner() },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user?.collection === 'users') {
          data.owner = req.user.id
          data.referenceNumber = `CMP-${Date.now().toString(36).toUpperCase()}`
          data.status = 'submitted'
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, req, operation }) => {
        if (operation === 'create' || previousDoc?.status !== doc.status) {
          await req.payload.create({
            collection: 'complaint-status-history',
            data: {
              complaint: doc.id,
              status: doc.status,
              note: doc.investigationNotes || 'Complaint submitted confidentially',
              changedBy:
                req.user?.collection === 'admins' ? req.user.email || 'Administrator' : 'Member',
            },
            overrideAccess: true,
            req,
          })
        }
      },
    ],
  },
  fields: [
    {
      name: 'referenceNumber',
      type: 'text',
      required: true,
      unique: true,
      access: { create: () => false, update: () => false },
    },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      access: { create: isAdminField, update: () => false },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        'ride-not-provided',
        'unauthorized-charges',
        'inappropriate-behavior',
        'harassment-safety',
        'unsafe-commuting',
        'misleading-information',
        'last-minute-cancellation',
        'other',
      ],
    },
    { name: 'reportedPerson', type: 'text' },
    { name: 'incidentDate', type: 'date', required: true },
    { name: 'description', type: 'textarea', required: true, minLength: 20 },
    { name: 'evidence', type: 'upload', relationTo: 'secure-files' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'submitted',
      required: true,
      options: ['submitted', 'under-investigation', 'additional-info', 'resolved', 'closed'],
      access: { create: () => false, update: isAdminField },
      admin: { position: 'sidebar' },
    },
    {
      name: 'investigationNotes',
      type: 'textarea',
      access: { read: isAdminField, create: isAdminField, update: isAdminField },
    },
    {
      name: 'administrativeAction',
      type: 'select',
      options: ['none', 'warning', 'temporary-suspension', 'removal'],
      access: { read: isAdminField, create: isAdminField, update: isAdminField },
    },
  ],
  timestamps: true,
}
