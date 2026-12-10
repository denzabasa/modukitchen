
import type { Block } from 'payload'

export const FeaturedProjects: Block = {
  slug: 'featuredProjects',

  interfaceName: 'FeaturedProjectsBlock',

  labels: {
    singular: 'Featured Projects',
    plural: 'Featured Projects Blocks',
  },

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Our Recent Projects',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'limit',
      type: 'number',
      required: true,
      defaultValue: 3,
      min: 1,
      max: 6,
      validate: (value: unknown) => {
        return (
          (typeof value === 'number' &&
            Number.isInteger(value) &&
            value >= 1 &&
            value <= 6) ||
          'Enter a whole number between 1 and 6.'
        )
      },
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
