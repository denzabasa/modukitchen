
import 'server-only'

import { cache } from 'react'
import { getPayloadClient } from './payload'

export const getHeader = cache(async () => {
  const payload = await getPayloadClient()

  return payload.findGlobal({
    slug: 'header',
    depth: 1,
    overrideAccess: false,
  })
})

export const getFooter = cache(async () => {
  const payload = await getPayloadClient()

  return payload.findGlobal({
    slug: 'footer',
    depth: 1,
    overrideAccess: false,
  })
})

export const getSiteSettings = cache(async () => {
  const payload = await getPayloadClient()

  return payload.findGlobal({
    slug: 'site-settings',
    depth: 1,
    overrideAccess: false,
  })
})

export const getPageBySlug = cache(
  async (slug: string) => {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 2,
      limit: 1,
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: 'published' } },
        ],
      },
    })

    return result.docs[0] ?? null
  },
)

export const getFeaturedProjects = cache(
  async (limit = 3) => {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'projects',
      overrideAccess: false,
      draft: false,
      depth: 2,
      limit,
      sort: '-createdAt',
      where: {
        and: [
          { isFeatured: { equals: true } },
          { _status: { equals: 'published' } },
        ],
      },
    })

    return result.docs
  },
)
