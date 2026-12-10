
import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'
import { getInquiryStoragePath } from '../utilities/getInquiryStoragePath'

export const InquiryAttachments: CollectionConfig = {
  slug: 'inquiry-attachments',

  labels: {
    singular: 'Inquiry Attachment',
    plural: 'Inquiry Attachments',
  },

  admin: {
    group: 'Business',
    useAsTitle: 'filename',
    defaultColumns: [
      'filename',
      'mimeType',
      'filesize',
      'createdAt',
    ],
  },

  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },

  fields: [],

  upload: {
    staticDir: getInquiryStoragePath(),

    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
    ],

    focalPoint: false,
    crop: false,
  },

  timestamps: true,
}
