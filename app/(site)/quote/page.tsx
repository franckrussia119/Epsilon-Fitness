import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import PageBanner from '@/components/PageBanner'
import { JoinForm } from '@/components/Forms'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { join } = getContent()
  return { title: join.title, description: join.text }
}

type SP = { plan?: string; program?: string; class?: string }

export default async function QuotePage({ searchParams }: { searchParams: SP | Promise<SP> }) {
  const sp = (await searchParams) || {}
  const { join: j, pricing } = getContent()
  return (
    <>
      <PageBanner tag={j.tag} title={j.title} crumbs={[{ label: j.title }]} />
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <SectionReveal style={{ maxWidth: '640px', margin: '0 auto' }}>
          {j.text && <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem', textAlign: 'center' }}>{j.text}</p>}
          <JoinForm plans={pricing.plans.map((p) => p.name).filter(Boolean)} success={j.success} preset={{ plan: sp.plan, goal: sp.program || sp.class }} />
        </SectionReveal>
      </section>
    </>
  )
}
