
import Link from 'next/link'

import type { KitchenDesign } from '@/payload-types'

import { MediaImage } from './MediaImage'
import { formatCurrency } from '@/utilities/formatCurrency'

export function KitchenDesignCard({
  design,
}: {
  design: KitchenDesign
}) {
  const layout =
    typeof design.kitchenLayout === 'object'
      ? design.kitchenLayout?.name
      : null

  return (
    <Link
      href={`/kitchen-designs/${design.slug}`}
      className="group block border border-sand bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <MediaImage
          media={design.featuredImage}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {design.isFeatured && (
          <span className="absolute left-4 top-4 bg-primary px-3 py-2 text-xs font-medium text-white">
            Featured
          </span>
        )}
      </div>

      <div className="space-y-4 p-6">
        {layout && (
          <p className="text-xs uppercase tracking-widest text-primary">
            {layout}
          </p>
        )}

        <h2 className="font-heading text-3xl">
          {design.title}
        </h2>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {design.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-4">
          <div>
            <p className="text-xs text-muted">
              Starting from
            </p>

            <p className="text-lg font-semibold text-primary">
              {typeof design.startingPrice === 'number'
                ? formatCurrency(design.startingPrice)
                : 'Request a quote'}
            </p>
          </div>

          <span className="text-sm font-medium text-primary">
            Explore Design →
          </span>
        </div>
      </div>
    </Link>
  )
}
