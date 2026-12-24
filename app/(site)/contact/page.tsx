import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import PageBanner from '@/components/PageBanner'
import { ContactForm } from '@/components/Forms'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Contact Us' }

export default function Contact() {
  const { contact: c, site } = getContent()
  const rows = ([[Phone, 'Phone', site.phone, site.phone && `tel:${site.phone.replace(/[^\d+]/g, '')}`], [Mail, 'Email', site.email, site.email && `mailto:${site.email}`], [MapPin, 'Address', site.address, ''], [Clock, 'Hours', site.hours, '']] as const).filter(([, , v]) => v)
  return (
    <>
      <PageBanner tag={c.tag} title={c.title} crumbs={[{ label: 'Contact' }]} />
      <section style={{ padding: '5rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <h2 className="display-heading" style={{ fontSize: '1.7rem', color: 'var(--text)', marginBottom: '2rem' }}>Get In Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {rows.map(([Icon, title, val, href], i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon size={19} color="var(--primary)" /></div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '0.3rem' }}>{title}</p>
                    {href ? <a href={href} style={{ color: 'var(--text)', fontWeight: 600, fontSize: '0.95rem', wordBreak: 'break-word' }}>{val}</a> : <p style={{ color: 'var(--text)', fontWeight: 600, fontSize: '0.95rem', whiteSpace: 'pre-line' }}>{val}</p>}
                  </div>
                </div>
              ))}
            </div>
            {site.mapQuery && (
              <iframe title={`Map: ${site.mapQuery}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ width: '100%', height: 280, border: 0, borderRadius: 4 }}
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
            )}
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="display-heading" style={{ fontSize: '1.7rem', color: 'var(--text)', marginBottom: '2rem' }}>{c.formTitle}</h2>
            <ContactForm success={c.success} />
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
