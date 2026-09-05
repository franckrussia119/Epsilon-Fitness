import type { MetadataRoute } from 'next'
import { PROGRAMS } from '@/lib/programs'
import { BLOG_POSTS } from '@/lib/blog'
import { initialTrainers } from '@/lib/fitness-data'

// Update this to your real production domain once deployed.
const BASE_URL = 'https://epsilonfitness.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/about', '/programs', '/trainers', '/classes', '/pricing', '/bmi-calculator', '/gallery', '/blog', '/contact', '/quote', '/privacy', '/terms'].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }))

  const programPages = PROGRAMS.map((p) => ({ url: `${BASE_URL}/programs/${p.slug}`, lastModified: new Date() }))
  const trainerPages = initialTrainers.map((t) => ({ url: `${BASE_URL}/trainers/${t.id}`, lastModified: new Date() }))
  const blogPages = BLOG_POSTS.map((p) => ({ url: `${BASE_URL}/blog/${p.slug}`, lastModified: new Date() }))

  return [...staticPages, ...programPages, ...trainerPages, ...blogPages]
}
