import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Award, ArrowRight } from 'lucide-react'
import { BrandIcon } from '@/components/Brands'
import SectionReveal from '@/components/SectionReveal'
import Breadcrumbs from '@/components/Breadcrumbs'
import { getContent } from '@/cms/store'
import { trainers } from '@/lib/site-data'

type P = { params: { id: string } | Promise<{ id: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params
  const trainer = trainers().find((t) => t.slug === id)
  return { title: trainer ? trainer.name : 'Trainer Not Found', description: trainer?.bio.slice(0, 160) }
}

export default async function TrainerDetail({ params }: P) {
  const { id } = await params
  const trainer = trainers().find((t) => t.slug === id)
  if (!trainer) return notFound()
  const first = trainer.name.split(' ')[0].toLowerCase()
  const classes = getContent().classes.items.filter((c) => c.coach && (c.coach.toLowerCase() === trainer.name.toLowerCase() || c.coach.toLowerCase() === first))

  return (
    <>
      <div style={{ paddingTop: '114px', padding: '2rem 5%', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}><Breadcrumbs items={[{ label: 'Trainers', href: '/trainers' }, { label: trainer.name }]} /></div>
      </div>
      <section style={{ padding: '4rem 5% 6rem', background: 'var(--secondary)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <div style={{ borderRadius: 4, overflow: 'hidden', marginBottom: '1.5rem' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {trainer.image.src && <img src={trainer.image.src} alt={trainer.name} style={{ width: '100%', height: 480, objectFit: 'cover', objectPosition: trainer.image.pos || 'center 20%' }} />}
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {trainer.instagram && <a href={trainer.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${trainer.name} on Instagram`} style={{ color: 'white' }}><BrandIcon name="instagram" size={20} /></a>}
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h1 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'white', marginBottom: '0.5rem' }}>{trainer.name}</h1>
            <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{trainer.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.75rem' }}>{trainer.specialty}</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '1.5rem' }}>{trainer.bio}</p>
            {trainer.quote && <p style={{ color: 'var(--accent)', fontStyle: 'italic', fontSize: '1rem', marginBottom: '2rem', borderLeft: '3px solid var(--primary)', paddingLeft: '1rem' }}>&ldquo;{trainer.quote}&rdquo;</p>}

            {trainer.certifications.filter(Boolean).length > 0 && <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase' }}>Certifications</h3>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
              {trainer.certifications.filter(Boolean).map((c, i) => (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(225,18,58,0.12)', border: '1px solid rgba(225,18,58,0.3)', color: 'white', fontSize: '0.78rem', padding: '0.4rem 0.85rem', borderRadius: 999 }}>
                  <Award size={12} color="var(--primary)" /> {c}
                </span>
              ))}
            </div>

            {classes.length > 0 && (
              <>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'white', marginBottom: '1rem', textTransform: 'uppercase' }}>Teaches</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
                  {Array.from(new Set(classes.map((c) => c.name))).map((cls) => (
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
