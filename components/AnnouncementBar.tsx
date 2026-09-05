import { Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react'
import { BRAND } from '@/lib/brand'

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" style={{ padding: '0.5rem 5%', fontSize: '0.75rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}>{BRAND.announcement}</p>
        <div className="announcement-contact" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.6)' }}><Phone size={12} />{BRAND.phone}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.6)' }}><Mail size={12} />{BRAND.email}</span>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[Instagram, Facebook, Youtube].map((Icon, i) => <a key={i} href="#" aria-label="Social link" style={{ color: 'rgba(255,255,255,0.5)' }}><Icon size={13} /></a>)}
          </div>
        </div>
      </div>
    </div>
  )
}
