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
import { PROGRAMS } from '@/lib/programs'
import { initialTrainers } from '@/lib/fitness-data'

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />

      {/* ABOUT PREVIEW */}
      <section style={{ padding: '7rem 5% 6rem', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <SectionReveal className="img-zoom" style={{ borderRadius: 4, overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80" alt="Epsilon Fitness gym floor" style={{ width: '100%', height: 460, objectFit: 'cover' }} />
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <span className="section-tag">About Epsilon</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--text)', marginBottom: '1.5rem' }}>More Than a Gym. A Community Built for Results.</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>Epsilon Fitness brings elite-level coaching, immersive class formats, and premium facilities together under one roof — built for people serious about transformation.</p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>Every trainer on our floor has real elite-level experience, every program is backed by measurable progress tracking, and every member becomes part of a community that pushes each other further.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
              {['Professional certified coaches', 'Modern premium equipment', 'Personalized training programs', 'Supportive results-driven community'].map((item, i) => (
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

      {/* STATS */}
      <section style={{ padding: '5rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          <StatCounter value={10} suffix="+" label="Years Experience" />
          <StatCounter value={25} suffix="+" label="Expert Trainers" />
          <StatCounter value={5000} suffix="+" label="Members" />
          <StatCounter value={50} suffix="+" label="Weekly Classes" />
        </div>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', marginTop: '1.5rem' }}>Placeholder figures — replace with verified statistics.</p>
      </section>

      {/* PROGRAMS */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">What We Offer</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}>Our Programs</h2>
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
          <img src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=900&q=80" alt="Personal training session" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ background: 'var(--secondary)', padding: '4rem 3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span className="section-tag">Featured Program</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'white', marginBottom: '1.25rem' }}>Transform Your Body. Transform Your Mind.</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.85, marginBottom: '1.75rem', fontSize: '0.92rem' }}>Our Personal Training program pairs you with a dedicated coach for fully personalized programming, nutrition guidance, and progress tracking every step of the way.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2rem' }}>
            {['Personalized coaching', 'Progressive training', 'Nutrition guidance', 'Performance tracking'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <CheckCircle2 size={16} color="var(--accent)" />
                <p style={{ color: 'white', fontSize: '0.9rem' }}>{item}</p>
              </div>
            ))}
          </div>
          <Link href="/programs/personal-training" className="cta-btn" style={{ width: 'fit-content' }}>Start Training</Link>
        </div>
      </section>

      {/* TRAINERS */}
      <section style={{ padding: '7rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">Our Team</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white' }}>Meet Our Trainers</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {initialTrainers.slice(0, 4).map((t, i) => (
              <SectionReveal key={t.id} delay={i * 0.06}><TrainerCard trainer={t} /></SectionReveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/trainers" className="cta-btn-outline">View All Trainers</Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  )
}
