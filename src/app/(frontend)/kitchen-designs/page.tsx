
import type { Metadata } from 'next'

import { getKitchenDesigns } from '@/lib/catalogueQueries'

import { PageHero } from '@/components/ui/PageHero'
import { KitchenDesignCard } from '@/components/ui/KitchenDesignCard'
import { QuotationCTA } from '@/components/ui/QuotationCTA'

export const metadata: Metadata = {
  title: 'Kitchen Designs',
  description:
    'Discover modular kitchen design concepts tailored to modern living.',
}

export default async function KitchenDesignsPage() {
  const designs = await getKitchenDesigns()

  return (
    <>
      <PageHero
        eyebrow="Find Your Inspiration"
        heading="Kitchen Designs"
        description="Explore our collection of thoughtfully designed kitchens, created to suit different spaces, styles and lifestyles."
      />

      <section className="section-padding">
        <div className="container-site">
          <p className="mb-8 text-sm text-muted">
            {designs.length}{' '}
            {designs.length === 1
              ? 'design'
              : 'designs'}{' '}
            available
          </p>

          {designs.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {designs.map((design) => (
                <KitchenDesignCard
                  key={design.id}
                  design={design}
                />
              ))}
            </div>
          ) : (
            <div className="bg-sand py-16 text-center">
              <h2 className="font-heading text-3xl">
                New designs coming soon.
              </h2>
            </div>
          )}
        </div>
      </section>

      <QuotationCTA
        heading="Can't find your perfect kitchen?"
        description="We can create a personalised kitchen design tailored to your space and requirements."
      />
    </>
  )
}
