
import type { HeroBlock } from '@/payload-types'

import { CMSLink } from '@/components/ui/CMSLink'
import { MediaImage } from '@/components/ui/MediaImage'

export function Hero({
  eyebrow,
  heading,
  description,
  image,
  buttons,
}: HeroBlock) {
  return (
    <section className="bg-background">
      <div className="container-site grid items-center gap-10 py-12 lg:min-h-[650px] lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="space-y-7">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              {eyebrow}
            </p>
          )}

          <h1 className="font-heading text-5xl leading-[1.05] md:text-6xl xl:text-7xl">
            {heading}
          </h1>

          {description && (
            <p className="max-w-lg text-lg leading-relaxed text-muted">
              {description}
            </p>
          )}

          <div className="flex flex-wrap gap-4 pt-3">
            {buttons?.map((button, index) => (
              <CMSLink
                key={button.id || index}
                {...button}
                className={
                  index === 0
                    ? 'bg-primary px-7 py-4 text-sm font-medium text-white hover:bg-primary-dark'
                    : 'border border-primary px-7 py-4 text-sm font-medium text-primary hover:bg-sand'
                }
              />
            ))}
          </div>
        </div>

        <div className="aspect-[4/5] overflow-hidden bg-sand lg:aspect-[5/6]">
          <MediaImage
            media={image}
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
