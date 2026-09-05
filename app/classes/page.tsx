import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import ClassTimetable from '@/components/ClassTimetable'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Class Timetable - ${BRAND.name}` }

export default function Classes() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 300, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Classes' }]} /></div>
          <span className="section-tag">Weekly Schedule</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Class Timetable</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <ClassTimetable />
        </div>
      </section>
      <CTASection />
    </>
  )
}
