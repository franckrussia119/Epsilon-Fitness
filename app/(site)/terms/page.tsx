import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function Page() {
  const { legal, site } = getContent()
  return (
    <section style={{ padding: 'calc(114px + 4rem) 5% 6rem', background: 'white' }}>
      <SectionReveal style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 className="display-heading" style={{ fontSize: '2.2rem', color: 'var(--text)', marginBottom: '1.5rem' }}>Terms of Service</h1>
        {legal.terms.filter(Boolean).map((p, i) => <p key={i} style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>{p}</p>)}
        {site.email && (
          <p style={{ color: 'var(--muted)', lineHeight: 1.85 }}>
            Questions: <a href={`mailto:${site.email}`} style={{ color: 'var(--primary)' }}>{site.email}</a>
          </p>
        )}
      </SectionReveal>
    </section>
  )
}
