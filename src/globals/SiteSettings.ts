
import type { GlobalConfig } from 'payload'

import { isAdmin } from '../access/isAdmin'
import { navigationLink } from '../fields/navigationLink'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',

  label: 'Site Settings',

  admin: {
    group: 'Website Settings',
  },

  access: {
    read: () => true,
    update: isAdmin,
  },

  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Branding',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
              defaultValue: 'ModuKitchen',
            },
            {
              name: 'tagline',
              type: 'text',
              defaultValue:
                'Beautiful kitchens, designed for living.',
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Contact Information',
          fields: [
            {
              name: 'contactEmail',
              type: 'email',
            },
            {
              name: 'contactPhone',
              type: 'text',
            },
            {
              name: 'address',
              type: 'textarea',
            },
            {
              name: 'businessHours',
              type: 'textarea',
            },
          ],
        },
        {
          label: 'Social Media',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              maxRows: 6,
              fields: navigationLink,
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'defaultMetaTitle',
              type: 'text',
              defaultValue:
                'ModuKitchen | Modular Kitchen Design',
            },
            {
              name: 'defaultMetaDescription',
              type: 'textarea',
              maxLength: 160,
              defaultValue:
                'Discover beautifully designed modular kitchens, premium materials and professional installation services.',
            },
            {
              name: 'defaultOgImage',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },
  ],
}
