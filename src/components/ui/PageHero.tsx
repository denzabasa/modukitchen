
type PageHeroProps = {
  eyebrow?: string
  heading: string
  description?: string
}

export function PageHero({
  eyebrow,
  heading,
  description,
}: PageHeroProps) {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="container-site text-center">
        {eyebrow && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            {eyebrow}
          </p>
        )}

        <h1 className="font-heading text-5xl md:text-7xl">
          {heading}
        </h1>

        {description && (
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
