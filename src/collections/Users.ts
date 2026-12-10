
import type { CollectionConfig } from 'payload'

import { isAdmin } from '../access/isAdmin'
import {
  USER_ROLES,
  USER_ROLE_OPTIONS,
} from '../constants/roles'

export const Users: CollectionConfig = {
  slug: 'users',

  admin: {
    useAsTitle: 'email',
    group: 'Administration',
    defaultColumns: [
      'name',
      'email',
      'role',
      'updatedAt',
    ],
  },

  auth: true,

  access: {
    admin: ({ req: { user } }) => {
      return Boolean(
        user &&
        USER_ROLE_OPTIONS.some(
          (option) => option.value === user.role,
        ),
      )
    },

    create: isAdmin,

    read: ({ req: { user } }) => {
      if (!user) return false

      if (user.role === USER_ROLES.ADMIN) {
        return true
      }

      return {
        id: {
          equals: user.id,
        },
      }
    },

    update: ({ req: { user } }) => {
      if (!user) return false

      if (user.role === USER_ROLES.ADMIN) {
        return true
      }

      return {
        id: {
          equals: user.id,
        },
      }
    },

    delete: isAdmin,
  },

  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: USER_ROLES.EDITOR,
      options: USER_ROLE_OPTIONS,

      access: {
        create: ({ req: { user } }) =>
          user?.role === USER_ROLES.ADMIN,

        update: ({ req: { user } }) =>
          user?.role === USER_ROLES.ADMIN,
      },

      admin: {
        position: 'sidebar',
      },
    },
  ],

  timestamps: true,
}
