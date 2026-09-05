import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Terms of Service - ${BRAND.name}` }

export default function Terms() {
  return (
    <section style={{ paddingTop: '114px', padding: '6rem 5%', background: 'white' }}>
      <SectionReveal style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 className="display-heading" style={{ fontSize: '2.2rem', color: 'var(--text)', marginBottom: '1.5rem' }}>Terms of Service</h1>
        <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          This is placeholder legal content. Replace this page with real terms of service reviewed by
          a qualified lawyer before launch, particularly around membership cancellation, liability
          waivers, and injury disclaimers common to fitness facilities.
        </p>
        <p style={{ color: 'var(--muted)', lineHeight: 1.85 }}>
          For questions about these terms, contact us at{' '}
          <a href={`mailto:${BRAND.email}`} style={{ color: 'var(--primary)' }}>{BRAND.email}</a>.
        </p>
      </SectionReveal>
    </section>
  )
}
