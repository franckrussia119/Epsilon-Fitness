import Link from 'next/link'
import { Instagram, Twitter, Linkedin } from 'lucide-react'
import type { Trainer } from '@/lib/fitness-data'

export default function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <div className="hover-lift img-zoom" style={{ background: 'var(--secondary)', borderRadius: 4, overflow: 'hidden' }}>
      <Link href={`/trainers/${trainer.id}`} style={{ display: 'block', height: 320, position: 'relative' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={trainer.image} alt={trainer.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Link>
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', color: 'white', marginBottom: '0.3rem' }}>{trainer.name}</h3>
        <p style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>{trainer.specialty}</p>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{trainer.bio}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.7rem' }}>
            {trainer.socials.instagram && <Instagram size={15} color="rgba(255,255,255,0.5)" />}
            {trainer.socials.twitter && <Twitter size={15} color="rgba(255,255,255,0.5)" />}
            {trainer.socials.linkedin && <Linkedin size={15} color="rgba(255,255,255,0.5)" />}
          </div>
          <Link href={`/trainers/${trainer.id}`} style={{ color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>View Profile</Link>
        </div>
      </div>
    </div>
  )
}
