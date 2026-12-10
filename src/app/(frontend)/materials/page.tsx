
import type { Metadata } from 'next'

import type { Material } from '@/payload-types'

import { getMaterials } from '@/lib/catalogueQueries'

import { PageHero } from '@/components/ui/PageHero'
import { MaterialCard } from '@/components/ui/MaterialCard'
import { QuotationCTA } from '@/components/ui/QuotationCTA'

export const metadata: Metadata = {
  title: 'Materials & Finishes',
  description:
    'Explore our selection of premium cabinet finishes, countertops, backsplashes and hardware.',
}

export default async function MaterialsPage() {
  const materials = await getMaterials()

  const groups = new Map<string, Material[]>()

  for (const material of materials) {
    const type = material.materialType

    const groupName =
      typeof type === 'object' && type
        ? type.name
        : 'Other Materials'

    const existing = groups.get(groupName) ?? []

    groups.set(groupName, [
      ...existing,
      material,
    ])
  }

  const materialGroups = Array.from(
    groups.entries(),
  ).sort(([a], [b]) => a.localeCompare(b))

  return (
    <>
      <PageHero
        eyebrow="Quality in Every Detail"
        heading="Materials & Finishes"
        description="Discover carefully selected materials that combine durability, functionality and timeless beauty."
      />

      {materialGroups.length === 0 && (
        <p className="container-site py-16 text-center text-muted">
          Our material catalogue will be available soon.
        </p>
      )}

      {materialGroups.map(
        ([groupName, items], index) => (
          <section
            key={groupName}
            className={`section-padding ${
              index % 2 === 0
                ? 'bg-background'
                : 'bg-white'
            }`}
          >
            <div className="container-site">
              <h2 className="mb-10 font-heading text-4xl md:text-5xl">
                {groupName}
              </h2>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((material) => (
                  <MaterialCard
                    key={material.id}
                    material={material}
                  />
                ))}
              </div>
            </div>
          </section>
        ),
      )}

      <QuotationCTA
        heading="Need help choosing your materials?"
        description="Let our team help you find the perfect combination of finishes for your kitchen."
      />
    </>
  )
}
