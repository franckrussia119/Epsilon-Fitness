import Link from 'next/link'
import { Dumbbell, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { BrandIcon, BRAND_LABELS } from './Brands'
import { getContent } from '@/cms/store'
import { programs, trainers } from '@/lib/site-data'

export default function Footer() {
  const { site: BRAND } = getContent()
  const PROGRAMS = programs()
  const social = (['instagram', 'facebook', 'tiktok', 'youtube', 'x'] as const).filter((k) => BRAND.social[k])
  const contact = ([[Phone, BRAND.phone, BRAND.phone && `tel:${BRAND.phone.replace(/[^\d+]/g, '')}`], [Mail, BRAND.email, BRAND.email && `mailto:${BRAND.email}`], [MapPin, BRAND.address, ''], [Clock, BRAND.hours, '']] as const).filter(([, v]) => v)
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
            {social.length > 0 && (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {social.map((k) => <a key={k} href={BRAND.social[k]} target="_blank" rel="noopener noreferrer" aria-label={BRAND_LABELS[k]} style={{ color: 'rgba(255,255,255,0.55)' }}><BrandIcon name={k} size={17} /></a>)}
              </div>
            )}
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Company</h4>
            {[['/about', 'About'], ...(trainers().length ? [['/trainers', 'Trainers']] : []), ['/programs', 'Programs'], ['/gallery', 'Gallery'], ['/bmi-calculator', 'BMI Calculator'], ['/contact', 'Contact']].map(([h, l]) => (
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
              {contact.map(([Icon, val, href], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                  <Icon size={14} color="var(--primary)" style={{ marginTop: 3, flexShrink: 0 }} />
                  {href ? <a href={href} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', wordBreak: 'break-word' }}>{val}</a> : <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', whiteSpace: 'pre-line' }}>{val}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1320px', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>&copy; {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
