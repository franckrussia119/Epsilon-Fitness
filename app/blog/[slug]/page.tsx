import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, Calendar } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import { BLOG_POSTS, getPostBySlug } from '@/lib/blog'
import { BRAND } from '@/lib/brand'

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  return { title: post ? `${post.title} - ${BRAND.name}` : 'Article Not Found' }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) return notFound()

  return (
    <>
      <div style={{ paddingTop: '114px', position: 'relative', minHeight: 340, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,15,0.75)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            <ArrowLeft size={15} /> Back to Articles
          </Link>
          <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', textTransform: 'uppercase', display: 'inline-block', marginBottom: '1rem' }}>{post.category}</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'white', marginBottom: '1rem' }}>{post.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}><Calendar size={14} /> {post.date}</div>
        </SectionReveal>
      </div>
      <article style={{ padding: '4rem 5% 6rem', background: 'white' }}>
        <SectionReveal style={{ maxWidth: '720px', margin: '0 auto' }}>
          {post.content.map((para, i) => (
            <p key={i} style={{ color: '#334155', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>{para}</p>
          ))}
        </SectionReveal>
      </article>
    </>
  )
}
