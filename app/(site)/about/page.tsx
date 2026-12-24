import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Compass, Heart, ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import StatCounter from '@/components/StatCounter'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  return { title: 'About Us', description: getContent().about.paragraphs[0]?.slice(0, 160) }
}

const ICONS = [Target, Compass, Heart]

export default function About() {
  const { about: a, home } = getContent()
  return (
    <>
      <PageBanner tag="Who We Are" title="About Us" image={a.headerImage} crumbs={[{ label: 'About' }]} />

      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '4rem', alignItems: 'center' }}>
          {a.image.src && (
            <SectionReveal className="img-zoom" style={{ borderRadius: 4, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.image.src} alt={a.image.alt || ''} style={{ width: '100%', height: 460, objectFit: 'cover', objectPosition: a.image.pos || 'center' }} />
            </SectionReveal>
          )}
          <SectionReveal delay={0.1}>
            <span className="section-tag">{a.tag}</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--text)', marginBottom: '1.5rem' }}>{a.title}</h2>
            {a.paragraphs.filter(Boolean).map((p, i) => <p key={i} style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>{p}</p>)}
            <Link href="/programs" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>Explore Programs <ArrowRight size={15} /></Link>
          </SectionReveal>
        </div>
      </section>

      {a.values.length > 0 && (
        <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
          <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
            {a.values.map((v, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <SectionReveal key={i} delay={i * 0.08} className="hover-lift" style={{ background: 'white', padding: '2.5rem', borderRadius: 4, border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(225,18,58,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}><Icon size={26} color="var(--primary)" /></div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>{v.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>{v.desc}</p>
                </SectionReveal>
              )
            })}
          </div>
        </section>
      )}

      {home.stats.length > 0 && (
        <section style={{ padding: '5rem 5%', background: 'var(--primary)' }}>
          <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
            {home.stats.map((s, i) => <StatCounter key={i} text={s.value} label={s.label} />)}
          </div>
        </section>
      )}
      <CTASection />
    </>
  )
}
