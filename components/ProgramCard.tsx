import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Img } from '@/cms/types'

type Program = { slug: string; name: string; tagline: string; image: Img }

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <Link href={`/programs/${program.slug}`} className="hover-lift img-zoom" style={{ display: 'block', position: 'relative', borderRadius: 4, overflow: 'hidden', height: 380, background: '#1a1a20' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {program.image.src && <img src={program.image.src} alt={program.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: program.image.pos || 'center' }} />}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,11,15,0.95) 0%, rgba(11,11,15,0.4) 60%, transparent 100%)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.75rem' }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{program.tagline}</p>
        <h3 className="display-heading" style={{ fontSize: '1.6rem', color: 'white', marginBottom: '0.75rem' }}>{program.name}</h3>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'white', fontSize: '0.8rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Explore <ArrowRight size={14} /></span>
      </div>
    </Link>
  )
}
