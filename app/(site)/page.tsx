import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Hero from '@/components/Hero'
import QuickActions from '@/components/QuickActions'
import SectionReveal from '@/components/SectionReveal'
import StatCounter from '@/components/StatCounter'
import ProgramCard from '@/components/ProgramCard'
import TrainerCard from '@/components/TrainerCard'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
import CTASection from '@/components/CTASection'
import { getContent } from '@/cms/store'
import { programs, trainers } from '@/lib/site-data'

export default function Home() {
  const { home: h } = getContent()
  const PROGRAMS = programs()
  const TRAINERS = trainers()
  return (
    <>
      <Hero {...h.hero} />
      <QuickActions items={h.quick} />

      {/* ABOUT PREVIEW */}
      <section style={{ padding: '7rem 5% 6rem', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <SectionReveal className="img-zoom" style={{ borderRadius: 4, overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {h.about.image.src && <img src={h.about.image.src} alt={h.about.image.alt || ''} style={{ width: '100%', height: 460, objectFit: 'cover', objectPosition: h.about.image.pos || 'center' }} />}
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <span className="section-tag">{h.about.tag}</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--text)', marginBottom: '1.5rem' }}>{h.about.title}</h2>
            {h.about.paragraphs.filter(Boolean).map((p, i) => <p key={i} style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>{p}</p>)}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
              {h.about.checklist.filter(Boolean).map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="var(--primary)" />
                  <p style={{ color: 'var(--text)', fontSize: '0.88rem', fontWeight: 600 }}>{item}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Learn More <ArrowRight size={15} /></Link>
          </SectionReveal>
        </div>
      </section>

      {h.stats.length > 0 && (
        <section style={{ padding: '5rem 5%', background: 'var(--secondary)' }}>
          <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
            {h.stats.map((s, i) => <StatCounter key={i} text={s.value} label={s.label} />)}
          </div>
        </section>
      )}

      {/* PROGRAMS */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">{h.programsTag}</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}>{h.programsTitle}</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {PROGRAMS.map((p, i) => (
              <SectionReveal key={p.slug} delay={i * 0.06}><ProgramCard program={p} /></SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROGRAM EDITORIAL */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', minHeight: 520 }}>
        <div className="img-zoom" style={{ position: 'relative' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {h.featured.image.src && <img src={h.featured.image.src} alt={h.featured.image.alt || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: h.featured.image.pos || 'center', minHeight: 320 }} />}
        </div>
        <div style={{ background: 'var(--secondary)', padding: '4rem 3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span className="section-tag">{h.featured.tag}</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'white', marginBottom: '1.25rem' }}>{h.featured.title}</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.85, marginBottom: '1.75rem', fontSize: '0.92rem' }}>{h.featured.text}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2rem' }}>
            {h.featured.points.filter(Boolean).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <CheckCircle2 size={16} color="var(--accent)" />
                <p style={{ color: 'white', fontSize: '0.9rem' }}>{item}</p>
              </div>
            ))}
          </div>
          {h.featured.button && <Link href={h.featured.link || '/programs'} className="cta-btn" style={{ width: 'fit-content' }}>{h.featured.button}</Link>}
        </div>
      </section>

      {TRAINERS.length > 0 && <section style={{ padding: '7rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">{h.trainersTag}</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white' }}>{h.trainersTitle}</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {TRAINERS.slice(0, 4).map((t, i) => (
              <SectionReveal key={t.slug} delay={i * 0.06}><TrainerCard trainer={t} /></SectionReveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/trainers" className="cta-btn-outline">View All Trainers</Link>
          </div>
        </div>
      </section>}

      <WhyChooseUs tag={h.whyTag} title={h.whyTitle} items={h.why} />
      <Testimonials tag={h.testimonialsTag} title={h.testimonialsTitle} items={h.testimonials} />
      <CTASection />
    </>
  )
}
