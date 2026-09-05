import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Instagram, Twitter, Linkedin, Award, ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Breadcrumbs from '@/components/Breadcrumbs'
import { initialTrainers, initialClassSchedules } from '@/lib/fitness-data'
import { BRAND } from '@/lib/brand'

export function generateStaticParams() {
  return initialTrainers.map((t) => ({ id: t.id }))
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const trainer = initialTrainers.find((t) => t.id === params.id)
  return { title: trainer ? `${trainer.name} - ${BRAND.name}` : 'Trainer Not Found' }
}

export default function TrainerDetail({ params }: { params: { id: string } }) {
  const trainer = initialTrainers.find((t) => t.id === params.id)
  if (!trainer) return notFound()
  const classes = initialClassSchedules.filter((c) => c.trainer === trainer.name).slice(0, 5)

  return (
    <>
      <div style={{ paddingTop: '114px', padding: '2rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}><Breadcrumbs items={[{ label: 'Trainers', href: '/trainers' }, { label: trainer.name }]} /></div>
      </div>
      <section style={{ padding: '4rem 5% 6rem', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <div style={{ borderRadius: 4, overflow: 'hidden', marginBottom: '1.5rem' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={trainer.image} alt={trainer.name} style={{ width: '100%', height: 480, objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {trainer.socials.instagram && <a href="#" style={{ color: 'white' }}><Instagram size={20} /></a>}
              {trainer.socials.twitter && <a href="#" style={{ color: 'white' }}><Twitter size={20} /></a>}
              {trainer.socials.linkedin && <a href="#" style={{ color: 'white' }}><Linkedin size={20} /></a>}
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h1 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'white', marginBottom: '0.5rem' }}>{trainer.name}</h1>
            <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{trainer.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.75rem' }}>{trainer.specialty}</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '1.5rem' }}>{trainer.bio}</p>
            <p style={{ color: 'var(--accent)', fontStyle: 'italic', fontSize: '1rem', marginBottom: '2rem', borderLeft: '3px solid var(--primary)', paddingLeft: '1rem' }}>&ldquo;{trainer.quote}&rdquo;</p>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase' }}>Certifications</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
              {trainer.certifications.map((c, i) => (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(225,18,58,0.12)', border: '1px solid rgba(225,18,58,0.3)', color: 'white', fontSize: '0.78rem', padding: '0.4rem 0.85rem', borderRadius: 999 }}>
                  <Award size={12} color="var(--primary)" /> {c}
                </span>
              ))}
            </div>

            {classes.length > 0 && (
              <>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase' }}>Teaches</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
                  {Array.from(new Set(classes.map((c) => c.className))).map((cls) => (
                    <span key={cls} style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', padding: '0.4rem 0.9rem', borderRadius: 999 }}>{cls}</span>
                  ))}
                </div>
              </>
            )}

            <Link href="/quote" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Book a Session <ArrowRight size={15} /></Link>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
