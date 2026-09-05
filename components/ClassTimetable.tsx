'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Flame, Clock } from 'lucide-react'
import { initialClassSchedules, daysOfWeek } from '@/lib/fitness-data'

export default function ClassTimetable() {
  const [activeDay, setActiveDay] = useState(daysOfWeek[0])
  const classes = useMemo(
    () => initialClassSchedules.filter((c) => c.day === activeDay).sort((a, b) => a.time.localeCompare(b.time)),
    [activeDay]
  )

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', marginBottom: '2.5rem', paddingBottom: '0.5rem' }}>
        {daysOfWeek.map((day) => (
          <button
            key={day} onClick={() => setActiveDay(day)}
            style={{
              background: activeDay === day ? 'var(--primary)' : 'white', color: activeDay === day ? 'white' : 'var(--text)',
              border: '1px solid ' + (activeDay === day ? 'var(--primary)' : 'var(--border)'), padding: '0.65rem 1.5rem',
              fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', whiteSpace: 'nowrap', textTransform: 'uppercase',
            }}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      {classes.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem 0' }}>No classes scheduled on {activeDay}.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {classes.map((c) => (
            <div key={c.id} className="hover-lift" style={{ display: 'grid', gridTemplateColumns: '90px 1fr auto auto', alignItems: 'center', gap: '1.25rem', background: 'white', border: '1px solid var(--border)', borderRadius: 4, padding: '1.25rem 1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                <Clock size={14} /> {c.time}
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>{c.className}</p>
                <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Coach {c.trainer.split(' ')[0]} &middot; {c.duration}</p>
              </div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {Array(5).fill(0).map((_, i) => <Flame key={i} size={13} color={i < c.intensity ? 'var(--primary)' : 'var(--border)'} fill={i < c.intensity ? 'var(--primary)' : 'none'} />)}
              </div>
              <Link href="/quote" style={{ background: c.spotsLeft === 0 ? 'var(--border)' : 'var(--secondary)', color: c.spotsLeft === 0 ? 'var(--muted)' : 'white', padding: '0.55rem 1.25rem', fontSize: '0.75rem', fontWeight: 700, fontFamily: 'var(--font-heading)', textTransform: 'uppercase', borderRadius: 4, pointerEvents: c.spotsLeft === 0 ? 'none' : 'auto' }}>
                {c.spotsLeft === 0 ? 'Full' : 'Book'}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
