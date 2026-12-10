
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getPageBySlug } from '@/lib/queries'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home')

  return {
    title: {
      absolute:
        page?.meta?.title ||
        'ModuKitchen | Modular Kitchen Design',
    },
    description:
      page?.meta?.description ||
      'Beautiful kitchens, designed for living.',
  }
}

export default async function HomePage() {
  const page = await getPageBySlug('home')

  if (!page) {
    notFound()
  }

  return <RenderBlocks blocks={page.layout} />
}
