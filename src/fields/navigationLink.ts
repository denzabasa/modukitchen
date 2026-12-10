
import type { Field } from 'payload'

export const navigationLink: Field[] = [
  {
    name: 'label',
    type: 'text',
    required: true,
  },
  {
    name: 'url',
    type: 'text',
    required: true,
    admin: {
      description: 'Example: /projects or https://example.com',
    },
    validate: (value: unknown) => {
      if (typeof value !== 'string') {
        return 'Enter a valid URL.'
      }

      if (
        value.startsWith('/') &&
        !value.startsWith('//') &&
        !value.includes('\\') &&
        !/[\s\u0000-\u001f\u007f]/.test(value)
      ) {
        return true
      }

      try {
        const url = new URL(value)

        return ['http:', 'https:'].includes(url.protocol)
          ? true
          : 'Only HTTP and HTTPS URLs are allowed.'
      } catch {
        return 'Enter a valid internal or external URL.'
      }
    },
  },
  {
    name: 'openInNewTab',
    type: 'checkbox',
    defaultValue: false,
  },
]
