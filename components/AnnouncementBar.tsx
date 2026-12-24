import { Phone, Mail } from 'lucide-react'
import { BrandIcon, BRAND_LABELS } from './Brands'

export type SiteInfo = { announcement: string; phone: string; email: string; social: Record<string, string> }

export default function AnnouncementBar({ site }: { site: SiteInfo }) {
  const social = (['instagram', 'facebook', 'tiktok', 'youtube', 'x'] as const).filter((k) => site.social[k])
  return (
    <div className="announcement-bar" style={{ padding: '0.5rem 5%', fontSize: '0.75rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{site.announcement}</p>
        <div className="announcement-contact" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {site.phone && <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.6)' }}><Phone size={12} />{site.phone}</a>}
          {site.email && <a href={`mailto:${site.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.6)' }}><Mail size={12} />{site.email}</a>}
          {social.length > 0 && (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {social.map((k) => <a key={k} href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={BRAND_LABELS[k]} style={{ color: 'rgba(255,255,255,0.55)' }}><BrandIcon name={k} size={13} /></a>)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
