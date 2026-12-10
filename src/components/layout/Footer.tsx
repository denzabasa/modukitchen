
import Link from 'next/link'

import {
  getFooter,
  getSiteSettings,
} from '@/lib/queries'

import { CMSLink } from '@/components/ui/CMSLink'

export async function Footer() {
  const [footer, settings] = await Promise.all([
    getFooter(),
    getSiteSettings(),
  ])

  const year = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="container-site py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Link
              href="/"
              className="font-heading text-3xl font-semibold"
            >
              {settings.siteName || 'ModuKitchen'}.
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-sand">
              {footer.description || settings.tagline}
            </p>
          </div>

          {footer.navigationGroups?.map(
            (group, index) => (
              <div key={group.id || index}>
                <h2 className="mb-5 font-heading text-xl">
                  {group.title}
                </h2>

                <div className="flex flex-col gap-3">
                  {group.links?.map((link, i) => (
                    <CMSLink
                      key={link.id || i}
                      {...link}
                      className="text-sm text-sand hover:text-white"
                    />
                  ))}
                </div>
              </div>
            ),
          )}

          {footer.showContactInformation && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl">
                Contact Us
              </h2>

              {settings.address && (
                <p className="whitespace-pre-line text-sm text-sand">
                  {settings.address}
                </p>
              )}

              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="block break-all text-sm text-sand"
                >
                  {settings.contactEmail}
                </a>
              )}

              {settings.contactPhone && (
                <p className="text-sm text-sand">
                  {settings.contactPhone}
                </p>
              )}

              {settings.businessHours && (
                <p className="whitespace-pre-line text-sm text-sand">
                  {settings.businessHours}
                </p>
              )}

              {footer.showSocialLinks && (
                <div className="flex flex-wrap gap-4">
                  {settings.socialLinks?.map(
                    (link, index) => (
                      <CMSLink
                        key={link.id || index}
                        {...link}
                        className="text-sm text-sand underline"
                      />
                    ),
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-sm text-sand">
          © {year}{' '}
          {footer.copyright ||
            'ModuKitchen. All rights reserved.'}
        </div>
      </div>
    </footer>
  )
}
