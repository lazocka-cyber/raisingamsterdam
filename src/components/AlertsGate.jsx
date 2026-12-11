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

export default function AlertsGate() {
  const { user, profile, loading, hasListing, signOut } = useAuth()
  const location = useLocation()
  const [needsAlerts, setNeedsAlerts] = useState(false)
  // Set once turning alerts on was tried and did not work: only then may the
  // person continue without them.
  const [failed, setFailed] = useState(false)
  const [skipped, setSkipped] = useState(false)
  const onIphoneBrowser = isiOS() && !isStandalone()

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

        {onIphoneBrowser ? (
          <div
            className="text-white/85"
            style={{
              textAlign: 'left',
              marginTop: 18,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 14,
              padding: '14px 16px',
              fontSize: 16,
              lineHeight: 1.7,
            }}
          >
            <b className="text-white">{t('On iPhone, 3 short steps:')}</b>
            <br />{tr('1. In Safari tap <0>Share</0> (on newer iPhones under <1>···</1>)', (c) => <b>{c}</b>, (c) => <b>{c}</b>)}
            <br />{tr('2. Choose <0>Add to Home Screen</0>', (c) => <b>{c}</b>)}
            <br />{tr('3. Open the app from the new icon and tap <0>Turn on alerts</0>', (c) => <b>{c}</b>)}
          </div>
        ) : (
          <div style={{ textAlign: 'left' }}>
            <NotifyButton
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
