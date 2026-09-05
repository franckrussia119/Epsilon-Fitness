import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Compass, Heart, ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import StatCounter from '@/components/StatCounter'
import CTASection from '@/components/CTASection'
import Breadcrumbs from '@/components/Breadcrumbs'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `About Us - ${BRAND.name}` }

const VALUES = [
  { icon: Target, title: 'Mission', desc: 'Help every member build a stronger, more capable version of themselves through expert coaching.' },
  { icon: Compass, title: 'Vision', desc: 'Be the standard for premium fitness coaching — measurable results, not just memberships.' },
  { icon: Heart, title: 'Values', desc: 'Discipline, community, and results guide every program and every session we run.' },
]

export default function About() {
  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 340, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'About' }]} /></div>
          <span className="section-tag">Who We Are</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>About Us</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <SectionReveal className="img-zoom" style={{ borderRadius: 4, overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80" alt="Epsilon Fitness training floor" style={{ width: '100%', height: 460, objectFit: 'cover' }} />
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <span className="section-tag">Our Story</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--text)', marginBottom: '1.5rem' }}>Your Home for Real Results</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>Epsilon Fitness was built around a simple idea: coaching should be measurable, community should be real, and every session should move you closer to your goal.</p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>Our trainers bring genuine elite-level experience — from former strength coaches to championship athletes — into every class format we run.</p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>Whether you're chasing a strength milestone, a body composition goal, or just consistency, our programs are built to meet you where you are and push you forward.</p>
            <Link href="/programs" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Explore Programs <ArrowRight size={15} /></Link>
          </SectionReveal>
        </div>
      </section>

      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {VALUES.map((v, i) => (
            <SectionReveal key={v.title} delay={i * 0.08} className="hover-lift" style={{ background: 'white', padding: '2.5rem', borderRadius: 4, border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(225,18,58,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                <v.icon size={26} color="var(--primary)" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>{v.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>{v.desc}</p>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section style={{ padding: '5rem 5%', background: 'var(--primary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          <StatCounter value={10} suffix="+" label="Years Experience" />
          <StatCounter value={25} suffix="+" label="Expert Trainers" />
          <StatCounter value={5000} suffix="+" label="Members" />
          <StatCounter value={50} suffix="+" label="Weekly Classes" />
        </div>
      </section>

      <CTASection />
    </>
  )
}
