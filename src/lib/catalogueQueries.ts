
import 'server-only'

import { cache } from 'react'

import { getPayloadClient } from './payload'

export const getServices = cache(async () => {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'services',
    overrideAccess: false,
    draft: false,
    depth: 2,
    limit: 100,
    sort: 'sortOrder',
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  return result.docs
})

export const getMaterials = cache(async () => {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'materials',
    overrideAccess: false,
    depth: 2,
    limit: 100,
    sort: 'name',
    where: {
      isActive: {
        equals: true,
      },
    },
  })

  return result.docs
})

export const getKitchenDesigns = cache(async () => {
  const payload = await getPayloadClient()

  const result = await payload.find({
    collection: 'kitchen-designs',
    overrideAccess: false,
    draft: false,
    depth: 2,
    limit: 100,
    sort: '-createdAt',
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  return result.docs
})

export const getKitchenDesignBySlug = cache(
  async (slug: string) => {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'kitchen-designs',
      overrideAccess: false,
      draft: false,
      depth: 2,
      limit: 1,
      where: {
        and: [
          {
            slug: {
              equals: slug,
            },
          },
          {
            _status: {
              equals: 'published',
            },
          },
        ],
      },
    })

    return result.docs[0] ?? null
  },
)
