import Link from 'next/link'
import { Dumbbell, Phone, Mail, MapPin, Instagram, Facebook, Youtube, Twitter } from 'lucide-react'
import { BRAND } from '@/lib/brand'
import { PROGRAMS } from '@/lib/programs'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--secondary)' }}>
      <div style={{ padding: '5rem 5% 2rem' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 40, height: 40, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Dumbbell size={18} color="white" strokeWidth={2.5} />
              </div>
              <p className="display-heading" style={{ fontSize: '1.3rem', color: 'white' }}>{BRAND.shortName}</p>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{BRAND.description}</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => <a key={i} href="#" aria-label="Social link" style={{ color: 'rgba(255,255,255,0.45)' }}><Icon size={16} /></a>)}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Company</h4>
            {[['/about', 'About'], ['/trainers', 'Trainers'], ['/programs', 'Programs'], ['/contact', 'Contact']].map(([h, l]) => (
              <Link key={h} href={h} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2 }}>{l}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Programs</h4>
            {PROGRAMS.slice(0, 5).map((p) => (
              <Link key={p.slug} href={`/programs/${p.slug}`} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2 }}>{p.name}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[[Phone, BRAND.phone], [Mail, BRAND.email], [MapPin, BRAND.address]].map(([Icon, val]: any, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                  <Icon size={14} color="var(--primary)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1320px', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>&copy; 2025 – 2026 {BRAND.name}. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
