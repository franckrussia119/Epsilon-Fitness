import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import ProgramCard from '@/components/ProgramCard'
import Breadcrumbs from '@/components/Breadcrumbs'
import { PROGRAMS, getProgramBySlug } from '@/lib/programs'
import { BRAND } from '@/lib/brand'

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const program = getProgramBySlug(params.slug)
  return { title: program ? `${program.name} - ${BRAND.name}` : 'Program Not Found' }
}

export default function ProgramDetail({ params }: { params: { slug: string } }) {
  const program = getProgramBySlug(params.slug)
  if (!program) return notFound()
  const related = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3)

  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 380, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${program.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.8)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Programs', href: '/programs' }, { label: program.name }]} /></div>
          <span className="section-tag">{program.tagline}</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>{program.name}</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2rem' }}>{program.description}</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '1.25rem', textTransform: 'uppercase' }}>What to Expect</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {program.benefits.map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <p style={{ color: 'var(--text)', fontSize: '0.92rem' }}>{b}</p>
                </div>
              ))}
            </div>
            <Link href="/quote" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Join Now <ArrowRight size={15} /></Link>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <div style={{ position: 'sticky', top: 130 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '1.25rem', textTransform: 'uppercase' }}>Related Programs</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {related.map((p) => <div key={p.slug} style={{ height: 200 }}><ProgramCard program={p} /></div>)}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
