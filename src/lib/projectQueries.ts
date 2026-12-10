
import 'server-only'

import { cache } from 'react'
import type { Where } from 'payload'

import { getPayloadClient } from './payload'

type ProjectFilters = {
  layout?: number
  style?: number
  page?: number
}

export const getProjects = cache(
  async (
    layout?: number,
    style?: number,
    page = 1,
  ) => {
    const payload = await getPayloadClient()

    const conditions: Where[] = [
      {
        _status: {
          equals: 'published',
        },
      },
    ]

    if (layout) {
      conditions.push({
        kitchenLayout: {
          equals: layout,
        },
      })
    }

    if (style) {
      conditions.push({
        kitchenStyles: {
          contains: style,
        },
      })
    }

    return payload.find({
      collection: 'projects',
      overrideAccess: false,
      draft: false,
      depth: 2,
      limit: 9,
      page,
      sort: '-createdAt',
      where: {
        and: conditions,
      },
    })
  },
)

export const getProjectBySlug = cache(
  async (slug: string) => {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'projects',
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

export const getProjectCategories = cache(
  async () => {
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'categories',
      overrideAccess: false,
      depth: 0,
      limit: 100,
      sort: 'name',
      where: {
        and: [
          {
            isActive: {
              equals: true,
            },
          },
          {
            type: {
              in: [
                'kitchen-layout',
                'kitchen-style',
              ],
            },
          },
        ],
      },
    })

    return {
      layouts: result.docs.filter(
        (category) =>
          category.type === 'kitchen-layout',
      ),
      styles: result.docs.filter(
        (category) =>
          category.type === 'kitchen-style',
      ),
    }
  },
)

export const getRelatedProjects = cache(
  async (
    projectID: number,
    layoutID?: number,
  ) => {
    const payload = await getPayloadClient()

    const conditions: Where[] = [
      {
        id: {
          not_equals: projectID,
        },
      },
      {
        _status: {
          equals: 'published',
        },
      },
    ]

    if (layoutID) {
      conditions.push({
        kitchenLayout: {
          equals: layoutID,
        },
      })
    }

    const result = await payload.find({
      collection: 'projects',
      overrideAccess: false,
      draft: false,
      depth: 1,
      limit: 3,
      sort: '-createdAt',
      where: {
        and: conditions,
      },
    })

    return result.docs
  },
)

export function parseProjectFilters(
  params: Record<
    string,
    string | string[] | undefined
  >,
): ProjectFilters {
  function parsePositiveInteger(
    value: string | string[] | undefined,
  ) {
    if (
      typeof value !== 'string' ||
      !/^\d+$/.test(value)
    ) {
      return undefined
    }

    const number = Number(value)

    return Number.isSafeInteger(number) &&
      number > 0
      ? number
      : undefined
  }

  return {
    layout: parsePositiveInteger(params.layout),
    style: parsePositiveInteger(params.style),
    page: Math.min(
      parsePositiveInteger(params.page) ?? 1,
      1000,
    ),
  }
}
