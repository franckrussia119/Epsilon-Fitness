import type { Metadata } from 'next'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './globals.css'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { site, home } = getContent()
  let base: URL
  try { base = new URL(site.url) } catch { base = new URL('https://epsilonfitness.com') }
  const title = `${site.name} - ${site.tagline}`
  return {
    metadataBase: base,
    title: { default: title, template: `%s - ${site.name}` },
    description: site.description,
    openGraph: { title, description: site.description, type: 'website', images: home.hero.image.src ? [home.hero.image.src] : [] },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
