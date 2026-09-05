'use client'
import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

export default function StatCounter({ value, suffix = '', label, dark = true }: { value: number; suffix?: string; label: string; dark?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1200, bounce: 0 })

  useEffect(() => { if (inView) motionVal.set(value) }, [inView, value, motionVal])
  useEffect(() => spring.on('change', (latest) => { if (ref.current) ref.current.textContent = Math.round(latest).toString() }), [spring])

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="display-heading" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: dark ? 'white' : 'var(--text)' }}>
        <span ref={ref}>0</span>{suffix}
      </div>
      <p style={{ color: dark ? 'rgba(255,255,255,0.55)' : 'var(--muted)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '0.5rem' }}>{label}</p>
    </div>
  )
}
