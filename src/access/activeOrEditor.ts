
import type { Access } from 'payload'
import { USER_ROLES } from '../constants/roles'

export const activeOrEditor: Access = ({
  req: { user },
}) => {
  if (
    user?.role === USER_ROLES.ADMIN ||
    user?.role === USER_ROLES.EDITOR
  ) {
    return true
  }

  return {
    isActive: {
      equals: true,
    },
  }
}
