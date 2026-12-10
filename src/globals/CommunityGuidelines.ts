import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { isAdmin } from '@/access/community'

// Public rules every member agrees to. Only the two administrators can edit them.
export const CommunityGuidelines: GlobalConfig = {
  slug: 'community-guidelines',
  label: 'Community guidelines',
  admin: {
    group: 'Community Operations',
    description: 'Shown on the public guidelines page and on the home page. Members agree to these when they apply.',
  },
  access: { read: () => true, update: isAdmin },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath('/')
          revalidatePath('/guidelines')
        } catch {
          // Outside a Next.js request (scripts, seeding) there is nothing to refresh.
        }
      },
    ],
  },
  fields: [
    {
      name: 'introduction',
      type: 'textarea',
      defaultValue:
        'Carpool Connect is a verified community for students and working people. It is not a ride-booking service and does not guarantee rides. Every member agrees to these rules.',
    },
    {
      name: 'rules',
      type: 'array',
      labels: { singular: 'Rule', plural: 'Rules' },
      admin: { description: 'The first four rules also appear on the home page.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
}
