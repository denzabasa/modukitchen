
import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',

  labels: {
    singular: 'Testimonial',
    plural: 'Testimonials',
  },

  admin: {
    group: 'Content',
    useAsTitle: 'customerName',
    defaultColumns: [
      'customerName',
      'rating',
      'source',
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

  fields: [
    {
      name: 'customerName',
      type: 'text',
      required: true,
    },
    {
      name: 'customerLocation',
      type: 'text',
      admin: {
        description: 'Example: Cebu City, Philippines.',
      },
    },
    {
      name: 'customerPhoto',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Optional customer photo. Only upload with customer permission.',
      },
    },
    {
      name: 'testimonial',
      type: 'textarea',
      required: true,
      maxLength: 1000,
      admin: {
        description:
          'Customer feedback displayed on the website.',
      },
    },
    {
      name: 'rating',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
      validate: (value: unknown) => {
        if (
          typeof value !== 'number' ||
          !Number.isInteger(value) ||
          value < 1 ||
          value > 5
        ) {
          return 'Rating must be a whole number between 1 and 5.'
        }

        return true
      },
      admin: {
        description: 'Customer rating from 1 to 5 stars.',
      },
    },
    {
      name: 'project',
      type: 'relationship',
      relationTo: 'projects',
      filterOptions: {
        _status: {
          equals: 'published',
        },
      },
      admin: {
        description:
          'Optional completed project associated with this testimonial.',
      },
    },
    {
      name: 'source',
      type: 'select',
      required: true,
      defaultValue: 'direct',
      options: [
        {
          label: 'Direct Customer Feedback',
          value: 'direct',
        },
        {
          label: 'Google Review',
          value: 'google',
        },
        {
          label: 'Facebook Review',
          value: 'facebook',
        },
        {
          label: 'Other',
          value: 'other',
        },
      ],
    },
    {
      name: 'sourceURL',
      type: 'text',
      validate: (
        value: unknown,
        { siblingData }: { siblingData?: { source?: string } },
      ) => {
        const isExternal =
          siblingData?.source === 'google' ||
          siblingData?.source === 'facebook'

        if (!value) {
          return isExternal
            ? 'Enter the original review URL.'
            : true
        }

        if (typeof value !== 'string') {
          return 'Enter a valid URL.'
        }

        try {
          const url = new URL(value)

          if (
            url.protocol !== 'https:' &&
            url.protocol !== 'http:'
          ) {
            return 'Enter a valid HTTP or HTTPS URL.'
          }

          return true
        } catch {
          return 'Enter a valid URL.'
        }
      },
      admin: {
        condition: (_, siblingData) =>
          siblingData?.source !== 'direct',
        description:
          'Link to the original external customer review.',
      },
    },
    {
      name: 'testimonialDate',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd MMM yyyy',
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
          'Lower numbers appear first in testimonial listings.',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Display this testimonial in featured website sections.',
      },
    },
  ],

  versions: {
    drafts: true,
    maxPerDoc: 20,
  },

  timestamps: true,
}
