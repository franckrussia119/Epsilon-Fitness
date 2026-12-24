'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { sendForm } from '@/cms/client'

function Done({ text, card }: { text: string; card?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} role="status"
      style={card ? { background: 'white', padding: '3.5rem 2rem', borderRadius: 8, textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' } : { background: '#f6fff0', border: '1px solid var(--primary)', padding: '2.5rem', borderRadius: 4, textAlign: 'center' }}>
      <CheckCircle2 size={36} color="var(--primary)" style={{ margin: '0 auto 0.75rem', display: 'block' }} />
      <p style={{ color: 'var(--text)', lineHeight: 1.7, fontWeight: 600 }}>{text}</p>
    </motion.div>
  )
}

function useForm<T extends Record<string, string>>(initial: T, kind: string) {
  const [form, setForm] = useState(initial)
  const [hp, setHp] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const set = (k: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending'); setError('')
    const r = await sendForm(kind, form, hp)
    if (r.ok) { setStatus('sent'); setForm(initial) } else { setStatus('error'); setError(r.message || 'Something went wrong. Please try again.') }
  }
  const trap = <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden><label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
  return { form, set, status, error, submit, trap }
}

const two: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }
const sr: React.CSSProperties = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }

export function ContactForm({ success }: { success: string }) {
  const f = useForm({ name: '', email: '', phone: '', subject: '', message: '' }, 'contact')
  if (f.status === 'sent') return <Done text={success} />
  return (
    <form onSubmit={f.submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {f.trap}
      <div style={two}>
        <label><span style={sr}>Full name</span><input required className="form-input" placeholder="Full Name" autoComplete="name" value={f.form.name} onChange={f.set('name')} /></label>
        <label><span style={sr}>Email</span><input required type="email" className="form-input" placeholder="Email" autoComplete="email" value={f.form.email} onChange={f.set('email')} /></label>
      </div>
      <label><span style={sr}>Phone</span><input type="tel" className="form-input" placeholder="Phone" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></label>
      <label><span style={sr}>Subject</span><input className="form-input" placeholder="Subject" value={f.form.subject} onChange={f.set('subject')} /></label>
      <label><span style={sr}>Message</span><textarea required className="form-input" rows={5} placeholder="Message" value={f.form.message} onChange={f.set('message')} style={{ resize: 'vertical' }} /></label>
      <button type="submit" disabled={f.status === 'sending'} className="cta-btn" style={{ border: 'none' }}>{f.status === 'sending' ? 'Sending...' : 'Send Message'}</button>
      {f.status === 'error' && <p role="alert" style={{ color: '#c0392b', fontSize: '0.88rem' }}>{f.error}</p>}
    </form>
  )
}

export function JoinForm({ plans, success, preset }: { plans: string[]; success: string; preset: { plan?: string; goal?: string } }) {
  const f = useForm({ name: '', email: '', phone: '', plan: preset.plan && plans.includes(preset.plan) ? preset.plan : '', goal: preset.goal || '', message: '' }, 'join')
  if (f.status === 'sent') return <Done text={success} card />
  return (
    <div style={{ background: 'white', padding: 'clamp(1.5rem, 4vw, 3rem)', borderRadius: 8, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
      <form onSubmit={f.submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {f.trap}
        <div style={two}>
          <label><span style={sr}>Full name</span><input required className="form-input" placeholder="Full Name" autoComplete="name" value={f.form.name} onChange={f.set('name')} /></label>
          <label><span style={sr}>Email</span><input required type="email" className="form-input" placeholder="Email" autoComplete="email" value={f.form.email} onChange={f.set('email')} /></label>
        </div>
        <label><span style={sr}>Phone</span><input required type="tel" className="form-input" placeholder="Phone" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></label>
        {plans.length > 0 && (
          <label><span style={sr}>Plan</span>
            <select className="form-input" value={f.form.plan} onChange={f.set('plan')}>
              <option value="">Interested plan (optional)</option>
              {plans.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
        )}
        <label><span style={sr}>Fitness goal</span><input className="form-input" placeholder="Your fitness goal, program or class (optional)" value={f.form.goal} onChange={f.set('goal')} /></label>
        <label><span style={sr}>Message</span><textarea className="form-input" rows={4} placeholder="Anything else we should know? (optional)" value={f.form.message} onChange={f.set('message')} style={{ resize: 'vertical' }} /></label>
        <button type="submit" disabled={f.status === 'sending'} className="cta-btn" style={{ border: 'none' }}>{f.status === 'sending' ? 'Submitting...' : 'Submit Request'}</button>
        {f.status === 'error' && <p role="alert" style={{ color: '#c0392b', fontSize: '0.88rem' }}>{f.error}</p>}
      </form>
    </div>
  )
}
