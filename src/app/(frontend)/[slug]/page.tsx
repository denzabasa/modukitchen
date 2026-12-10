
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getPageBySlug } from '@/lib/queries'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  const page = await getPageBySlug(slug)

  return {
    title: page?.meta?.title || page?.title,
    description:
      page?.meta?.description || undefined,
  }
}

export default async function DynamicPage({
  params,
}: PageProps) {
  const { slug } = await params

  if (slug === 'home') {
    notFound()
  }

  const page = await getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  return <RenderBlocks blocks={page.layout} />
}
