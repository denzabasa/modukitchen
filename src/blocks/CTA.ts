
import type { Block } from 'payload'

import { navigationLink } from '../fields/navigationLink'

export const CTA: Block = {
  slug: 'cta',

  interfaceName: 'CTABlock',

  labels: {
    singular: 'Call to Action',
    plural: 'Call to Action Blocks',
  },

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Ready to build your dream kitchen?',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'button',
      type: 'group',
      fields: navigationLink,
    },
    {
      name: 'theme',
      type: 'select',
      required: true,
      defaultValue: 'dark',
      options: [
        {
          label: 'Dark',
          value: 'dark',
        },
        {
          label: 'Light',
          value: 'light',
        },
      ],
    },
  ],
}
