'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

import type { Img } from '@/cms/types'

export default function Gallery({ images }: { images: Img[] }) {
  const GALLERY_IMAGES = images.filter((i) => i.src)
  const [active, setActive] = useState<number | null>(null)

  const next = () => setActive((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length))
  const prev = () => setActive((i) => (i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length))

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '180px', gap: '0.75rem' }} className="gallery-grid">
        {GALLERY_IMAGES.map((img, i) => (
          <button
            key={i} onClick={() => setActive(i)} aria-label={`Open photo ${i + 1}${img.alt ? `: ${img.alt}` : ''}`}
            className="img-zoom hover-lift"
            style={{ border: 'none', padding: 0, cursor: 'pointer', overflow: 'hidden', borderRadius: 4, gridRow: i % 5 === 0 ? 'span 2' : 'span 1' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            <button aria-label="Close" onClick={() => setActive(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}><X size={28} /></button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev() }} style={{ position: 'absolute', left: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}><ChevronLeft size={32} /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={GALLERY_IMAGES[active].src} alt={GALLERY_IMAGES[active].alt || ''} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 4 }} />
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); next() }} style={{ position: 'absolute', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}><ChevronRight size={32} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
