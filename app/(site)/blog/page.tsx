import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Calendar } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Breadcrumbs from '@/components/Breadcrumbs'
import { getContent } from '@/cms/store'
import { posts } from '@/lib/site-data'

export const metadata: Metadata = { title: 'Fitness & Wellness' }

export default function Blog() {
  const { blog } = getContent()
  const BLOG_POSTS = posts()
  return (
    <>
      <div style={{ paddingTop: '114px', background: 'var(--secondary)', padding: '6rem 5% 3rem' }}>
        <SectionReveal style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'Blog' }]} /></div>
          <span className="section-tag">{blog.tag}</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'white' }}>{blog.title}</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
          {BLOG_POSTS.map((post, i) => (
            <SectionReveal key={post.slug} delay={i * 0.08} className="hover-lift img-zoom" style={{ background: 'white', borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <Link href={`/blog/${post.slug}`}>
                <div style={{ height: 200, position: 'relative', background: 'var(--surface)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {post.image.src && <img src={post.image.src} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: post.image.pos || 'center' }} />}
                  <span style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>{post.category}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.6rem' }}>
                    <Calendar size={12} /> {post.date}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.6rem', lineHeight: 1.35 }}>{post.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{post.excerpt}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem' }}>Read More <ArrowRight size={14} /></span>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  )
}
