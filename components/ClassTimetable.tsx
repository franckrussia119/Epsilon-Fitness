'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Flame, Clock } from 'lucide-react'
const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
type Cls = { day: string; time: string; name: string; coach: string; duration: string; intensity: string }
const minutes = (t: string) => { const m = /(\d{1,2})[:.h](\d{2})\s*(am|pm)?/i.exec(t); if (!m) return 0; let h = +m[1] % 12; if (m[3]?.toLowerCase() === 'pm') h += 12; if (!m[3] && +m[1] >= 12) h = +m[1]; return h * 60 + +m[2] }

export default function ClassTimetable({ items }: { items: Cls[] }) {
  const initial = daysOfWeek[(new Date().getDay() + 6) % 7]
  const [activeDay, setActiveDay] = useState(initial)
  const classes = useMemo(
    () => items.filter((c) => c.day.trim().toLowerCase() === activeDay.toLowerCase()).sort((a, b) => minutes(a.time) - minutes(b.time)),
    [activeDay, items]
  )

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', marginBottom: '2.5rem', paddingBottom: '0.5rem' }}>
        {daysOfWeek.map((day) => (
          <button
            key={day} onClick={() => setActiveDay(day)} aria-pressed={activeDay === day}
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
          {classes.map((c, idx) => (
            <div key={idx} className="hover-lift timetable-row" style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr) auto auto', alignItems: 'center', gap: '1.25rem', background: 'white', border: '1px solid var(--border)', borderRadius: 4, padding: '1.25rem 1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                <Clock size={14} /> {c.time}
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>{c.name}</p>
                <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{[c.coach && `Coach ${c.coach}`, c.duration].filter(Boolean).join(' · ')}</p>
              </div>
              <div style={{ display: 'flex', gap: '2px' }} className="tt-flames" aria-label={`Intensity ${Number(c.intensity) || 0} out of 5`}>
                {Array(5).fill(0).map((_, i) => <Flame key={i} size={13} color={i < (Number(c.intensity) || 0) ? 'var(--primary)' : 'var(--border)'} fill={i < (Number(c.intensity) || 0) ? 'var(--primary)' : 'none'} />)}
              </div>
              <Link href={`/quote?class=${encodeURIComponent(`${c.name} — ${c.day} ${c.time}`)}`} style={{ background: 'var(--secondary)', color: 'white', padding: '0.55rem 1.25rem', fontSize: '0.75rem', fontWeight: 700, fontFamily: 'var(--font-heading)', textTransform: 'uppercase', borderRadius: 4 }}>
                Book
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
