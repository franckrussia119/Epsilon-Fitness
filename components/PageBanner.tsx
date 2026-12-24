import SectionReveal from './SectionReveal'
import Breadcrumbs from './Breadcrumbs'
import type { Img } from '@/cms/types'

// Dark band at the top of inner pages, with an optional background photo.
export default function PageBanner({ tag, title, image, crumbs }: { tag?: string; title: string; image?: Img; crumbs: { label: string; href?: string }[] }) {
  return (
    <div style={{ paddingTop: '114px', position: 'relative', minHeight: image?.src ? 340 : 0, display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: 'var(--secondary)' }}>
      {image?.src && <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${image.src})`, backgroundSize: 'cover', backgroundPosition: image.pos || 'center' }} />}
      {image?.src && <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.82)' }} />}
      <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={crumbs} /></div>
        {tag && <span className="section-tag">{tag}</span>}
        <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>{title}</h1>
      </SectionReveal>
    </div>
  )
}
