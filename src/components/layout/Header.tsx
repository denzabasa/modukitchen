
import Link from 'next/link'

import {
  getHeader,
  getSiteSettings,
} from '@/lib/queries'

import { CMSLink } from '@/components/ui/CMSLink'
import { MediaImage } from '@/components/ui/MediaImage'

export async function Header() {
  const [header, settings] = await Promise.all([
    getHeader(),
    getSiteSettings(),
  ])

  const navigation = header.navigation ?? []

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-background">
      <div className="container-site flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="shrink-0">
          {settings.logo &&
          typeof settings.logo === 'object' ? (
            <MediaImage
              media={settings.logo}
              className="h-auto w-[160px] object-contain lg:w-[220px]"
              sizes="(min-width: 1024px) 220px, 160px"
            />
          ) : (
            <span className="font-heading text-3xl font-semibold text-primary">
              {settings.siteName || 'ModuKitchen'}.
            </span>
          )}
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navigation.map((item, index) => (
            <CMSLink
              key={item.id || index}
              {...item}
              className="text-sm font-medium transition-colors hover:text-primary"
            />
          ))}
        </nav>

        {header.cta?.enabled && (
          <CMSLink
            label={header.cta.label}
            url={header.cta.url}
            className="hidden bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark lg:inline-flex"
          />
        )}

        <details className="relative lg:hidden">
          <summary className="cursor-pointer border border-primary px-4 py-2 text-sm text-primary">
            Menu
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full mt-3 flex w-64 flex-col gap-4 border border-sand bg-background p-6 shadow-lg"
          >
            {navigation.map((item, index) => (
              <CMSLink
                key={item.id || index}
                {...item}
                className="text-sm font-medium"
              />
            ))}

            {header.cta?.enabled && (
              <CMSLink
                label={header.cta.label}
                url={header.cta.url}
                className="bg-primary px-5 py-3 text-center text-sm text-white"
              />
            )}
          </nav>
        </details>
      </div>
    </header>
  )
}
