import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  getPushState,
  subscribeToPush,
  unsubscribeFromPush,
  pushSupported,
  isiOS,
  isStandalone,
} from '../lib/push'
import { t, tr } from '../i18n'

const box = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  flexWrap: 'wrap',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 12,
  padding: '12px 16px',
  marginTop: 16,
}

// Copy per use: 'sos' = babysitters and services (new family requests AND SOS —
// the name is historical), 'family' = "a babysitter replied" for parents.
const TEXTS = {
  sos: {
    ios: tr(
      '📲 To get alerts on iPhone: in Safari tap <0>Share</0> → <1>Add to Home Screen</1>, then open the app from the new icon and tap “Turn on alerts”.',
      (c) => <b>{c}</b>,
      (c) => <b>{c}</b>,
    ),
    signedOut: t('🔔 Sign in to get alerted when a family needs a babysitter.'),
    blocked: t('🔕 Notifications are blocked. Enable them for this site in your browser settings to get alerts.'),
    on: t('✅ Alerts are on — new family requests and SOS'),
    offer: t('Get pinged the moment a family posts a request or an SOS.'),
    button: t('🔔 Turn on alerts'),
    gradient: 'linear-gradient(90deg, #ef4444, #f97316)',
  },
  family: {
    ios: (
      <>
        <b className="text-white">{t('🔔 Get an alert when a babysitter replies.')}</b>{' '}
        {t('On iPhone this works once RaisingAmsterdam is on your home screen:')}
        <br />{tr('1. In Safari tap <0>Share</0> (on newer iPhones under <1>···</1>)', (c) => <b>{c}</b>, (c) => <b>{c}</b>)}
        <br />{tr('2. Choose <0>Add to Home Screen</0>', (c) => <b>{c}</b>)}
        <br />{tr('3. Open the app from the new icon and tap <0>Turn on alerts</0>', (c) => <b>{c}</b>)}
      </>
    ),
    signedOut: t('🔔 Sign in to get alerts when a babysitter replies.'),
    blocked: t('🔕 Notifications are blocked. Enable them for this site in your browser settings to hear when a babysitter replies.'),
    on: t('✅ Alerts are on — we ping you when a babysitter replies'),
    offer: t('Get an alert when a babysitter replies.'),
    button: t('🔔 Turn on alerts'),
    gradient: 'linear-gradient(90deg, #34d399, #60d0ff)',
  },
}

// hideWhenOn: render nothing once alerts are on (for spots where the "✅ on"
// line would only be noise). onEnabled: called right after a successful opt-in.
// onFailed: called when the opt-in did not work (blocked, or a technical error).
// onStart: called the moment the button is tapped (for counting).
export default function NotifyButton({ variant = 'sos', hideWhenOn = false, onEnabled, onFailed, onStart }) {
  const txt = TEXTS[variant] ?? TEXTS.sos
  const { user } = useAuth()
  const [state, setState] = useState('loading')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getPushState()
      .then((s) => active && setState(s))
      .catch(() => active && setState('unsupported'))
    return () => {
      active = false
    }
  }, [])

  async function enable() {
    setError('')
    setBusy(true)
    onStart?.()
    try {
      await subscribeToPush(user)
      setState('subscribed')
      onEnabled?.()
    } catch (e) {
      setError(e.message || t('Could not enable notifications.'))
      onFailed?.()
    } finally {
      setBusy(false)
    }
  }

  async function disable() {
    setBusy(true)
    try {
      await unsubscribeFromPush()
      setState('default')
    } finally {
      setBusy(false)
    }
  }

  if (state === 'loading') return null

  // iOS must be installed to the home screen for push to work.
  if (isiOS() && !isStandalone()) {
    return (
      <div style={box}>
        <span className="text-white/70 text-sm" style={{ lineHeight: 1.6 }}>
          {txt.ios}
        </span>
      </div>
    )
  }

  if (!pushSupported() || state === 'unsupported') return null

  if (!user) {
    return (
      <div style={box}>
        <span className="text-white/70 text-sm">{txt.signedOut}</span>
      </div>
    )
  }

  if (state === 'denied') {
    return (
      <div style={box}>
        <span className="text-white/70 text-sm">{txt.blocked}</span>
      </div>
    )
  }

  if (state === 'subscribed') {
    if (hideWhenOn) return null
    return (
      <div style={box}>
        <span className="text-white/80 text-sm font-semibold">{txt.on}</span>
        <button
          type="button"
          onClick={disable}
          disabled={busy}
          style={{
            marginLeft: 'auto',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {busy ? '…' : t('Turn off')}
        </button>
      </div>
    )
  }

  // default — offer to enable
  return (
    <div style={box}>
      <span className="text-white/70 text-sm">{txt.offer}</span>
      <button
        type="button"
        onClick={enable}
        disabled={busy}
        style={{
          marginLeft: 'auto',
          background: txt.gradient,
          color: variant === 'family' ? '#042C53' : 'white',
          border: 'none',
          borderRadius: 10,
          padding: '9px 16px',
          fontWeight: 700,
          fontSize: 14,
          cursor: 'pointer',
        }}
      >
        {busy ? t('Enabling…') : txt.button}
      </button>
      {error && <span style={{ color: '#fca5a5', fontSize: 13, width: '100%' }}>{error}</span>}
    </div>
  )
}
