import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import ProgramCard from '@/components/ProgramCard'
import WhyChooseUs from '@/components/WhyChooseUs'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { PROGRAMS } from '@/lib/programs'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Programs - ${BRAND.name}` }

export default function Programs() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 340, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Programs' }]} /></div>
          <span className="section-tag">What We Offer</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Our Programs</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {PROGRAMS.map((p, i) => (
            <SectionReveal key={p.slug} delay={i * 0.06}><ProgramCard program={p} /></SectionReveal>
          ))}
        </div>
      </section>
      <WhyChooseUs />
      <CTASection />
    </>
  )
}
