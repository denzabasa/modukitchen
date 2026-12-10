
export const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  SALES: 'sales',
} as const

export type UserRole =
  (typeof USER_ROLES)[keyof typeof USER_ROLES]

export const USER_ROLE_OPTIONS = [
  {
    label: 'Administrator',
    value: USER_ROLES.ADMIN,
  },
  {
    label: 'Editor',
    value: USER_ROLES.EDITOR,
  },
  {
    label: 'Sales',
    value: USER_ROLES.SALES,
  },
]
