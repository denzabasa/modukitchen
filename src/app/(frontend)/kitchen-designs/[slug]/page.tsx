
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { RichText } from '@payloadcms/richtext-lexical/react'

import type {
  Material,
  Project,
} from '@/payload-types'

import { getKitchenDesignBySlug } from '@/lib/catalogueQueries'

import { MediaImage } from '@/components/ui/MediaImage'
import { MaterialCard } from '@/components/ui/MaterialCard'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { QuotationCTA } from '@/components/ui/QuotationCTA'

import { formatCurrency } from '@/utilities/formatCurrency'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  const design = await getKitchenDesignBySlug(slug)

  return {
    title: design?.title ?? 'Kitchen Design',
    description: design?.excerpt,
  }
}

export default async function KitchenDesignDetailPage({
  params,
}: PageProps) {
  const { slug } = await params

  const design = await getKitchenDesignBySlug(slug)

  if (!design) {
    notFound()
  }

  const layout =
    typeof design.kitchenLayout === 'object'
      ? design.kitchenLayout
      : null

  const styles = (design.kitchenStyles ?? [])
    .map((style) =>
      typeof style === 'object'
        ? style?.name
        : null,
    )
    .filter(Boolean)
    .join(', ')

  const materials = (design.materials ?? [])
    .filter(
      (material): material is Material =>
        typeof material === 'object' &&
        material !== null &&
        material.isActive === true,
    )

  const relatedProjects = (
    design.relatedProjects ?? []
  ).filter(
    (project): project is Project =>
      typeof project === 'object' &&
      project !== null &&
      project._status === 'published',
  )

  const quotationURL =
    `/quotation?design=${design.id}`

  return (
    <>
      <section className="py-12 lg:py-16">
        <div className="container-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap gap-2 text-sm text-muted"
          >
            <Link href="/">Home</Link>
            <span>/</span>

            <Link href="/kitchen-designs">
              Kitchen Designs
            </Link>

            <span>/</span>

            <span aria-current="page">
              {design.title}
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <MediaImage
                media={design.featuredImage}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {layout?.name || 'Kitchen Design'}
              </p>

              <h1 className="font-heading text-5xl md:text-6xl">
                {design.title}
              </h1>

              <p className="text-lg leading-relaxed text-muted">
                {design.excerpt}
              </p>

              <dl className="space-y-4 border-y border-sand py-6">
                {styles && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted">
                      Kitchen Style
                    </dt>
                    <dd className="mt-1 font-medium">
                      {styles}
                    </dd>
                  </div>
                )}

                {design.estimatedInstallationTime && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted">
                      Estimated Installation
                    </dt>
                    <dd className="mt-1 font-medium">
                      {design.estimatedInstallationTime}
                    </dd>
                  </div>
                )}

                {typeof design.startingPrice === 'number' && (
                  <div>
                    <dt className="text-sm text-muted">
                      Starting from
                    </dt>

                    <dd className="mt-1 font-heading text-4xl text-primary">
                      {formatCurrency(
                        design.startingPrice,
                      )}
                    </dd>

                    <p className="mt-2 text-xs text-muted">
                      Final pricing depends on dimensions,
                      materials and project requirements.
                    </p>
                  </div>
                )}
              </dl>

              <Link
                href={quotationURL}
                className="inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
              >
                Request a Quote for This Design
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-heading text-4xl">
              About This Design
            </h2>

            <RichText
              data={design.description}
              className="space-y-4 leading-relaxed text-muted [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6"
            />
          </div>

          {Boolean(design.keyFeatures?.length) && (
            <div>
              <h2 className="mb-6 font-heading text-4xl">
                Key Features
              </h2>

              <ul className="space-y-4">
                {design.keyFeatures?.map(
                  (item, index) => (
                    <li
                      key={item.id || index}
                      className="flex gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="text-primary"
                      >
                        ✓
                      </span>

                      {item.feature}
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}
        </div>
      </section>

      {Boolean(design.gallery?.length) && (
        <section className="section-padding">
          <div className="container-site">
            <h2 className="mb-10 font-heading text-4xl">
              Design Gallery
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {design.gallery?.map(
                (item, index) => (
                  <figure key={item.id || index}>
                    <div className="aspect-[4/3] overflow-hidden bg-sand">
                      <MediaImage
                        media={item.image}
                        className="h-full w-full object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    {item.caption && (
                      <figcaption className="mt-3 text-sm text-muted">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {materials.length > 0 && (
        <section className="section-padding bg-sand">
          <div className="container-site">
            <h2 className="mb-10 font-heading text-4xl">
              Materials &amp; Finishes
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {materials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="section-padding">
          <div className="container-site">
            <h2 className="mb-10 font-heading text-4xl">
              Related Projects
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <QuotationCTA
        heading="Make this kitchen your own."
        description="We'll customise this design to suit your space, lifestyle and budget."
        href={quotationURL}
      />
    </>
  )
}
