
import Link from 'next/link'

import type { Project } from '@/payload-types'
import { MediaImage } from './MediaImage'

export function ProjectCard({
  project,
}: {
  project: Project
}) {
  const layout =
    typeof project.kitchenLayout === 'object'
      ? project.kitchenLayout?.name
      : null

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
    >
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <MediaImage
          media={project.featuredImage}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="space-y-2 py-5">
        {layout && (
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            {layout}
          </p>
        )}

        <h3 className="font-heading text-2xl">
          {project.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {project.excerpt}
        </p>

        <span className="inline-block text-sm font-medium text-primary">
          View project →
        </span>
      </div>
    </Link>
  )
}
