import path from 'path'
import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Users } from './collections/Users'
import { SecureFiles } from './collections/SecureFiles'
import { MemberApplications } from './collections/MemberApplications'
import { ApplicationStatusHistory } from './collections/ApplicationStatusHistory'
import { FareGuidelines } from './collections/FareGuidelines'
import { Complaints } from './collections/Complaints'
import { ComplaintStatusHistory } from './collections/ComplaintStatusHistory'
import { CommunitySettings } from './globals/CommunitySettings'
import { CommunityGuidelines } from './globals/CommunityGuidelines'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  db: mongooseAdapter({ url: process.env.DATABASE_URI || process.env.MONGODB_URI || '' }),
  editor: lexicalEditor(),
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [
    Admins,
    Users,
    MemberApplications,
    SecureFiles,
    FareGuidelines,
    Complaints,
    ApplicationStatusHistory,
    ComplaintStatusHistory,
    Media,
    Folders,
    Tags,
  ],
  globals: [CommunityGuidelines, CommunitySettings],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [
    vercelBlobStorage({
      token: process.env.BLOB_READ_WRITE_TOKEN,
      enabled: !!process.env.BLOB_READ_WRITE_TOKEN,
      // ID cards are served only through Payload's access checks; the random
      // suffix keeps the stored file address from being guessed.
      addRandomSuffix: true,
      collections: { media: true, 'secure-files': true },
    }),
  ],
})
