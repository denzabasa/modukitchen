
import type { Access } from 'payload'
import { USER_ROLES } from '../constants/roles'

export const isAdminOrSales: Access = ({
  req: { user },
}) => {
  return (
    user?.role === USER_ROLES.ADMIN ||
    user?.role === USER_ROLES.SALES
  )
}
