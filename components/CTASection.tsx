import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getContent } from '@/cms/store'

export default function CTASection() {
  const { home: { cta }, site } = getContent()
  return (
    <section style={{ position: 'relative', padding: '7rem 5%', textAlign: 'center', overflow: 'hidden', background: 'var(--secondary)' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {cta.image.src && <img src={cta.image.src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: cta.image.pos || 'center' }} />}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.85)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
        <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'white', marginBottom: '1.25rem' }}>{cta.title}</h2>
        {cta.text && <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>{cta.text}</p>}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/quote" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>{site.ctaLabel} <ArrowRight size={16} /></Link>
          <Link href="/contact" className="cta-btn-outline">Book a Free Consultation</Link>
        </div>
      </div>
    </section>
  )
}
