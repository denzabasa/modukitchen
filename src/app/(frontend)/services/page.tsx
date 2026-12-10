
import type { Metadata } from 'next'

import { RichText } from '@payloadcms/richtext-lexical/react'

import { getServices } from '@/lib/catalogueQueries'

import { PageHero } from '@/components/ui/PageHero'
import { MediaImage } from '@/components/ui/MediaImage'
import { QuotationCTA } from '@/components/ui/QuotationCTA'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore our kitchen design, custom cabinetry, material consultation and installation services.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <PageHero
        eyebrow="What We Do"
        heading="Our Services"
        description="From initial consultation to professional installation, we bring your dream kitchen to life."
      />

      {services.length === 0 && (
        <p className="container-site py-16 text-center text-muted">
          Our services will be available soon.
        </p>
      )}

      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.slug}
          className={`section-padding ${
            index % 2 === 0
              ? 'bg-white'
              : 'bg-background'
          }`}
        >
          <div className="container-site grid items-center gap-12 lg:grid-cols-2">
            <div
              className={`aspect-[4/3] overflow-hidden bg-sand ${
                index % 2 !== 0
                  ? 'lg:order-2'
                  : ''
              }`}
            >
              <MediaImage
                media={service.featuredImage}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Service {String(index + 1).padStart(2, '0')}
              </p>

              <h2 className="font-heading text-4xl md:text-5xl">
                {service.title}
              </h2>

              <p className="text-lg leading-relaxed text-muted">
                {service.excerpt}
              </p>

              <RichText
                data={service.description}
                className="space-y-4 leading-relaxed text-muted [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6"
              />

              {Boolean(service.features?.length) && (
                <ul className="space-y-3">
                  {service.features?.map(
                    (item, i) => (
                      <li
                        key={item.id || i}
                        className="flex gap-3 text-sm"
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
              )}

              {Boolean(service.processSteps?.length) && (
                <details className="border-t border-sand pt-4">
                  <summary className="cursor-pointer font-medium text-primary">
                    Our Process
                  </summary>

                  <ol className="mt-5 space-y-5">
                    {service.processSteps?.map(
                      (step, i) => (
                        <li key={step.id || i}>
                          <h3 className="font-semibold">
                            {i + 1}. {step.title}
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {step.description}
                          </p>
                        </li>
                      ),
                    )}
                  </ol>
                </details>
              )}
            </div>
          </div>
        </section>
      ))}

      <QuotationCTA
        heading="Let's design something beautiful."
        description="Our team is ready to help you plan your next kitchen project."
      />
    </>
  )
}
