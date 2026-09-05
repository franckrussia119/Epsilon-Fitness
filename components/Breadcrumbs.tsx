import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', flexWrap: 'wrap' }}>
      <Link href="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
      {items.map((item, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ChevronRight size={13} />
          {item.href ? <Link href={item.href} style={{ color: 'rgba(255,255,255,0.5)' }}>{item.label}</Link> : <span style={{ color: 'white' }}>{item.label}</span>}
        </span>
      ))}
    </div>
  )
}
