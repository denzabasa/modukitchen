
import type { CollectionConfig } from 'payload'

import { generateSlug } from '../hooks/generateSlug'

export const Services: CollectionConfig = {
  slug: 'services',

  labels: {
    singular: 'Service',
    plural: 'Services',
  },

  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: [
      'title',
      'sortOrder',
      'isFeatured',
      '_status',
      'updatedAt',
    ],
  },

  defaultSort: 'sortOrder',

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
          'A short summary displayed on service cards.',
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
      name: 'icon',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Kitchen Design',
          value: 'pencil-ruler',
        },
        {
          label: 'Cabinetry',
          value: 'layout-grid',
        },
        {
          label: 'Installation',
          value: 'hammer',
        },
        {
          label: 'Materials and Finishes',
          value: 'swatch-book',
        },
        {
          label: 'Consultation',
          value: 'messages-square',
        },
        {
          label: 'Maintenance',
          value: 'wrench',
        },
      ],
      admin: {
        description:
          'Icon displayed on service cards and sections.',
      },
    },
    {
      name: 'features',
      type: 'array',
      labels: {
        singular: 'Feature',
        plural: 'Features',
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
      name: 'processSteps',
      type: 'array',
      labels: {
        singular: 'Process Step',
        plural: 'Process Steps',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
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
    },
    {
      name: 'sortOrder',
      type: 'number',
      required: true,
      defaultValue: 0,
      min: 0,
      validate: (value: unknown) => {
        if (
          typeof value !== 'number' ||
          !Number.isInteger(value) ||
          value < 0
        ) {
          return 'Enter a non-negative whole number.'
        }

        return true
      },
      admin: {
        position: 'sidebar',
        description:
          'Lower numbers appear first in service listings.',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Feature this service in selected website sections.',
      },
    },
  ],

  versions: {
    drafts: true,
    maxPerDoc: 20,
  },

  timestamps: true,
}
