'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Breadcrumbs from '@/components/Breadcrumbs'
import { BRAND } from '@/lib/brand'

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) { setStatus('sent'); setForm(initialForm) } else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <>
      <div style={{ paddingTop: '114px', background: 'var(--secondary)', padding: '6rem 5% 4rem' }}>
        <SectionReveal style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Contact' }]} /></div>
          <span className="section-tag">Visit Us</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Contact Us</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '5rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <h2 className="display-heading" style={{ fontSize: '1.7rem', color: 'var(--text)', marginBottom: '2rem' }}>Get In Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {[[Phone, 'Phone', BRAND.phone], [Mail, 'Email', BRAND.email], [MapPin, 'Address', BRAND.address], [Clock, 'Hours', BRAND.hours]].map(([Icon, title, val]: any, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={19} color="var(--primary)" />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '0.3rem' }}>{title}</p>
                    <p style={{ color: 'var(--text)', fontWeight: 600, fontSize: '0.95rem' }}>{val}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ borderRadius: 4, overflow: 'hidden', height: 260, background: 'var(--surface)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" alt="Map placeholder" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="display-heading" style={{ fontSize: '1.7rem', color: 'var(--text)', marginBottom: '2rem' }}>Send Us a Message</h2>
            {status === 'sent' ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#f0fdf4', border: '1px solid var(--primary)', padding: '2.5rem', borderRadius: 4, textAlign: 'center' }}>
                <CheckCircle2 size={32} color="var(--primary)" style={{ margin: '0 auto 0.75rem', display: 'block' }} />
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text)', fontSize: '1.1rem' }}>Message sent!</p>
                <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Our team will reply within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input required className="form-input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" className="form-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <input type="tel" className="form-input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input className="form-input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                <textarea required className="form-input" rows={5} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: 'vertical' }} />
                <button type="submit" disabled={status === 'sending'} className="cta-btn" style={{ border: 'none' }}>{status === 'sending' ? 'Sending...' : 'Send Message'}</button>
                {status === 'error' && <p style={{ color: '#e74c3c', fontSize: '0.85rem' }}>Something went wrong. Please try again.</p>}
              </form>
            )}
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
