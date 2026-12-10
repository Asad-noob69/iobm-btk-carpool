import { APIError, type Access, type CollectionConfig, type PayloadRequest } from 'payload'
import { ADMIN_EMAILS, isAdminUser, isAllowedAdminEmail } from '@/access/community'

// Setup mode: until one of the two approved admin accounts exists, whoever
// already has an admin login may sign in only to create those accounts.
// Once either approved account exists, every other admin login is refused.
async function approvedAdminExists(req: PayloadRequest) {
  const { totalDocs } = await req.payload.count({
    collection: 'admins',
    where: { email: { in: ADMIN_EMAILS } },
    overrideAccess: true,
    req,
  })
  return totalDocs > 0
}

const canManageAdmins: Access = async ({ req }) => {
  if (isAdminUser(req.user)) return true
  if (req.user?.collection !== 'admins') return false
  return !(await approvedAdminExists(req))
}

export const Admins: CollectionConfig = {
  slug: 'admins',
  access: {
    admin: canManageAdmins,
    create: canManageAdmins,
    delete: canManageAdmins,
    read: canManageAdmins,
    update: canManageAdmins,
  },
  admin: {
    useAsTitle: 'email',
    description: `Only ${ADMIN_EMAILS.join(' and ')} can be administrators.`,
  },
  auth: true,
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.email !== undefined) {
          const email = String(data.email).trim().toLowerCase()
          if (!isAllowedAdminEmail(email)) {
            throw new APIError(`Only ${ADMIN_EMAILS.join(' and ')} can be administrators.`, 403)
          }
          data.email = email
        }
        return data
      },
    ],
    beforeLogin: [
      async ({ req, user }) => {
        if (isAllowedAdminEmail(user.email)) return user
        if (await approvedAdminExists(req)) {
          throw new APIError('This account does not have administrator access.', 403)
        }
        return user
      },
    ],
  },
  fields: [
    // Email added by default
  ],
  versions: false,
}
