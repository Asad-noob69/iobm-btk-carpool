import type { CollectionConfig } from 'payload'
import { adminOrOwner, isAdmin, isAdminField, isMember } from '@/access/community'

const categoryOptions = [
  { label: 'University student', value: 'student' },
  { label: 'Teacher or university staff', value: 'university-staff' },
  { label: 'Office employee', value: 'office-employee' },
  { label: 'Working professional', value: 'professional' },
]

export const MemberApplications: CollectionConfig = {
  slug: 'member-applications',
  admin: {
    group: 'Community Operations',
    useAsTitle: 'referenceNumber',
    defaultColumns: [
      'referenceNumber',
      'applicantName',
      'category',
      'status',
      'whatsappAction',
      'createdAt',
    ],
  },
  access: {
    create: isMember,
    delete: isAdmin,
    read: adminOrOwner(),
    update: adminOrOwner(),
  },
  hooks: {
    beforeChange: [
      ({ data, originalDoc, req, operation }) => {
        if (operation === 'create' && req.user?.collection === 'users') {
          data.owner = req.user.id
          data.referenceNumber = `CC-${Date.now().toString(36).toUpperCase()}`
          data.status = 'submitted'
        }
        // Tell the administrators what to do in the WhatsApp group. WhatsApp does
        // not let a website add or remove people, so this list is their to-do.
        const status = data.status ?? originalDoc?.status
        const group = data.whatsappGroup ?? originalDoc?.whatsappGroup ?? 'not-joined'
        data.whatsappAction =
          (status === 'rejected' || status === 'suspended') && group === 'in-group'
            ? 'remove-from-group'
            : status === 'approved' && group === 'not-joined'
              ? 'waiting-to-join'
              : 'none'
        return data
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, req, operation }) => {
        const ownerID = typeof doc.owner === 'object' ? doc.owner.id : doc.owner
        await req.payload.update({
          collection: 'users',
          id: ownerID,
          data: { membershipStatus: doc.status },
          overrideAccess: true,
          req,
        })
        if (operation === 'create' || previousDoc?.status !== doc.status) {
          await req.payload.create({
            collection: 'application-status-history',
            data: {
              application: doc.id,
              status: doc.status,
              note: doc.adminMessage || 'Application submitted',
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
      index: true,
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
    { name: 'applicantName', type: 'text', required: true },
    { name: 'contactNumber', type: 'text', required: true },
    { name: 'emailAddress', type: 'email', required: true },
    { name: 'residentialArea', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: categoryOptions,
      admin: { position: 'sidebar' },
    },
    {
      name: 'affiliation',
      type: 'group',
      fields: [
        { name: 'organization', type: 'text', required: true },
        { name: 'departmentOrTitle', type: 'text', required: true },
        { name: 'identityNumber', type: 'text' },
        {
          name: 'verificationDocument',
          type: 'upload',
          relationTo: 'secure-files',
          required: true,
        },
      ],
    },
    {
      name: 'commute',
      type: 'group',
      fields: [
        { name: 'startingArea', type: 'text', required: true },
        { name: 'destination', type: 'text', required: true },
        { name: 'days', type: 'text', required: true },
        { name: 'timings', type: 'text', required: true },
        {
          name: 'preference',
          type: 'select',
          required: true,
          options: ['looking-for-ride', 'offering-ride', 'both'],
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'submitted',
      options: [
        'submitted',
        'under-review',
        'additional-info',
        'approved',
        'rejected',
        'suspended',
      ],
      access: { create: () => false, update: isAdminField },
      admin: { position: 'sidebar' },
    },
    {
      name: 'adminMessage',
      type: 'textarea',
      access: { create: isAdminField, update: isAdminField },
    },
    {
      name: 'whatsappGroup',
      label: 'WhatsApp group',
      type: 'select',
      defaultValue: 'not-joined',
      options: [
        { label: 'Not joined yet', value: 'not-joined' },
        { label: 'In the group', value: 'in-group' },
        { label: 'Removed from the group', value: 'removed' },
      ],
      access: { create: isAdminField, read: isAdminField, update: isAdminField },
      admin: {
        position: 'sidebar',
        description:
          'Set to "In the group" when you accept their join request, and to "Removed" after removing them.',
      },
    },
    {
      name: 'whatsappAction',
      label: 'WhatsApp to-do',
      type: 'select',
      defaultValue: 'none',
      options: [
        { label: 'Nothing to do', value: 'none' },
        { label: 'Approved, waiting to join', value: 'waiting-to-join' },
        { label: 'Remove from the group', value: 'remove-from-group' },
      ],
      access: { create: () => false, read: isAdminField, update: () => false },
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'guidelinesAccepted', type: 'checkbox', required: true },
    { name: 'verificationConsent', type: 'checkbox', required: true },
    { name: 'privacyConsent', type: 'checkbox', required: true },
  ],
  timestamps: true,
}
