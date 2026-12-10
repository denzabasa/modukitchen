
import type { Page } from '@/payload-types'

import { Hero } from './Hero'
import { Content } from './Content'
import { FeaturedProjects } from './FeaturedProjects'
import { CTA } from './CTA'

type RenderBlocksProps = {
  blocks: Page['layout']
}

export function RenderBlocks({
  blocks,
}: RenderBlocksProps) {
  if (!blocks?.length) {
    return null
  }

  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id || index

        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} {...block} />

          case 'content':
            return <Content key={key} {...block} />

          case 'featuredProjects':
            return (
              <FeaturedProjects
                key={key}
                {...block}
              />
            )

          case 'cta':
            return <CTA key={key} {...block} />

          default:
            return null
        }
      })}
    </>
  )
}
