
import type { GlobalConfig } from 'payload'

import { isAdmin } from '../access/isAdmin'
import { navigationLink } from '../fields/navigationLink'

export const Header: GlobalConfig = {
  slug: 'header',

  label: 'Header',

  admin: {
    group: 'Website Settings',
  },

  access: {
    read: () => true,
    update: isAdmin,
  },

  fields: [
    {
      name: 'navigation',
      type: 'array',
      labels: {
        singular: 'Navigation Link',
        plural: 'Navigation Links',
      },
      maxRows: 8,
      fields: navigationLink,
    },
    {
      name: 'cta',
      label: 'Call to Action',
      type: 'group',
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'label',
          type: 'text',
          defaultValue: 'Get a Quote',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          defaultValue: '/quotation',
          required: true,
          validate: (value: unknown) => {
            return (
              (typeof value === 'string' &&
                value.startsWith('/') &&
                !value.startsWith('//') &&
                !value.includes('\\') &&
                !/[\s\u0000-\u001f\u007f]/.test(value)) ||
              'Enter a valid internal URL.'
            )
          },
        },
      ],
    },
  ],
}
