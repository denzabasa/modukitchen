
import type { Access } from 'payload'
import { USER_ROLES } from '../constants/roles'

export const publishedOrEditor: Access = ({
  req: { user },
}) => {
  if (
    user?.role === USER_ROLES.ADMIN ||
    user?.role === USER_ROLES.EDITOR
  ) {
    return true
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
