'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Dumbbell, ChevronDown } from 'lucide-react'
import AnnouncementBar, { type SiteInfo } from './AnnouncementBar'

export default function Navbar({ site, programs: PROGRAMS, hasTrainers }: { site: SiteInfo & { shortName: string; ctaLabel: string }; programs: { slug: string; name: string }[]; hasTrainers: boolean }) {
  const LINKS = [
    ['/', 'Home'], ['/about', 'About'], ...(hasTrainers ? [['/trainers', 'Trainers']] : []),
    ['/classes', 'Classes'], ['/pricing', 'Pricing'], ['/blog', 'Blog'], ['/contact', 'Contact'],
  ]
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [programsOpen, setProgramsOpen] = useState(false)
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    fn()
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <div className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <AnnouncementBar site={site} />
        <nav className="navbar">
          <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 42, height: 42, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Dumbbell size={22} color="white" strokeWidth={2.5} />
              </div>
              <p className="display-heading" style={{ fontSize: '1.5rem', color: 'white' }}>{site.shortName}</p>
            </Link>

            <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.1rem' }}>
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>

              <div style={{ position: 'relative' }} onMouseEnter={() => setProgramsOpen(true)} onMouseLeave={() => setProgramsOpen(false)}>
                <button className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  Programs <ChevronDown size={13} />
                </button>
                <AnimatePresence>
                  {programsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      style={{ position: 'absolute', top: '100%', left: 0, background: 'var(--secondary)', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', borderTop: '3px solid var(--primary)', minWidth: 260, padding: '0.75rem' }}
                    >
                      {PROGRAMS.map((p) => (
                        <Link key={p.slug} href={`/programs/${p.slug}`} style={{ display: 'block', padding: '0.65rem 0.75rem', borderRadius: 4, color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem' }} className="program-dropdown-link">
                          {p.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {LINKS.slice(2).map(([href, label]) => (
                <Link key={href} href={href} className="nav-link">{label}</Link>
              ))}

              <Link href="/quote" className="cta-btn" style={{ marginLeft: '1rem' }}>{site.ctaLabel}</Link>
            </div>

            <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position: 'fixed', top: '114px', left: 0, right: 0, background: 'var(--secondary)', zIndex: 999, overflow: 'hidden', maxHeight: '80vh', overflowY: 'auto' }}
          >
            <div style={{ padding: '1rem 5%' }}>
              <Link href="/" style={{ display: 'block', padding: '0.8rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', textTransform: 'uppercase' }}>Home</Link>
              <Link href="/about" style={{ display: 'block', padding: '0.8rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', textTransform: 'uppercase' }}>About</Link>

              <button onClick={() => setMobileProgramsOpen(!mobileProgramsOpen)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.8rem 0', background: 'none', border: 'none', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', textTransform: 'uppercase', cursor: 'pointer' }}>
                Programs <ChevronDown size={16} style={{ transform: mobileProgramsOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
              <AnimatePresence>
                {mobileProgramsOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', paddingLeft: '1rem' }}>
                    {PROGRAMS.map((p) => (
                      <Link key={p.slug} href={`/programs/${p.slug}`} style={{ display: 'block', padding: '0.6rem 0', color: 'rgba(255,255,255,0.7)' }}>{p.name}</Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {LINKS.slice(2).map(([h, l]) => (
                <Link key={h} href={h} style={{ display: 'block', padding: '0.8rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', textTransform: 'uppercase' }}>{l}</Link>
              ))}
              <Link href="/quote" style={{ display: 'block', padding: '0.8rem 0', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase' }}>{site.ctaLabel}</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
