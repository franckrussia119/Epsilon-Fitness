'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Breadcrumbs from '@/components/Breadcrumbs'
import { PLANS } from '@/lib/pricing'

const initialForm = { name: '', email: '', phone: '', plan: '', goal: '', message: '' }

export default function QuotePage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) { setStatus('sent'); setForm(initialForm) } else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <>
      <div style={{ paddingTop: '114px', background: 'var(--secondary)', padding: '6rem 5% 5rem' }}>
        <SectionReveal style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Join Now' }]} /></div>
          <span className="section-tag">Get Started</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>Join Epsilon</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <SectionReveal style={{ maxWidth: '640px', margin: '0 auto' }}>
          {status === 'sent' ? (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'white', padding: '4rem', borderRadius: 8, textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <CheckCircle2 size={48} color="var(--primary)" style={{ margin: '0 auto 1rem', display: 'block' }} />
              <h2 className="display-heading" style={{ fontSize: '1.8rem', color: 'var(--text)', marginBottom: '1rem' }}>Request Received!</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>Our team will contact you within 24 hours to get you started.</p>
            </motion.div>
          ) : (
            <div style={{ background: 'white', padding: '3rem', borderRadius: 8, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input required className="form-input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" className="form-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <input required type="tel" className="form-input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <select className="form-input" value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })}>
                  <option value="">Interested Plan (optional)</option>
                  {PLANS.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                </select>
                <input className="form-input" placeholder="Your Fitness Goal (optional)" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} />
                <textarea className="form-input" rows={4} placeholder="Anything else we should know? (optional)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: 'vertical' }} />
                <button type="submit" disabled={status === 'sending'} className="cta-btn" style={{ border: 'none' }}>{status === 'sending' ? 'Submitting...' : 'Submit Request'}</button>
                {status === 'error' && <p style={{ color: '#e74c3c', fontSize: '0.85rem' }}>Something went wrong. Please try again.</p>}
              </form>
            </div>
          )}
        </SectionReveal>
      </section>
    </>
  )
}
