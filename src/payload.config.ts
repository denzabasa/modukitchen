import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Projects } from './collections/Projects'
import { KitchenDesigns } from './collections/KitchenDesigns'
import { Materials } from './collections/Materials'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { InquiryAttachments } from './collections/InquiryAttachments'
import { Inquiries } from './collections/Inquiries'

import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { SiteSettings } from './globals/SiteSettings'

import { Pages } from './collections/Pages'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const isVercel = process.env.VERCEL === '1'

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  globals: [
    Header,
    Footer,
    SiteSettings,
  ],
  collections: [
    Users,
    Media,
    Categories,
    Projects,
    KitchenDesigns,
    Materials,
    Services,
    Testimonials,
    InquiryAttachments,
    Inquiries,
    Pages,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    push: !isVercel && process.env.DISABLE_DB_PUSH !== 'true',
  }),
  email: isVercel
  ? undefined
  : nodemailerAdapter({
      defaultFromAddress:
      process.env.EMAIL_FROM_ADDRESS ||
      'hello@modukitchen.example',

    defaultFromName:
      process.env.EMAIL_FROM_NAME ||
      'ModuKitchen',

    transportOptions: {
      host: process.env.SMTP_HOST || '127.0.0.1',
      port: Number(process.env.SMTP_PORT || 1030),
      secure: process.env.SMTP_SECURE === 'true',
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: isVercel,
      alwaysInsertFields: true,
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: false,
    }),
  ],
})
