import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import PricingCard from '@/components/PricingCard'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  return { title: 'Membership Plans', description: getContent().pricing.plans.map((p) => p.name).join(', ') }
}

export default function Pricing() {
  const { pricing: p, site } = getContent()
  return (
    <>
      <PageBanner tag={`Join ${site.name}`} title="Membership Plans" image={p.headerImage} crumbs={[{ label: 'Pricing' }]} />
      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', alignItems: 'center' }}>
          {p.plans.filter((x) => x.name).map((plan, i) => <SectionReveal key={i} delay={i * 0.08}><PricingCard plan={plan} /></SectionReveal>)}
        </div>
        {p.note && <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem', marginTop: '3rem' }}>{p.note}</p>}
      </section>
      <CTASection />
    </>
  )
}
