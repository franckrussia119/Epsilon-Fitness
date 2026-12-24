import type { MetadataRoute } from 'next'
import { getContent } from '@/cms/store'
import { programs, trainers, posts } from '@/lib/site-data'

export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getContent().site.url.replace(/\/$/, '')
  const t = trainers()
  const pages = ['', '/about', '/programs', ...(t.length ? ['/trainers'] : []), '/classes', '/pricing', '/bmi-calculator', '/gallery', '/blog', '/contact', '/quote', '/privacy', '/terms']
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...programs().map((p) => ({ url: `${base}/programs/${p.slug}`, lastModified: new Date() })),
    ...t.map((x) => ({ url: `${base}/trainers/${x.slug}`, lastModified: new Date() })),
    ...posts().map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date() })),
  ]
}
