import type { Metadata } from 'next'
import ClassTimetable from '@/components/ClassTimetable'
import CTASection from '@/components/CTASection'
import PageBanner from '@/components/PageBanner'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Class Timetable' }

export default function Classes() {
  const { classes: c } = getContent()
  return (
    <>
      <PageBanner tag="Weekly Schedule" title="Class Timetable" image={c.headerImage} crumbs={[{ label: 'Classes' }]} />
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {c.intro && <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem', maxWidth: '65ch' }}>{c.intro}</p>}
          <ClassTimetable items={c.items} />
        </div>
      </section>
      <CTASection />
    </>
  )
}
