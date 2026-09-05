import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import PricingCard from '@/components/PricingCard'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { PLANS } from '@/lib/pricing'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Membership Plans - ${BRAND.name}` }

export default function Pricing() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 300, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Pricing' }]} /></div>
          <span className="section-tag">Join Epsilon</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Membership Plans</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          {PLANS.map((plan, i) => (
            <SectionReveal key={plan.name} delay={i * 0.08}><PricingCard plan={plan} /></SectionReveal>
          ))}
        </div>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.8rem', marginTop: '3rem' }}>Pricing shown is placeholder — final rates confirmed during signup.</p>
      </section>
      <CTASection />
    </>
  )
}
