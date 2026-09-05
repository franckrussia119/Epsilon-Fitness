'use client'
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { initialTestimonials } from '@/lib/fitness-data'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)
  const testimonials = initialTestimonials.slice(0, 9)

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : 3)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - perView)
  const next = useCallback(() => setIndex((i) => Math.min(i + 1, maxIndex)), [maxIndex])
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])
  const visible = testimonials.slice(index, index + perView)

  return (
    <section style={{ padding: '7rem 5%', background: 'white' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">Testimonials</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}>What Our Members Say</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${perView}, 1fr)`, gap: '2rem', marginBottom: '2rem' }}>
          <AnimatePresence mode="wait">
            {visible.map((t, i) => (
              <motion.div key={index + '-' + i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: i * 0.06 }} className="hover-lift" style={{ background: 'var(--surface)', padding: '2.5rem', borderRadius: 4, border: '1px solid var(--border)' }}>
                <Quote size={22} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1.25rem' }}>{Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} color="var(--accent)" fill="var(--accent)" />)}</div>
                <p style={{ color: '#334155', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem', fontStyle: 'italic' }}>&ldquo;{t.quote}&rdquo;</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{t.name}</p>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{t.location} &middot; {t.stat}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {maxIndex > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button aria-label="Previous" onClick={prev} disabled={index === 0} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === 0 ? 'default' : 'pointer', opacity: index === 0 ? 0.4 : 1 }}><ChevronLeft size={16} /></button>
            <button aria-label="Next" onClick={next} disabled={index === maxIndex} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === maxIndex ? 'default' : 'pointer', opacity: index === maxIndex ? 0.4 : 1 }}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </section>
  )
}
