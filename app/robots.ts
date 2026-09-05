import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    // Update this to your real production domain once deployed.
    sitemap: 'https://epsilonfitness.com/sitemap.xml',
  }
}
