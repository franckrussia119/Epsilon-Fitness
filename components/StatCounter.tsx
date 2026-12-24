'use client'
import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

// Animated figure. Counts up when the text starts with a number (e.g. "1,200+").
export default function StatCounter({ text, label, dark = true }: { text: string; label: string; dark?: boolean }) {
  const m = /^([^\d]*)([\d,.\s]+)(.*)$/.exec(text.trim())
  const value = m ? Number(m[2].replace(/[\s,]/g, '')) : NaN
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1200, bounce: 0 })
  const animate = m && isFinite(value)

  useEffect(() => { if (inView && animate) motionVal.set(value) }, [inView, value, motionVal, animate])
  useEffect(() => spring.on('change', (latest) => { if (ref.current) ref.current.textContent = Math.round(latest).toLocaleString('en') }), [spring])

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="display-heading" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: dark ? 'white' : 'var(--text)' }}>
        {animate ? <>{m![1]}<span ref={ref}>0</span>{m![3]}</> : text}
      </div>
      <p style={{ color: dark ? 'rgba(255,255,255,0.6)' : 'var(--muted)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '0.5rem' }}>{label}</p>
    </div>
  )
}
