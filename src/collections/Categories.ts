import type { CollectionConfig } from 'payload'
import { generateSlug } from '../hooks/generateSlug'

import { isAdminOrEditor } from '../access/isAdminOrEditor'
import { activeOrEditor } from '../access/activeOrEditor'

export const Categories: CollectionConfig = {
  slug: 'categories',

  labels: {
    singular: 'Category',
    plural: 'Categories',
  },

  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: [
      'name',
      'type',
      'isActive',
      'updatedAt',
    ],
  },

  access: {
    read: activeOrEditor,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },

  hooks: {
    beforeValidate: [
      generateSlug('name'),
    ],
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
        description:
          'Automatically generated from the name if left empty. You may also enter a custom slug.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Kitchen Style',
          value: 'kitchen-style',
        },
        {
          label: 'Kitchen Layout',
          value: 'kitchen-layout',
        },
        {
          label: 'Project Type',
          value: 'project-type',
        },
        {
          label: 'Material Type',
          value: 'material-type',
        },
      ],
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
