import Link from 'next/link'
import { User, Users, Dumbbell, CreditCard, ArrowRight } from 'lucide-react'
import SectionReveal from './SectionReveal'

const ICONS = [User, Users, Dumbbell, CreditCard]

export default function QuickActions({ items }: { items: { title: string; desc: string; link: string }[] }) {
  if (!items.length) return <div style={{ height: 0 }} />
  const ACTIONS = items.map((a, i) => ({ icon: ICONS[i % ICONS.length], title: a.title, desc: a.desc, href: a.link.startsWith('/') || a.link.startsWith('http') ? a.link : '/' }))
  return (
    <section style={{ position: 'relative', zIndex: 2, padding: '0 5%', marginTop: '-70px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1px', background: 'var(--border)', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }}>
        {ACTIONS.map((a, i) => (
          <SectionReveal key={i} delay={i * 0.06}>
            <Link href={a.href} className="hover-lift" style={{ display: 'block', background: 'white', padding: '2rem 1.75rem', height: '100%' }}>
              <a.icon size={28} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{a.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{a.desc}</p>
              <ArrowRight size={16} color="var(--primary)" />
            </Link>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
