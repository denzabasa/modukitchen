
import type { Metadata } from 'next'
import Link from 'next/link'

import {
  getProjects,
  getProjectCategories,
  parseProjectFilters,
} from '@/lib/projectQueries'

import { ProjectCard } from '@/components/ui/ProjectCard'
import { ProjectFilters } from '@/components/projects/ProjectFilters'

export const metadata: Metadata = {
  title: 'Our Projects',
  description:
    'Explore our modular kitchen projects, designs and craftsmanship.',
}

type PageProps = {
  searchParams: Promise<
    Record<
      string,
      string | string[] | undefined
    >
  >
}

export default async function ProjectsPage({
  searchParams,
}: PageProps) {
  const params = await searchParams

  const filters = parseProjectFilters(params)

  const [projects, categories] =
    await Promise.all([
      getProjects(
        filters.layout,
        filters.style,
        filters.page,
      ),
      getProjectCategories(),
    ])

  function getPageURL(page: number) {
    const query = new URLSearchParams()

    if (filters.layout) {
      query.set(
        'layout',
        String(filters.layout),
      )
    }

    if (filters.style) {
      query.set(
        'style',
        String(filters.style),
      )
    }

    query.set('page', String(page))

    return `/projects?${query.toString()}`
  }

  return (
    <>
      <section className="bg-sand py-20">
        <div className="container-site text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Our Portfolio
          </p>

          <h1 className="font-heading text-5xl md:text-7xl">
            Our Projects
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">
            Discover beautifully crafted kitchens
            that combine functionality,
            craftsmanship and timeless design.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-site">
          <ProjectFilters
            layouts={categories.layouts}
            styles={categories.styles}
            selectedLayout={filters.layout}
            selectedStyle={filters.style}
          />

          <p className="my-8 text-sm text-muted">
            {projects.totalDocs}{' '}
            {projects.totalDocs === 1
              ? 'project'
              : 'projects'}{' '}
            found
          </p>

          {projects.docs.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.docs.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <div className="bg-sand py-20 text-center">
              <h2 className="font-heading text-3xl">
                No projects found
              </h2>

              <p className="mt-3 text-muted">
                Try selecting a different layout
                or style.
              </p>

              <Link
                href="/projects"
                className="mt-6 inline-block text-primary underline"
              >
                View all projects
              </Link>
            </div>
          )}

          {projects.totalPages > 1 && (
            <nav
              aria-label="Project pagination"
              className="mt-12 flex items-center justify-center gap-6"
            >
              {projects.hasPrevPage &&
                projects.prevPage && (
                  <Link
                    href={getPageURL(
                      projects.prevPage,
                    )}
                    className="border border-primary px-5 py-3 text-sm text-primary"
                  >
                    Previous
                  </Link>
                )}

              <span className="text-sm text-muted">
                Page {projects.page} of{' '}
                {projects.totalPages}
              </span>

              {projects.hasNextPage &&
                projects.nextPage && (
                  <Link
                    href={getPageURL(
                      projects.nextPage,
                    )}
                    className="border border-primary px-5 py-3 text-sm text-primary"
                  >
                    Next
                  </Link>
                )}
            </nav>
          )}
        </div>
      </section>

      <section className="bg-foreground py-16 text-center text-background">
        <div className="container-site">
          <h2 className="font-heading text-4xl">
            Inspired by our work?
          </h2>

          <p className="mt-4 text-sand">
            Let&apos;s create a kitchen that is
            uniquely yours.
          </p>

          <Link
            href="/quotation"
            className="mt-6 inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
          >
            Request a Free Quotation
          </Link>
        </div>
      </section>
    </>
  )
}
