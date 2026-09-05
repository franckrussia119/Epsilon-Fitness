import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import TrainerCard from '@/components/TrainerCard'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { initialTrainers } from '@/lib/fitness-data'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Trainers - ${BRAND.name}` }

export default function Trainers() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 340, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Trainers' }]} /></div>
          <span className="section-tag">Our Team</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Meet Our Trainers</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '6rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {initialTrainers.map((t, i) => (
            <SectionReveal key={t.id} delay={i * 0.05}><TrainerCard trainer={t} /></SectionReveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  )
}
