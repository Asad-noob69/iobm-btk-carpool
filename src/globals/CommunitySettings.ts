import type { GlobalConfig } from 'payload'
import { adminOrApprovedMember, isAdmin } from '@/access/community'

export const CommunitySettings: GlobalConfig = {
  slug: 'community-settings',
  admin: { group: 'Community Operations' },
  access: { read: adminOrApprovedMember, update: isAdmin },
  fields: [
    {
      name: 'whatsappInviteURL',
      type: 'text',
      label: 'Official WhatsApp invitation URL',
      admin: {
        description:
          'Shown only to approved members. In the WhatsApp group settings, turn on "Approve new members" so nobody can join with a shared link without your approval.',
      },
    },
    {
      name: 'joiningInstructions',
      type: 'textarea',
      defaultValue:
        'Use the official invitation below and introduce yourself using the same name as your approved profile.',
    },
    { name: 'supportContact', type: 'text' },
  ],
}
