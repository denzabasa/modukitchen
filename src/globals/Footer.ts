
import type { GlobalConfig } from 'payload'

import { isAdmin } from '../access/isAdmin'
import { navigationLink } from '../fields/navigationLink'

export const Footer: GlobalConfig = {
  slug: 'footer',

  label: 'Footer',

  admin: {
    group: 'Website Settings',
  },

  access: {
    read: () => true,
    update: isAdmin,
  },

  fields: [
    {
      name: 'description',
      type: 'textarea',
      defaultValue:
        'Beautiful kitchens, designed for living.',
    },
    {
      name: 'navigationGroups',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          maxRows: 8,
          fields: navigationLink,
        },
      ],
    },
    {
      name: 'showContactInformation',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'showSocialLinks',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'copyright',
      type: 'text',
      defaultValue: 'ModuKitchen. All rights reserved.',
    },
  ],
}
