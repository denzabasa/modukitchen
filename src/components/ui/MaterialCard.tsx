
import type { Material } from '@/payload-types'

import { MediaImage } from './MediaImage'

export function MaterialCard({
  material,
}: {
  material: Material
}) {
  const materialType =
    typeof material.materialType === 'object'
      ? material.materialType?.name
      : null

  return (
    <article className="group overflow-hidden border border-sand bg-white">
      <div className="aspect-square overflow-hidden bg-sand">
        <MediaImage
          media={material.swatchImage}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>

      <div className="space-y-3 p-5">
        {materialType && (
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {materialType}
          </p>
        )}

        <h3 className="font-heading text-2xl">
          {material.name}
        </h3>

        {material.description && (
          <p className="text-sm leading-relaxed text-muted">
            {material.description}
          </p>
        )}

        <dl className="space-y-2 text-sm">
          {material.finish && (
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Finish</dt>
              <dd className="capitalize">
                {material.finish}
              </dd>
            </div>
          )}

          {material.colour && (
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Colour</dt>
              <dd>{material.colour}</dd>
            </div>
          )}
        </dl>

        {Boolean(material.specifications?.length) && (
          <details className="border-t border-sand pt-3">
            <summary className="cursor-pointer text-sm font-medium text-primary">
              Specifications
            </summary>

            <dl className="mt-3 space-y-2 text-sm">
              {material.specifications?.map(
                (spec, index) => (
                  <div
                    key={spec.id || index}
                    className="flex justify-between gap-3"
                  >
                    <dt className="text-muted">
                      {spec.label}
                    </dt>
                    <dd>{spec.value}</dd>
                  </div>
                ),
              )}
            </dl>
          </details>
        )}
      </div>
    </article>
  )
}
