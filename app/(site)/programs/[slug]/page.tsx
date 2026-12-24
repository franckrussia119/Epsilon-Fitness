import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import ProgramCard from '@/components/ProgramCard'
import Breadcrumbs from '@/components/Breadcrumbs'
import { programs } from '@/lib/site-data'

type P = { params: { slug: string } | Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const program = programs().find((p) => p.slug === slug)
  return { title: program ? program.name : 'Program Not Found', description: program?.description.slice(0, 160) }
}

export default async function ProgramDetail({ params }: P) {
  const { slug } = await params
  const PROGRAMS = programs()
  const program = PROGRAMS.find((p) => p.slug === slug)
  if (!program) return notFound()
  const related = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3)

  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 380, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: program.image.src ? `url(${program.image.src})` : undefined, backgroundSize: 'cover', backgroundPosition: program.image.pos || 'center', background: program.image.src ? undefined : 'var(--secondary)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.8)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Programs', href: '/programs' }, { label: program.name }]} /></div>
          <span className="section-tag">{program.tagline}</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>{program.name}</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2rem' }}>{program.description}</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '1.25rem', textTransform: 'uppercase' }}>What to Expect</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {program.benefits.filter(Boolean).map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <p style={{ color: 'var(--text)', fontSize: '0.92rem' }}>{b}</p>
                </div>
              ))}
            </div>
            <Link href={`/quote?program=${encodeURIComponent(program.name)}`} className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Join Now <ArrowRight size={15} /></Link>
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
