import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const isMember: Access = ({ req }) => req.user?.collection === 'users'

export const isAdminField: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const adminOrOwner =
  (ownerField = 'owner'): Access =>
  ({ req }) => {
    if (req.user?.collection === 'admins') return true
    if (req.user?.collection !== 'users') return false
    return { [ownerField]: { equals: req.user.id } }
  }

export const adminOrApprovedMember: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return req.user?.collection === 'users' && req.user.membershipStatus === 'approved'
}
