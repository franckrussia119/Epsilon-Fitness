import { Users, Dumbbell, Target, Heart, Sliders, TrendingUp } from 'lucide-react'
import SectionReveal from './SectionReveal'

const ICONS = [Users, Dumbbell, Target, Heart, Sliders, TrendingUp]

export default function WhyChooseUs({ tag, title, items }: { tag: string; title: string; items: { title: string; desc: string }[] }) {
  if (!items.length) return null
  const REASONS = items.map((r, i) => ({ ...r, icon: ICONS[i % ICONS.length] }))
  return (
    <section style={{ padding: '7rem 5%', background: 'var(--secondary)' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">{tag}</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white' }}>{title}</h2>
        </SectionReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {REASONS.map((r, i) => (
            <SectionReveal key={i} delay={i * 0.06} className="hover-lift" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(225,18,58,0.15)', padding: '2rem', borderRadius: 4 }}>
              <div style={{ width: 52, height: 52, background: 'rgba(225,18,58,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <r.icon size={24} color="var(--primary)" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: '0.75rem', textTransform: 'uppercase' }}>{r.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.7 }}>{r.desc}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
