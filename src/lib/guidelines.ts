import 'server-only'

import { getPayloadClient } from '@/lib/payload'

export type GuidelineRule = { title: string; description: string }

// Used until an administrator publishes their own rules.
export const defaultRules: GuidelineRule[] = [
  {
    title: 'Follow the published fares',
    description:
      'Pay or charge only the fares set by the administrators. Do not add extra fees or change the agreed cost.',
  },
  {
    title: 'Keep your commitments',
    description:
      'Honor confirmed rides. If plans change, tell the other members as early as possible.',
  },
  {
    title: 'Protect privacy',
    description:
      "Never share another member's number, address, or personal details outside the group.",
  },
  {
    title: 'Respect and safety first',
    description:
      'Communicate politely. Harassment, unsafe driving, or misleading claims lead to removal.',
  },
  {
    title: 'Report problems privately',
    description:
      'Use the confidential report form in the member portal. Administrators review every report.',
  },
  {
    title: 'Verified members only',
    description:
      'Only approved students and working people may stay in the WhatsApp group. Do not share the invitation link.',
  },
]

export const defaultIntroduction =
  'Carpool Connect is a verified community for students and working people. It is not a ride-booking service and does not guarantee rides. Every member agrees to these rules.'

export async function getGuidelines() {
  try {
    const payload = await getPayloadClient()
    const doc = await payload.findGlobal({ slug: 'community-guidelines', overrideAccess: false })
    const rules = (doc.rules ?? [])
      .filter((rule) => rule.title && rule.description)
      .map((rule) => ({ title: rule.title, description: rule.description }))
    return {
      introduction: doc.introduction || defaultIntroduction,
      rules: rules.length ? rules : defaultRules,
    }
  } catch {
    return { introduction: defaultIntroduction, rules: defaultRules }
  }
}
