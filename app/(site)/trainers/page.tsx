import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SectionReveal from '@/components/SectionReveal'
import TrainerCard from '@/components/TrainerCard'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'
import { trainers } from '@/lib/site-data'

export function generateMetadata(): Metadata {
  return { title: 'Trainers', description: trainers().map((t) => `${t.name}, ${t.role}`).join(' · ') }
}

export default function Trainers() {
  const { trainers: T, home } = getContent()
  const list = trainers()
  if (!list.length) notFound()
  return (
    <>
      <PageBanner tag={home.trainersTag} title={home.trainersTitle} image={T.headerImage} crumbs={[{ label: 'Trainers' }]} />
      <section style={{ padding: '6rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
          {list.map((t, i) => <SectionReveal key={t.slug} delay={i * 0.05}><TrainerCard trainer={t} /></SectionReveal>)}
        </div>
      </section>
      <CTASection />
    </>
  )
}
