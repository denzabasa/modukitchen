
import 'server-only'

import { cache } from 'react'

import { getPayloadClient } from './payload'

export const getQuotationOptions = cache(
  async () => {
    const payload = await getPayloadClient()

    const [layouts, designs] = await Promise.all([
      payload.find({
        collection: 'categories',
        overrideAccess: false,
        depth: 0,
        limit: 100,
        sort: 'name',
        where: {
          and: [
            {
              type: {
                equals: 'kitchen-layout',
              },
            },
            {
              isActive: {
                equals: true,
              },
            },
          ],
        },
      }),

      payload.find({
        collection: 'kitchen-designs',
        overrideAccess: false,
        draft: false,
        depth: 0,
        limit: 100,
        sort: 'title',
        where: {
          _status: {
            equals: 'published',
          },
        },
      }),
    ])

    return {
      layouts: layouts.docs.map((layout) => ({
        id: layout.id,
        label: layout.name,
      })),

      designs: designs.docs.map((design) => ({
        id: design.id,
        label: design.title,
        layoutID:
          typeof design.kitchenLayout === 'number'
            ? design.kitchenLayout
            : design.kitchenLayout?.id,
      })),
    }
  },
)
