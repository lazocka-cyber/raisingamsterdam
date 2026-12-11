import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getPushState, pushSupported, isiOS, isStandalone } from '../lib/push'
import NotifyButton from './NotifyButton'
import { t } from '../i18n'

// Full-screen "turn on alerts" prompt for babysitters and services who already
// have a listing but whose phone can't ping yet. It is NOT a hard gate: the
// small "Later" link closes it until the next time the app is opened. Parents
// never see it, and neither does anyone whose browser can't do alerts at all
// or who blocked notifications (the browser won't ask them again anyway).
//
// Shown again on every fresh open of the app until alerts are on.

const EXEMPT_PREFIXES = ['/post-listing', '/register', '/auth', '/delete-account', '/membership', '/reference']

export default function AlertsGate() {
  const { user, profile, loading, hasListing } = useAuth()
  const location = useLocation()
  const [needsAlerts, setNeedsAlerts] = useState(false)
  // Plain React state: "Later" lasts until the next full page load, and it
  // also works in in-app browsers where sessionStorage is blocked.
  const [snoozed, setSnoozed] = useState(false)

  const role = profile?.role ?? 'sitter'
  const eligible =
    !loading && Boolean(user) && Boolean(profile) && role !== 'parent' && hasListing === true

  useEffect(() => {
    if (!eligible) return
    let active = true
    async function check() {
      // iPhone in Safari: alerts only work from the home screen icon, so the
      // prompt shows the steps instead of a button.
      if (isiOS() && !isStandalone()) return true
      if (!pushSupported()) return false
      return (await getPushState()) === 'default'
    }
    check()
      .then((needs) => active && setNeedsAlerts(needs))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [eligible])

  const exempt = EXEMPT_PREFIXES.some((p) => location.pathname.startsWith(p))
  if (!eligible || !needsAlerts || snoozed || exempt) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Turn on alerts')}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: '#061428',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        overflowY: 'auto',
      }}
    >
      <div style={{ maxWidth: 440, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 56, lineHeight: 1 }} aria-hidden="true">
          🔔
        </div>
        <h2 className="text-white font-bold" style={{ fontSize: 26, marginTop: 14, lineHeight: 1.25 }}>
          {t('Be the first to know when a family needs you')}
        </h2>
        <p className="text-white/75" style={{ marginTop: 12, fontSize: 16, lineHeight: 1.55 }}>
          {t('Turn on alerts and your phone pings the moment a family posts a request. Families usually go with the babysitter who replies first.')}
        </p>
        <p
          style={{
            marginTop: 14,
            display: 'inline-block',
            background: 'rgba(52,211,153,0.14)',
            border: '1px solid rgba(52,211,153,0.5)',
            color: '#6ee7b7',
            borderRadius: 999,
            padding: '7px 14px',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {t('🔔 Listings with alerts on get a badge and show higher in the list')}
        </p>

        <div style={{ textAlign: 'left' }}>
          <NotifyButton onEnabled={() => setNeedsAlerts(false)} />
        </div>

        <button
          type="button"
          onClick={() => setSnoozed(true)}
          style={{
            marginTop: 22,
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 14,
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: 8,
          }}
        >
          {t('Later')}
        </button>
      </div>
    </div>
  )
}
