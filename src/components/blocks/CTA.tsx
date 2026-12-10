
import type { CTABlock } from '@/payload-types'

import { CMSLink } from '@/components/ui/CMSLink'

export function CTA({
  heading,
  description,
  button,
  theme,
}: CTABlock) {
  const isDark = theme === 'dark'

  return (
    <section
      className={`section-padding ${
        isDark
          ? 'bg-foreground text-background'
          : 'bg-sand text-foreground'
      }`}
    >
      <div className="container-site text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="font-heading text-4xl md:text-6xl">
            {heading}
          </h2>

          {description && (
            <p
              className={`mx-auto max-w-xl leading-relaxed ${
                isDark ? 'text-sand' : 'text-muted'
              }`}
            >
              {description}
            </p>
          )}

          {button?.label && button.url && (
            <CMSLink
              {...button}
              className="inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
            />
          )}
        </div>
      </div>
    </section>
  )
}
