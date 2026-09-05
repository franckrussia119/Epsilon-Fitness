'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80" alt="Athlete lifting weights" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,11,15,0.75) 0%, rgba(11,11,15,0.55) 40%, rgba(11,11,15,0.95) 100%)' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1320px', margin: '0 auto', padding: '0 5%', paddingTop: '114px', width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: 700 }}>
          <span className="section-tag">Train &bull; Perform &bull; Transform</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)', color: 'white', marginBottom: '1.5rem' }}>
            Build A Stronger<br />Version of You
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: 520 }}>
            Professional coaching, powerful workouts, and a community built to help you achieve your goals.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/quote" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Join Now <ArrowRight size={16} /></Link>
            <Link href="/programs" className="cta-btn-outline">Explore Programs</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
