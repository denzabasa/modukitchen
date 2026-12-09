
import type { CollectionConfig } from 'payload'

import { generateSlug } from '../hooks/generateSlug'

export const KitchenDesigns: CollectionConfig = {
  slug: 'kitchen-designs',

  labels: {
    singular: 'Kitchen Design',
    plural: 'Kitchen Designs',
  },

  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: [
      'title',
      'kitchenLayout',
      'startingPrice',
      'isFeatured',
      '_status',
      'updatedAt',
    ],
  },

  access: {
    read: ({ req: { user } }) => {
      if (user) return true

      return {
        _status: {
          equals: 'published',
        },
      }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },

  hooks: {
    beforeValidate: [generateSlug('title')],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) => {
        if (typeof value !== 'string') {
          return 'Slug must be a string.'
        }

        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
          return 'Use lowercase letters, numbers and hyphens only.'
        }

        return true
      },
      admin: {
        position: 'sidebar',
        description:
          'Automatically generated from the title if left empty.',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 300,
      admin: {
        description:
          'A short summary displayed on kitchen design cards.',
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'gallery',
      type: 'array',
      labels: {
        singular: 'Gallery Image',
        plural: 'Gallery Images',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
    {
      name: 'kitchenStyles',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      required: true,
      filterOptions: {
        type: {
          equals: 'kitchen-style',
        },
        isActive: {
          equals: true,
        },
      },
    },
    {
      name: 'kitchenLayout',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      filterOptions: {
        type: {
          equals: 'kitchen-layout',
        },
        isActive: {
          equals: true,
        },
      },
    },
    {
      name: 'keyFeatures',
      type: 'array',
      labels: {
        singular: 'Feature',
        plural: 'Key Features',
      },
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'materials',
      type: 'relationship',
      relationTo: 'materials',
      hasMany: true,
      filterOptions: {
        isActive: {
          equals: true,
        },
      },
      admin: {
        description:
          'Recommended materials and finishes for this kitchen design.',
      },
    },
    {
      name: 'startingPrice',
      type: 'number',
      min: 0,
      admin: {
        description:
          'Indicative starting price in PHP. Leave empty for quotation-only pricing.',
      },
    },
    {
      name: 'estimatedInstallationTime',
      type: 'text',
      admin: {
        description: 'Example: 2–3 weeks.',
      },
    },
    {
      name: 'relatedProjects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
      filterOptions: {
        _status: {
          equals: 'published',
        },
      },
      admin: {
        description:
          'Completed projects showcasing similar kitchen designs.',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Feature this design in selected areas of the website.',
      },
    },
  ],

  versions: {
    drafts: true,
    maxPerDoc: 20,
  },

  timestamps: true,
}
