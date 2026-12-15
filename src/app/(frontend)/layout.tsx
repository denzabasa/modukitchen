
import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/queries'

import {
  Inter,
  Cormorant_Garamond,
} from 'next/font/google'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

import './styles.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  const favicon =
    settings.favicon &&
    typeof settings.favicon === 'object'
      ? settings.favicon
      : null

  return {
    title: settings.defaultMetaTitle || 'ModuKitchen',
    description:
      settings.defaultMetaDescription ||
      'Beautiful kitchens, designed for living.',

    ...(favicon?.url
      ? {
          icons: {
            icon: favicon.url,
            shortcut: favicon.url,
          },
        }
      : {}),
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
