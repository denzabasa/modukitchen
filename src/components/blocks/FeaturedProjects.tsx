
import Link from 'next/link'

import type {
  FeaturedProjectsBlock,
} from '@/payload-types'

import { getFeaturedProjects } from '@/lib/queries'
import { ProjectCard } from '@/components/ui/ProjectCard'

export async function FeaturedProjects({
  heading,
  description,
  limit,
  showViewAll,
}: FeaturedProjectsBlock) {
  const projects = await getFeaturedProjects(limit)

  if (!projects.length) {
    return null
  }

  return (
    <section className="section-padding bg-background">
      <div className="container-site">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Our Portfolio
          </p>

          <h2 className="font-heading text-4xl md:text-5xl">
            {heading}
          </h2>

          {description && (
            <p className="mt-5 leading-relaxed text-muted">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {showViewAll && (
          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex border border-primary px-7 py-4 text-sm font-medium text-primary hover:bg-sand"
            >
              View All Projects →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
