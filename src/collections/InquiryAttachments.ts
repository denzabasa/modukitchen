
import type { CollectionConfig } from 'payload'

import { getInquiryStoragePath } from '../utilities/getInquiryStoragePath'

import { isAdmin } from '../access/isAdmin'
import { isAdminOrSales } from '../access/isAdminOrSales'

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
    read: isAdminOrSales,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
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
