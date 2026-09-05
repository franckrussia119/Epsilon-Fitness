import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Facility Gallery - ${BRAND.name}` }

export default function GalleryPage() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 300, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Gallery' }]} /></div>
          <span className="section-tag">Our Facility</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Facility Gallery</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <Gallery />
        </div>
      </section>
      <CTASection />
    </>
  )
}
