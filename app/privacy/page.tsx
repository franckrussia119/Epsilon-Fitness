import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `Privacy Policy - ${BRAND.name}` }

export default function Privacy() {
  return (
    <section style={{ paddingTop: '114px', padding: '6rem 5%', background: 'white' }}>
      <SectionReveal style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 className="display-heading" style={{ fontSize: '2.2rem', color: 'var(--text)', marginBottom: '1.5rem' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          This is placeholder legal content. Replace this page with a real privacy policy reviewed by
          a qualified lawyer before collecting member data in production.
        </p>
        <p style={{ color: 'var(--muted)', lineHeight: 1.85 }}>
          For questions about this policy, contact us at{' '}
          <a href={`mailto:${BRAND.email}`} style={{ color: 'var(--primary)' }}>{BRAND.email}</a>.
        </p>
      </SectionReveal>
    </section>
  )
}
