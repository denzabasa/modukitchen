
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Material } from '@/payload-types'

import { RichText } from '@payloadcms/richtext-lexical/react'

import {
  getProjectBySlug,
  getRelatedProjects,
} from '@/lib/projectQueries'

import { MediaImage } from '@/components/ui/MediaImage'
import { ProjectCard } from '@/components/ui/ProjectCard'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  const project = await getProjectBySlug(slug)

  return {
    title: project?.title ?? 'Project',
    description: project?.excerpt,
  }
}

export default async function ProjectDetailPage({
  params,
}: PageProps) {
  const { slug } = await params

  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const layout =
    typeof project.kitchenLayout === 'object'
      ? project.kitchenLayout
      : null

  const projectType =
    typeof project.projectType === 'object'
      ? project.projectType
      : null

  const styles = project.kitchenStyles
    .map((style) =>
      typeof style === 'object'
        ? style.name
        : null,
    )
    .filter(Boolean)
    .join(', ')

  const materials = (project.materials ?? [])
    .filter(
      (material): material is Material =>
        typeof material === 'object' &&
        material !== null &&
        material.isActive === true,
    )

  const relatedProjects =
    await getRelatedProjects(
      project.id,
      layout?.id,
    )

  const specifications = [
    {
      label: 'Kitchen Layout',
      value: layout?.name,
    },
    {
      label: 'Kitchen Style',
      value: styles,
    },
    {
      label: 'Project Type',
      value: projectType?.name,
    },
    {
      label: 'Location',
      value: project.location,
    },
    {
      label: 'Completion Date',
      value: project.completionDate
        ? new Intl.DateTimeFormat('en-PH', {
            dateStyle: 'long',
            timeZone: 'UTC',
          }).format(
            new Date(project.completionDate),
          )
        : null,
    },
  ]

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
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span aria-current="page">
              {project.title}
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <MediaImage
                media={project.featuredImage}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                {projectType?.name ||
                  'Our Portfolio'}
              </p>

              <h1 className="font-heading text-5xl leading-tight md:text-6xl">
                {project.title}
              </h1>

              <p className="text-lg leading-relaxed text-muted">
                {project.excerpt}
              </p>

              <dl className="grid grid-cols-2 gap-5 border-y border-sand py-6">
                {specifications.map(
                  ({ label, value }) =>
                    value && (
                      <div key={label}>
                        <dt className="text-xs uppercase tracking-wider text-muted">
                          {label}
                        </dt>

                        <dd className="mt-2 font-medium">
                          {value}
                        </dd>
                      </div>
                    ),
                )}
              </dl>

              <Link
                href="/quotation"
                className="inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
              >
                Request a Similar Kitchen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 className="mb-6 font-heading text-4xl">
              About This Project
            </h2>

            <RichText
              data={project.description}
              className="space-y-4 leading-relaxed text-muted [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6"
            />
          </div>
        </div>
      </section>

      {Boolean(project.gallery?.length) && (
        <section className="section-padding">
          <div className="container-site">
            <h2 className="mb-10 font-heading text-4xl">
              Project Gallery
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {project.gallery?.map(
                (item, index) => (
                  <figure
                    key={item.id || index}
                  >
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

            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {materials.map((material) => (
                <div key={material.id}>
                  <div className="aspect-square overflow-hidden">
                    <MediaImage
                      media={material.swatchImage}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>

                  <h3 className="mt-4 font-heading text-2xl">
                    {material.name}
                  </h3>

                  {material.finish && (
                    <p className="mt-1 text-sm capitalize text-muted">
                      {material.finish}
                    </p>
                  )}
                </div>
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
              {relatedProjects.map(
                (relatedProject) => (
                  <ProjectCard
                    key={relatedProject.id}
                    project={relatedProject}
                  />
                ),
              )}
            </div>
          </div>
        </section>
      )}

      <section className="bg-foreground py-16 text-center text-background">
        <div className="container-site">
          <h2 className="font-heading text-4xl md:text-5xl">
            Your dream kitchen starts here.
          </h2>

          <p className="mt-4 text-sand">
            Tell us about your project and
            let&apos;s bring it to life.
          </p>

          <Link
            href="/quotation"
            className="mt-8 inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  )
}
