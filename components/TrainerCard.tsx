import Link from 'next/link'
import type { Img } from '@/cms/types'
import { BrandIcon } from './Brands'

type Trainer = { slug: string; name: string; specialty: string; bio: string; image: Img; instagram: string }

export default function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <div className="hover-lift img-zoom" style={{ background: 'var(--secondary)', borderRadius: 4, overflow: 'hidden' }}>
      <Link href={`/trainers/${trainer.slug}`} style={{ display: 'block', height: 320, position: 'relative', background: '#1a1a20' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {trainer.image.src && <img src={trainer.image.src} alt={trainer.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: trainer.image.pos || 'center 20%' }} />}
      </Link>
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', color: 'white', marginBottom: '0.3rem' }}>{trainer.name}</h3>
        <p style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>{trainer.specialty}</p>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{trainer.bio}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.7rem' }}>
            {trainer.instagram && <a href={trainer.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${trainer.name} on Instagram`} style={{ color: 'rgba(255,255,255,0.6)' }}><BrandIcon name="instagram" size={15} /></a>}
          </div>
          <Link href={`/trainers/${trainer.slug}`} style={{ color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>View Profile</Link>
        </div>
      </div>
    </div>
  )
}
