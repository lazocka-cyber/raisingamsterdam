import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getPushState, pushSupported, isiOS, isStandalone } from '../lib/push'
import NotifyButton from './NotifyButton'
import { t, tr } from '../i18n'
import { supabase } from '../lib/supabase'

// Full-screen "turn on alerts" gate for babysitters and services who already
// have a listing but whose phone can't ping yet. On Android and desktop it is a
// HARD gate: there is no "Later", the app stays behind it until alerts are on.
// iPhone in the browser keeps a "continue this time" link, because there it
// takes five steps; the gate returns on every fresh open of the app.
//
// Nobody gets locked out for a technical reason though:
//  - browser can't do alerts at all, or notifications are blocked → no gate
//  - turning alerts on was tried and failed → "Continue without alerts" appears
//  - "Sign out" is always there
// Parents never see it. Deleting the account, membership and editing the
// listing stay reachable (EXEMPT_PREFIXES).

const EXEMPT_PREFIXES = ['/post-listing', '/register', '/auth', '/delete-account', '/membership', '/reference']

const LINK = {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    textDecoration: 'underline',
    cursor: 'pointer',
    padding: 8,
  }

// Counter: one row per thing that happens on the gate, so we can see how many
// people saw it and what they did. Never blocks or breaks the gate.
function gateDevice() {
  if (isiOS()) return isStandalone() ? 'ios-app' : 'ios-browser'
  return /android/i.test(navigator.userAgent) ? 'android' : 'desktop'
}
function track(event) {
  try {
    supabase
      .from('alert_gate_events')
      .insert({ event, device: gateDevice() })
      .then(
        () => {},
        () => {},
      )
  } catch {
    // counting must never get in the way
  }
}

// "The app was opened from the home screen icon", counted once per open, also
// before signing in (the icon has its own login, and that is where people may
// drop off). Signed out, the row is saved without a user.
let countedAppOpen = false
function trackAppOpen() {
  if (countedAppOpen || !isStandalone()) return
  countedAppOpen = true
  track('app_opened')
}

const STEP_CARD = {
  display: 'flex',
  alignItems: 'center',
  gap: 14,
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: 14,
  padding: '12px 14px',
  marginTop: 10,
  textAlign: 'left',
}
const STEP_NUM = {
  flex: '0 0 auto',
  width: 26,
  height: 26,
  borderRadius: 999,
  background: '#5b3fd6',
  color: 'white',
  fontWeight: 700,
  fontSize: 14,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
const PICTURE = {
  flex: '0 0 auto',
  width: 40,
  display: 'flex',
  justifyContent: 'center',
}

// The iOS share glyph: a box with an arrow pointing up.
function ShareGlyph({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 9H6.5A1.5 1.5 0 0 0 5 10.5v9A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 17.5 9H16" />
      <path d="M12 3v11" />
      <path d="M8.5 6.5 12 3l3.5 3.5" />
    </svg>
  )
}

// iPhone in Safari: the steps as pictures (what the button looks like), plus a
// bouncing arrow down to the Safari bar, where Share is.
function IphoneSteps() {
  return (
    <div style={{ marginTop: 18 }}>
      <style>{`
        @keyframes ag-bounce { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(10px) } }
        .ag-arrow { animation: ag-bounce 1.2s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .ag-arrow { animation: none } }
      `}</style>
      <p className="text-white font-bold" style={{ fontSize: 17, textAlign: 'left' }}>
        {t('On iPhone, alerts only work from the app icon on your home screen. It takes 1 minute:')}
      </p>

      <div style={STEP_CARD}>
        <span style={STEP_NUM}>1</span>
        <span style={PICTURE}><ShareGlyph /></span>
        <span className="text-white/85" style={{ fontSize: 15, lineHeight: 1.5 }}>
          {tr('Tap <0>Share</0> in the Safari bar at the bottom', (c) => <b className="text-white">{c}</b>)}
          <br />
          <span className="text-white/60" style={{ fontSize: 13 }}>
            {tr('Newer iPhones: tap the address at the bottom, then <0>···</0>, then <1>Share</1>', (c) => <b>{c}</b>, (c) => <b>{c}</b>)}
          </span>
        </span>
      </div>

      <div style={STEP_CARD}>
        <span style={STEP_NUM}>2</span>
        <span style={PICTURE}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <path d="M12 8.5v7M8.5 12h7" />
          </svg>
        </span>
        <span className="text-white/85" style={{ fontSize: 15, lineHeight: 1.5 }}>
          {tr('Scroll down, choose <0>Add to Home Screen</0>, then <1>Add</1>', (c) => <b className="text-white">{c}</b>, (c) => <b className="text-white">{c}</b>)}
        </span>
      </div>

      <div style={STEP_CARD}>
        <span style={STEP_NUM}>3</span>
        <span style={PICTURE}>
          <img src="/icons/apple-touch-icon.png" alt="" width="46" height="46" style={{ borderRadius: 11 }} />
        </span>
        <span className="text-white/85" style={{ fontSize: 15, lineHeight: 1.5 }}>
          {tr('Open RaisingAmsterdam from the <0>new icon</0>', (c) => <b className="text-white">{c}</b>)}
          <br />
          <span className="text-white/60" style={{ fontSize: 13 }}>
            {tr('It asks you to sign in once more with a code from your email. That is normal: the icon has its own login. Then tap <0>Turn on alerts</0>.', (c) => <b>{c}</b>)}
          </span>
        </span>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            background: '#5b3fd6',
            color: 'white',
            fontWeight: 700,
            fontSize: 14,
            borderRadius: 999,
            padding: '6px 14px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
          }}
        >
          {t('Share is in the Safari bar below')}
        </span>
        <span className="ag-arrow" style={{ fontSize: 34, lineHeight: 1, color: '#a78bfa', marginTop: 2 }}>
          ↓
        </span>
      </div>
    </div>
  )
}

export default function AlertsGate() {
  const { user, profile, loading, hasListing, signOut } = useAuth()
  const location = useLocation()
  const [needsAlerts, setNeedsAlerts] = useState(false)
  // Set once turning alerts on was tried and did not work: only then may the
  // person continue without them.
  const [failed, setFailed] = useState(false)
  const [skipped, setSkipped] = useState(false)
  const onIphoneBrowser = isiOS() && !isStandalone()

  // Count every open from the home screen icon, signed in or not.
  useEffect(() => {
    if (!loading) trackAppOpen()
  }, [loading])

  const role = profile?.role ?? 'sitter'
  const eligible =
    !loading && Boolean(user) && Boolean(profile) && role !== 'parent' && hasListing === true

  useEffect(() => {
    if (!eligible) return
    let active = true
    async function check() {
      // iPhone in Safari: alerts only work from the home screen icon, so the
      // gate shows the steps instead of a button.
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

  const exempt0 = EXEMPT_PREFIXES.some((p) => location.pathname.startsWith(p))
  const visible = eligible && needsAlerts && !skipped && !exempt0
  // "shown" is counted once per open of the app, not on every page.
  const countedShown = useRef(false)
  useEffect(() => {
    if (visible && !countedShown.current) {
      countedShown.current = true
      track('shown')
    }
  }, [visible])

  const exempt = EXEMPT_PREFIXES.some((p) => location.pathname.startsWith(p))
  if (!eligible || !needsAlerts || skipped || exempt) return null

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
        padding: 20,
        // room for the arrow to the Safari bar, so it never covers the links
        paddingBottom: onIphoneBrowser ? 110 : 20,
        overflowY: 'auto',
      }}
    >
      <div style={{ maxWidth: 440, width: '100%', textAlign: 'center', margin: 'auto' }}>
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
            background: 'rgba(251,191,36,0.14)',
            border: '1px solid rgba(251,191,36,0.55)',
            color: '#fcd34d',
            borderRadius: 14,
            padding: '8px 14px',
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.45,
          }}
        >
          {onIphoneBrowser
            ? t('⚠️ Without RaisingAmsterdam on your home screen as a web app, you miss its most important feature: alerts.')
            : t('⚠️ Without alerts you miss the most important feature of RaisingAmsterdam.')}
        </p>

        {onIphoneBrowser ? (
          <IphoneSteps />
        ) : (
          <div style={{ textAlign: 'left' }}>
            <NotifyButton
              onStart={() => track('tapped')}
              onEnabled={() => {
                track('enabled')
                setNeedsAlerts(false)
              }}
              onFailed={() => {
                // Blocked in the browser: it will never ask again, so let them in.
                if (typeof Notification !== 'undefined' && Notification.permission === 'denied') {
                  track('blocked')
                  setNeedsAlerts(false)
                } else {
                  track('failed')
                  setFailed(true)
                }
              }}
            />
          </div>
        )}

        {!onIphoneBrowser && (
          <p className="text-white/55" style={{ marginTop: 18, fontSize: 14, lineHeight: 1.5 }}>
            {t('You need alerts on to keep using RaisingAmsterdam with your listing. It takes a few seconds and it is free.')}
          </p>
        )}

        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
          {onIphoneBrowser ? (
            // iPhone needs five steps (home screen, new sign-in…), so it keeps a
            // way through. The gate is back on every fresh open of the app.
            <button type="button" onClick={() => {
                track('skipped')
                setSkipped(true)
              }} style={LINK}>
              {t('Continue without alerts this time')}
            </button>
          ) : (
            failed && (
              <button type="button" onClick={() => {
                track('skipped')
                setSkipped(true)
              }} style={LINK}>
                {t('It does not work on this device. Continue without alerts')}
              </button>
            )
          )}
          <button type="button" onClick={() => {
              track('signed_out')
              signOut()
            }} style={LINK}>
            {t('Sign out')}
          </button>
        </div>
      </div>
    </div>
  )
}
