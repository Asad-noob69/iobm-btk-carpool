import type { Access, FieldAccess } from 'payload'

// Only these two people may run the community: set guidelines, set fares,
// review applications. Any other admin account is refused everywhere.
export const ADMIN_EMAILS = ['muhammadusmanahmed48@gmail.com', 'hadihassankhan@gmail.com']

export const isAllowedAdminEmail = (email?: string | null) =>
  !!email && ADMIN_EMAILS.includes(email.trim().toLowerCase())

type MaybeUser = { collection?: string; email?: string | null } | null | undefined

export const isAdminUser = (user: MaybeUser) =>
  user?.collection === 'admins' && isAllowedAdminEmail(user.email)

export const isAdmin: Access = ({ req }) => isAdminUser(req.user)

export const isMember: Access = ({ req }) => req.user?.collection === 'users'

export const isAdminField: FieldAccess = ({ req }) => isAdminUser(req.user)

export const adminOrOwner =
  (ownerField = 'owner'): Access =>
  ({ req }) => {
    if (isAdminUser(req.user)) return true
    if (req.user?.collection !== 'users') return false
    return { [ownerField]: { equals: req.user.id } }
  }

export const adminOrApprovedMember: Access = ({ req }) => {
  if (isAdminUser(req.user)) return true
  return req.user?.collection === 'users' && req.user.membershipStatus === 'approved'
}
