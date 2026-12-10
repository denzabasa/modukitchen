
import type { Access } from 'payload'
import { USER_ROLES } from '../constants/roles'

export const isAdmin: Access = ({ req: { user } }) => {
  return user?.role === USER_ROLES.ADMIN
}
