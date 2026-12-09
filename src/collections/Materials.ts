
import type { CollectionConfig } from 'payload'

import { generateSlug } from '../hooks/generateSlug'

export const Materials: CollectionConfig = {
  slug: 'materials',

  labels: {
    singular: 'Material',
    plural: 'Materials',
  },

  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: [
      'name',
      'materialType',
      'finish',
      'isActive',
      'updatedAt',
    ],
  },

  access: {
    read: ({ req: { user } }) => {
      if (user) return true

      return {
        isActive: {
          equals: true,
        },
      }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },

  hooks: {
    beforeValidate: [generateSlug('name')],
  },

  fields: [
    {
      name: 'name',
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
          'Automatically generated from the name if left empty.',
      },
    },
    {
      name: 'materialType',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      filterOptions: {
        type: {
          equals: 'material-type',
        },
        isActive: {
          equals: true,
        },
      },
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'swatchImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description:
          'A close-up image representing the material colour and texture.',
      },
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
      name: 'composition',
      type: 'text',
      admin: {
        description:
          'Example: Laminate, quartz, granite or stainless steel.',
      },
    },
    {
      name: 'finish',
      type: 'select',
      options: [
        {
          label: 'Matte',
          value: 'matte',
        },
        {
          label: 'Gloss',
          value: 'gloss',
        },
        {
          label: 'Satin',
          value: 'satin',
        },
        {
          label: 'Textured',
          value: 'textured',
        },
        {
          label: 'Polished',
          value: 'polished',
        },
        {
          label: 'Brushed',
          value: 'brushed',
        },
      ],
    },
    {
      name: 'colour',
      type: 'text',
      admin: {
        description:
          'Human-readable colour name, such as Natural Oak or Warm White.',
      },
    },
    {
      name: 'specifications',
      type: 'array',
      labels: {
        singular: 'Specification',
        plural: 'Specifications',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
  ],

  timestamps: true,
}
