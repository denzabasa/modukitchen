
import type { CollectionConfig } from 'payload'

import { isAdminOrEditor } from '../access/isAdminOrEditor'
import { publishedOrEditor } from '../access/publishedOrEditor'

import { generateSlug } from '../hooks/generateSlug'

import { Hero } from '../blocks/Hero'
import { Content } from '../blocks/Content'
import { FeaturedProjects } from '../blocks/FeaturedProjects'
import { CTA } from '../blocks/CTA'

export const Pages: CollectionConfig = {
  slug: 'pages',

  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: [
      'title',
      'slug',
      '_status',
      'updatedAt',
    ],
  },

  access: {
    read: publishedOrEditor,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },

  hooks: {
    beforeValidate: [
      generateSlug('title'),
    ],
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
      admin: {
        position: 'sidebar',
      },
      validate: (value: unknown) => {
        return (
          (typeof value === 'string' &&
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
          'Enter a valid URL slug.'
        )
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              required: true,
              minRows: 1,
              blocks: [
                Hero,
                Content,
                FeaturedProjects,
                CTA,
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'meta',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  maxLength: 70,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  maxLength: 160,
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  versions: {
    drafts: true,
    maxPerDoc: 20,
  },

  timestamps: true,
}
