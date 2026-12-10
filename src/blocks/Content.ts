
import type { Block } from 'payload'

export const Content: Block = {
  slug: 'content',

  interfaceName: 'ContentBlock',

  labels: {
    singular: 'Content',
    plural: 'Content Blocks',
  },

  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'right',
      required: true,
      options: [
        {
          label: 'Left',
          value: 'left',
        },
        {
          label: 'Right',
          value: 'right',
        },
      ],
      admin: {
        condition: (_, siblingData) =>
          Boolean(siblingData?.image),
      },
    },
  ],
}
