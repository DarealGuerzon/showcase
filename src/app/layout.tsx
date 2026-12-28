import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { bricolage, jetbrains } from '@/lib/fonts'
import { TopBar } from '@/components/TopBar'
import { ScrollCraftMount } from '@/components/ScrollCraftMount'
import './scrollcraft.css'
import './globals.css'

const description =
  'PH100 2026. Full-stack developer who ships the systems teams run their day on: CRMs synced with Google Sheets, time and attendance, approval workflows, reporting platforms.'

export const metadata: Metadata = {
  metadataBase: new URL('https://darylguerzon.dev'),
  title: {
    default: 'Daryl Guerzon · Full-stack developer',
    template: '%s · Daryl Guerzon',
  },
  description,
  keywords: ['full-stack developer', 'PH100', 'internal tools', 'CRM', 'Google Sheets sync', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Philippines', 'freelance'],
  authors: [{ name: 'Daryl Guerzon', url: 'https://darylguerzon.dev' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://darylguerzon.dev',
    title: 'Daryl Guerzon · Full-stack developer',
    description,
    siteName: 'Daryl Guerzon',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Daryl Guerzon, full-stack developer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daryl Guerzon · Full-stack developer',
    description,
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
}

const contract = `
THESIS: Daryl is a living changelog. The page is his release history: name as the latest release, systems as entries. It refuses the dev-portfolio card grid and the dark-neon hero.
OWN-WORLD: ink black ground, one committed PH100 purple field, bone type; Bricolage Grotesque for voice, JetBrains Mono only for release metadata. Purple marks what went live.
STORY: a recruiter or client meets the person first (name, portrait, PH100), sees proof of shipping in the ledger, reads releases, emails him.
FIRST VIEWPORT: top bar with Email me at right; left, the name at hero scale with the Latest v2026.12 release stamp directly under it, one-line lede, PH100 pill; right, portrait on a purple slab bleeding off the edge; bottom, the system ledger, each row a link to its release.
FORM: release ledger, the assigned candidate from the roll, seed a3f4ed1f, recolored black and purple by the user.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jetbrains.variable}`}>
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: `<!--${contract}-->` }} />
        <noscript>
          {/* The engine reveals [data-sc-in] content; without JS show it outright. */}
          <style>{'[data-sc-in],[data-sc-stagger]>*{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a className="skip" href="#production">
          Skip to the releases
        </a>
        <TopBar />
        <main>{children}</main>
        <ScrollCraftMount />
        <Analytics />
      </body>
    </html>
  )
}
