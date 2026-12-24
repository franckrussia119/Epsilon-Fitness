import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import ProgramCard from '@/components/ProgramCard'
import WhyChooseUs from '@/components/WhyChooseUs'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'
import { programs } from '@/lib/site-data'

export function generateMetadata(): Metadata {
  return { title: 'Programs', description: programs().map((p) => p.name).join(', ') }
}

export default function Programs() {
  const { programs: P, home } = getContent()
  return (
    <>
      <PageBanner tag={home.programsTag} title={home.programsTitle} image={P.headerImage} crumbs={[{ label: 'Programs' }]} />
      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
          {programs().map((p, i) => <SectionReveal key={p.slug} delay={i * 0.06}><ProgramCard program={p} /></SectionReveal>)}
        </div>
      </section>
      <WhyChooseUs tag={home.whyTag} title={home.whyTitle} items={home.why} />
      <CTASection />
    </>
  )
}
