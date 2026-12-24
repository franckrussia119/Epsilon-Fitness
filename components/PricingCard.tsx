import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
type Plan = { name: string; price: string; period: string; highlighted: string; features: string[] }

export default function PricingCard({ plan: p }: { plan: Plan }) {
  const plan = { ...p, highlighted: !!p.highlighted.trim() }
  return (
    <div
      className="hover-lift"
      style={{
        background: plan.highlighted ? 'var(--secondary)' : 'white',
        border: plan.highlighted ? '2px solid var(--primary)' : '1px solid var(--border)',
        borderRadius: 8, padding: '2.5rem', position: 'relative', transform: plan.highlighted ? 'scale(1.03)' : 'none',
      }}
    >
      {plan.highlighted && (
        <span style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.3rem 1rem', borderRadius: 999, fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>
          Most Popular
        </span>
      )}
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: plan.highlighted ? 'white' : 'var(--text)', textTransform: 'uppercase', marginBottom: '1rem' }}>{plan.name}</h3>
      <div style={{ marginBottom: '2rem' }}>
        <span className="display-heading" style={{ fontSize: '2.2rem', color: plan.highlighted ? 'white' : 'var(--text)' }}>{plan.price || 'Ask us'}</span>
        {plan.price && plan.period && <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.5)' : 'var(--muted)', fontSize: '0.85rem' }}> / {plan.period}</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
        {plan.features.map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
            <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ color: plan.highlighted ? 'rgba(255,255,255,0.8)' : 'var(--text)', fontSize: '0.88rem' }}>{f}</p>
          </div>
        ))}
      </div>
      <Link href={`/quote?plan=${encodeURIComponent(plan.name)}`} className={plan.highlighted ? 'cta-btn-accent' : 'cta-btn'} style={{ width: '100%', textAlign: 'center', display: 'block' }}>
        Choose Plan
      </Link>
    </div>
  )
}
