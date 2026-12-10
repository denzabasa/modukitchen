
import type { Block } from 'payload'

import { navigationLink } from '../fields/navigationLink'

export const Hero: Block = {
  slug: 'hero',

  interfaceName: 'HeroBlock',

  labels: {
    singular: 'Hero',
    plural: 'Heroes',
  },

  fields: [
    {
      name: 'eyebrow',
      type: 'text',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      fields: navigationLink,
    },
  ],
}
