
import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'
import { isAdminOrEditor } from '../access/isAdminOrEditor'
import {
  INQUIRY_BUDGET_OPTIONS,
  INQUIRY_STATUS_OPTIONS,
} from '../constants/inquiries'
import { setInquiryReference } from '../hooks/setInquiryReference'
import { trackInquiryStatus } from '../hooks/trackInquiryStatus'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',

  labels: {
    singular: 'Inquiry',
    plural: 'Inquiries',
  },

  admin: {
    group: 'Business',
    useAsTitle: 'referenceNumber',
    defaultColumns: [
      'referenceNumber',
      'fullName',
      'status',
      'budget',
      'assignedTo',
      'createdAt',
    ],
  },

  defaultSort: '-createdAt',

  access: {
    read: authenticated,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },

  hooks: {
    beforeValidate: [setInquiryReference],
    beforeChange: [trackInquiryStatus],
  },

  fields: [
    {
      name: 'referenceNumber',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      options: INQUIRY_STATUS_OPTIONS.map(
        (option) => ({ ...option }),
      ),
      admin: {
        position: 'sidebar',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Customer Information',
          fields: [
            {
              name: 'fullName',
              type: 'text',
              required: true,
              maxLength: 120,
            },
            {
              name: 'email',
              type: 'email',
              required: true,
            },
            {
              name: 'phone',
              type: 'text',
              required: true,
              maxLength: 30,
              validate: (value: unknown) => {
                if (
                  typeof value !== 'string' ||
                  !/^\+?[\d\s().-]+$/.test(value)
                ) {
                  return 'Enter a valid contact number.'
                }

                const digits = value.replace(/\D/g, '')

                if (
                  digits.length < 7 ||
                  digits.length > 15
                ) {
                  return 'Enter a valid contact number.'
                }

                return true
              },
            },
            {
              name: 'location',
              type: 'text',
              required: true,
              maxLength: 200,
            },
            {
              name: 'privacyConsent',
              type: 'checkbox',
              required: true,
              defaultValue: false,
              validate: (value: unknown) => {
                return value === true
                  ? true
                  : 'Customer consent is required.'
              },
            },
          ],
        },
        {
          label: 'Project Requirements',
          fields: [
            {
              name: 'kitchenLayout',
              type: 'relationship',
              relationTo: 'categories',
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
              name: 'kitchenDesign',
              type: 'relationship',
              relationTo: 'kitchen-designs',
              filterOptions: {
                _status: {
                  equals: 'published',
                },
              },
            },
            {
              name: 'budget',
              type: 'select',
              required: true,
              options: INQUIRY_BUDGET_OPTIONS.map(
                (option) => ({ ...option }),
              ),
            },
            {
              name: 'requirements',
              type: 'textarea',
              required: true,
              maxLength: 3000,
            },
            {
              name: 'attachments',
              type: 'upload',
              relationTo: 'inquiry-attachments',
              hasMany: true,
              maxRows: 5,
              admin: {
                description:
                  'Private customer reference images.',
              },
            },
          ],
        },
        {
          label: 'Quotation Management',
          fields: [
            {
              name: 'assignedTo',
              type: 'relationship',
              relationTo: 'users',
              admin: {
                description:
                  'Staff member responsible for this inquiry.',
              },
            },
            {
              name: 'quotationAmount',
              type: 'number',
              min: 0,
              admin: {
                description:
                  'Indicative quotation amount in PHP.',
              },
            },
            {
              name: 'internalNotes',
              type: 'textarea',
              maxLength: 5000,
              admin: {
                description:
                  'Confidential notes for internal use only.',
              },
            },
            {
              name: 'statusHistory',
              type: 'array',

              labels: {
                singular: 'Status Change',
                plural: 'Status History',
              },

              admin: {
                readOnly: true,
                description:
                  'Automatically maintained history of inquiry status changes.',
              },

              fields: [
                {
                  name: 'previousStatus',
                  type: 'select',
                  options: INQUIRY_STATUS_OPTIONS.map(
                    (option) => ({ ...option }),
                  ),
                },
                {
                  name: 'newStatus',
                  type: 'select',
                  required: true,
                  options: INQUIRY_STATUS_OPTIONS.map(
                    (option) => ({ ...option }),
                  ),
                },
                {
                  name: 'changedAt',
                  type: 'date',
                  required: true,
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                      displayFormat: 'dd MMM yyyy, HH:mm',
                    },
                  },
                },
                {
                  name: 'changedBy',
                  type: 'relationship',
                  relationTo: 'users',
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  timestamps: true,
}
