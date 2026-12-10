import type { GlobalConfig } from 'payload'
import { adminOrApprovedMember, isAdmin } from '@/access/community'

export const CommunitySettings: GlobalConfig = {
  slug: 'community-settings',
  admin: { group: 'Community Operations' },
  access: { read: adminOrApprovedMember, update: isAdmin },
  fields: [
    { name: 'whatsappInviteURL', type: 'text', label: 'Official WhatsApp invitation URL' },
    {
      name: 'joiningInstructions',
      type: 'textarea',
      defaultValue:
        'Use the official invitation below and introduce yourself using the same name as your approved profile.',
    },
    { name: 'supportContact', type: 'text' },
  ],
}
