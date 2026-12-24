import type { Metadata } from 'next'
import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Facility Gallery' }

export default function GalleryPage() {
  const { gallery: g } = getContent()
  return (
    <>
      <PageBanner tag="Our Facility" title="Facility Gallery" image={g.headerImage} crumbs={[{ label: 'Gallery' }]} />
      <section style={{ padding: '5rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}><Gallery images={g.images} /></div>
      </section>
      <CTASection />
    </>
  )
}
