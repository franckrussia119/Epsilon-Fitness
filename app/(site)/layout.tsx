import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getContent } from '@/cms/store'
import { programs, trainers } from '@/lib/site-data'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site } = getContent()
  return (
    <>
      <Navbar site={site} programs={programs().map((p) => ({ slug: p.slug, name: p.name }))} hasTrainers={trainers().length > 0} />
      <main>{children}</main>
      <Footer />
      {site.whatsapp && (
        <a href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 900, width: 56, height: 56, borderRadius: '50%', background: '#1fb855', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', fontWeight: 700, fontSize: 13 }}>
          WA
        </a>
      )}
    </>
  )
}
