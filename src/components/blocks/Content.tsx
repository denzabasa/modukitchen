
import { RichText } from '@payloadcms/richtext-lexical/react'

import type { ContentBlock } from '@/payload-types'

import { MediaImage } from '@/components/ui/MediaImage'

export function Content({
  heading,
  body,
  image,
  imagePosition,
}: ContentBlock) {
  const hasImage =
    image && typeof image === 'object'

  return (
    <section className="section-padding bg-white">
      <div
        className={`container-site grid items-center gap-12 ${
          hasImage ? 'lg:grid-cols-2' : ''
        }`}
      >
        <div
          className={
            hasImage && imagePosition === 'left'
              ? 'lg:order-2'
              : ''
          }
        >
          {heading && (
            <h2 className="mb-6 font-heading text-4xl md:text-5xl">
              {heading}
            </h2>
          )}

          <RichText
            data={body}
            className="space-y-4 text-base leading-relaxed text-muted [&_a]:text-primary [&_a]:underline [&_h2]:text-3xl [&_h3]:text-2xl [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6"
          />
        </div>

        {hasImage && (
          <div className="aspect-[4/3] overflow-hidden">
            <MediaImage
              media={image}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
