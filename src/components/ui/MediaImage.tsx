
import Image from 'next/image'

import type { Media } from '@/payload-types'

type MediaImageProps = {
  media?: number | Media | null
  className?: string
  priority?: boolean
  sizes?: string
}

export function MediaImage({
  media,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: MediaImageProps) {
  if (
    !media ||
    typeof media !== 'object' ||
    !media.url
  ) {
    return (
      <div
        className={`bg-sand ${className}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <Image
      src={media.url}
      alt={media.alt || ''}
      width={media.width || 1200}
      height={media.height || 800}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  )
}
