import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { t } from '../i18n'

// /for-parents: a row of REAL babysitters right under the main button
// (1. 12. 2026). Parents from the ads left because the page never showed a
// single babysitter — this answers "is anyone here?" at first glance.
// Public listing columns only (the same rows /listings shows); no counts,
// no phone numbers. Newest listings with a photo first.

const CYAN = '#60d0ff'
const SHOW = 6

function Card({ l }) {
  return (
    <Link
      to={`/listings/${l.id}`}
      style={{
        flex: '0 0 148px',
        width: 148,
        minWidth: 0,
        overflow: 'hidden',
        scrollSnapAlign: 'start',
        border: 'var(--ra-card-border)',
        borderRadius: 16,
        padding: '14px 12px',
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        textAlign: 'center',
      }}
    >
      <img
        src={l.photo_url}
        alt=""
        loading="lazy"
        width={64}
        height={64}
        style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(96,208,255,0.5)' }}
      />
      <span
        className="text-white"
        style={{
          fontSize: 14,
          fontWeight: 700,
          lineHeight: 1.3,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: 36,
        }}
      >
        {l.title}
      </span>
      {l.location && (
        <span className="text-white/55" style={{ fontSize: 12, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>
          📍 {l.location}
        </span>
      )}
      {l.experience_years > 0 && (
        <span style={{ fontSize: 12, color: '#a7f3d0', fontWeight: 600 }}>
          {t('{n}+ years experience', { n: l.experience_years })}
        </span>
      )}
    </Link>
  )
}

export default function RealBabysitters() {
  const [rows, setRows] = useState(null)

  useEffect(() => {
    let cancelled = false
    supabase
      .from('listings')
      .select('id, title, location, photo_url, experience_years, created_at')
      .eq('category', 'babysitter')
      .not('photo_url', 'is', null)
      .order('created_at', { ascending: false })
      .limit(SHOW)
      .then(({ data }) => {
        if (!cancelled) setRows(data ?? [])
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Nothing to show (still loading, or the query failed) → keep the page calm.
  if (!rows || rows.length === 0) return null

  return (
    <div style={{ width: '100%', marginTop: 4 }}>
      <p className="text-white" style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>
        {t('Babysitters on RaisingAmsterdam')}
      </p>
      <div
        style={{
          display: 'flex',
          gap: 10,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: 6,
          marginRight: -24, // let the row run to the screen edge on phones
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}
      >
        {rows.map((l) => (
          <Card key={l.id} l={l} />
        ))}
      </div>
      <Link to="/listings?cat=babysitter" style={{ color: CYAN, fontWeight: 600, fontSize: 15, display: 'inline-block', marginTop: 8 }}>
        {t('See all babysitters →')}
      </Link>
    </div>
  )
}
