
import type { Metadata } from 'next'

import { getQuotationOptions } from '@/lib/quotationQueries'
import { QuotationForm } from '@/components/forms/QuotationForm'

export const metadata: Metadata = {
  title: 'Request a Quotation',
  description:
    'Tell us about your dream kitchen and receive a personalised quotation from ModuKitchen.',
}

type PageProps = {
  searchParams: Promise<{
    design?: string | string[]
  }>
}

export default async function QuotationPage({
  searchParams,
}: PageProps) {
  const [params, options] =
    await Promise.all([
      searchParams,
      getQuotationOptions(),
    ])

  const requestedDesignID =
    typeof params.design === 'string' &&
    /^\d+$/.test(params.design)
      ? Number(params.design)
      : undefined

  const selectedDesign =
    options.designs.find(
      (design) =>
        design.id === requestedDesignID,
    )

  const selectedLayout =
    options.layouts.find(
      (layout) =>
        layout.id === selectedDesign?.layoutID,
    )

  return (
    <section className="section-padding">
      <div className="container-site">
        <div className="grid overflow-hidden border border-sand lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="bg-foreground p-8 text-background md:p-12 lg:p-16">
            <div className="space-y-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-oak">
                Let&apos;s Build Your Dream Kitchen
              </p>

              <h1 className="font-heading text-5xl leading-tight md:text-6xl">
                Your vision.
                <br />
                <span className="italic text-oak">
                  Our craftsmanship.
                </span>
              </h1>

              <p className="leading-relaxed text-sand">
                Whether you&apos;re renovating your
                existing kitchen or designing a new
                space, our team is here to help you
                bring your ideas to life.
              </p>

              <div className="space-y-6 border-t border-white/20 pt-8">
                {[
                  {
                    title: 'Personalised Consultation',
                    description:
                      'We listen to your ideas and understand your requirements.',
                  },
                  {
                    title: 'Transparent Quotations',
                    description:
                      'Receive a quotation tailored to your project and budget.',
                  },
                  {
                    title: 'Premium Materials',
                    description:
                      'Choose from our carefully selected materials and finishes.',
                  },
                  {
                    title: 'Expert Craftsmanship',
                    description:
                      'Thoughtful design and professional installation.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className="text-oak"
                    >
                      ✓
                    </span>

                    <div>
                      <h2 className="font-medium">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-sand">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/20 pt-8">
                <h2 className="font-heading text-2xl">
                  What happens next?
                </h2>

                <ol className="mt-5 space-y-4 text-sm text-sand">
                  <li>01. Submit your requirements</li>
                  <li>02. Our team reviews your project</li>
                  <li>03. Discuss your design and quotation</li>
                  <li>04. Bring your dream kitchen to life</li>
                </ol>
              </div>
            </div>
          </aside>

          <div className="bg-white p-6 md:p-10 lg:p-12">
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
                Start Your Project
              </p>

              <h2 className="font-heading text-4xl">
                Request a Quote
              </h2>

              <p className="mt-4 leading-relaxed text-muted">
                Tell us a little about yourself and
                your kitchen project.
              </p>
            </div>

            <QuotationForm
              layouts={options.layouts}
              designs={options.designs}
              initialDesignID={selectedDesign?.id}
              initialLayoutID={selectedLayout?.id}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
