import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { postcodeArea, waNumber } from '../lib/listingUtils'
import NotifyButton from '../components/NotifyButton'
import LinkifiedText from '../components/LinkifiedText'
import { LANG, t, tr } from '../i18n'

const RED = '#ef4444'
const NEEDS_LISTING_MSG = t('Only babysitters and services with a listing can contact families.')

// Columns the board reads — deliberately WITHOUT `phone`. The parent's WhatsApp
// number is fetched on demand via the get_sos_contact RPC, which returns it only
// to a signed-in user with a listing (babysitter or service) or to the author.
// See supabase/sos_lock_2026_10_04.sql.
const SOS_COLUMNS =
  'id, user_id, area, postcode, child_age, needed_date, needed_time, note, status, expires_at, created_at'

const hintStyle = { color: 'rgba(255,255,255,0.5)', fontSize: 12.5, marginTop: 8, textAlign: 'center' }

function formatDate(value) {
  if (!value) return ''
  try {
    return new Date(value).toLocaleDateString(LANG === 'nl' ? 'nl-NL' : 'en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  } catch {
    return ''
  }
}

function isToday(value) {
  if (!value) return false
  // local date, not UTC (see isoDay in PostSos.jsx)
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return value === `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function SosCard({ sos, isOwner, onClose, onDelete, busy, user, hasListing }) {
  const [phone, setPhone] = useState('')
  const [revealing, setRevealing] = useState(false)
  const [contactError, setContactError] = useState('')

  async function reveal() {
    setRevealing(true)
    setContactError('')
    const { data, error } = await supabase.rpc('get_sos_contact', { p_sos_id: sos.id })
    setRevealing(false)
    if (error) {
      setContactError(
        error.message?.includes('NEEDS_LISTING')
          ? NEEDS_LISTING_MSG
          : t('Could not load the contact. Please try again.'),
      )
      return
    }
    if (!data) {
      setContactError(t('This SOS is no longer open.'))
      return
    }
    setPhone(data)
  }

  const when = [isToday(sos.needed_date) ? t('Today') : formatDate(sos.needed_date), sos.needed_time]
    .filter(Boolean)
    .join(' · ')
  const where = [sos.area, postcodeArea(sos.postcode)].filter(Boolean).join(' · ')

  return (
    <div className="sos-card">
      <div className="flex items-start justify-between gap-3">
        <span className="sos-badge">{t('🚨 SOS · needs a sitter')}</span>
        {isToday(sos.needed_date) && <span className="sos-today">{t('TODAY')}</span>}
      </div>

      <p className="text-white font-bold text-lg mt-3">{when || t('As soon as possible')}</p>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70 mt-2">
        {where && <span>📍 {where}</span>}
        {sos.child_age && <span>👶 {t(sos.child_age)}</span>}
      </div>

      {sos.note && <LinkifiedText text={sos.note} className="text-white/75 text-sm mt-3 whitespace-pre-line" />}

      <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        {isOwner ? (
          <div className="flex items-center gap-3">
            <span className="text-white/50 text-sm">{t('This is your request.')}</span>
            <button
              type="button"
              disabled={busy}
              onClick={() => onClose(sos.id)}
              className="sos-secondary-btn"
            >
              {t('Mark filled')}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onDelete(sos.id)}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: 13, cursor: 'pointer' }}
            >
              {t('Delete')}
            </button>
          </div>
        ) : !user ? (
          <>
            <Link to="/register?for=signin" className="sos-help-btn">
              {t('💬 I can help · sign in')}
            </Link>
            <p style={hintStyle}>{t('Only signed-in babysitters and services see the family’s WhatsApp.')}</p>
          </>
        ) : hasListing === false ? (
          <>
            <Link to="/post-listing" className="sos-help-btn">
              {t('💬 I can help · post your free listing first')}
            </Link>
            <p style={hintStyle}>{NEEDS_LISTING_MSG}</p>
          </>
        ) : phone ? (
          // A real link tapped by the sitter — never a popup after an await,
          // which Safari would block.
          <a
            href={`https://wa.me/${waNumber(phone)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sos-help-btn"
          >
            {t('💬 Open WhatsApp')}
          </a>
        ) : (
          <>
            <button type="button" disabled={revealing} onClick={reveal} className="sos-help-btn" style={{ border: 'none', cursor: 'pointer' }}>
              {revealing ? t('Loading…') : t('💬 Help out — message on WhatsApp')}
            </button>
            {contactError && (
              <p style={{ ...hintStyle, color: '#fca5a5' }}>
                {contactError}{' '}
                {contactError === NEEDS_LISTING_MSG && (
                  <Link to="/post-listing" style={{ color: '#fca5a5', textDecoration: 'underline' }}>
                    {t('Post your free listing')}
                  </Link>
                )}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default function SosBoard() {
  const { user, isMember, hasListing } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Posting an SOS is a member perk; responding to one stays free for sitters.
  const postTarget = !user ? '/register?for=signin' : !isMember ? '/membership' : '/sos/new'
  const postLabel = !user ? t('Sign in to post SOS') : !isMember ? t('🔒 Unlock to post SOS') : t('+ Post SOS')

  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [toast, setToast] = useState(location.state?.toast || '')

  useEffect(() => {
    if (!location.state?.toast) return
    window.history.replaceState({}, '')
    const timer = setTimeout(() => setToast(''), 5000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function load() {
    setLoading(true)
    const nowIso = new Date().toISOString()
    const { data, error: dbError } = await supabase
      .from('sos_requests')
      .select(SOS_COLUMNS)
      .eq('status', 'open')
      .gt('expires_at', nowIso)
      .order('created_at', { ascending: false })
    if (dbError) {
      setError(dbError.message)
      setRequests([])
    } else {
      setError('')
      setRequests(data ?? [])
    }
    setLoading(false)
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [])

  async function handleClose(id) {
    setBusyId(id)
    const { error: dbError } = await supabase
      .from('sos_requests')
      .update({ status: 'closed' })
      .eq('id', id)
    setBusyId(null)
    if (!dbError) setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  async function handleDelete(id) {
    setBusyId(id)
    const { error: dbError } = await supabase.from('sos_requests').delete().eq('id', id)
    setBusyId(null)
    if (!dbError) setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">{t('🚨 SOS babysitters')}</h1>
          <p className="mt-2 text-white/60">
            {t('Families who need a sitter at short notice. Can you help?')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate(postTarget)}
          style={{
            background: `linear-gradient(90deg, ${RED}, #f97316)`,
            color: 'white',
            border: 'none',
            borderRadius: 10,
            padding: '11px 20px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {postLabel}
        </button>
      </div>

      {/* How it works — quick explainer for newcomers */}
      <div
        style={{
          marginTop: 16,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 14,
          padding: '14px 16px',
          color: 'rgba(255,255,255,0.6)',
          fontSize: 13.5,
          lineHeight: 1.55,
        }}
      >
        {tr(
          '<0>How SOS works:</0> stuck without a sitter? Members post a quick request. It shows up here in red, and babysitters who turned on alerts get a ping right away. Only signed-in babysitters and services with a listing see your WhatsApp number. Helping out is free; turn on alerts below so you never miss an SOS.',
          (c) => <strong className="text-white/80">{c}</strong>,
        )}
      </div>

      <NotifyButton />

      {toast && (
        <div
          style={{
            background: 'rgba(239,68,68,0.15)',
            border: `1px solid ${RED}66`,
            color: '#fca5a5',
            borderRadius: 10,
            padding: '12px 16px',
            marginTop: 16,
            fontWeight: 600,
          }}
        >
          {toast}
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <p className="text-white/50">{t('Loading SOS requests…')}</p>
        ) : error ? (
          <p style={{ color: '#fca5a5' }}>{t('Could not load requests:')} {error}</p>
        ) : requests.length === 0 ? (
          <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-10 text-center">
            <p className="text-white/70 text-lg">{t('No SOS requests right now. 🎉')}</p>
            <p className="text-white/50 mt-2">{t("When a family needs urgent help, it'll show up here.")}</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {requests.map((sos) => (
              <SosCard
                key={sos.id}
                sos={sos}
                isOwner={Boolean(user) && user.id === sos.user_id}
                onClose={handleClose}
                onDelete={handleDelete}
                busy={busyId === sos.id}
                user={user}
                hasListing={hasListing}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
