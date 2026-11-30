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

// Copy per use: SOS alerts for sitters, or "a babysitter replied" for parents.
const TEXTS = {
  sos: {
    ios: tr(
      '📲 To get SOS alerts on iPhone: tap <0>Share</0> → <1>Add to Home Screen</1>, then open the app from there and allow notifications.',
      (c) => <b>{c}</b>,
      (c) => <b>{c}</b>,
    ),
    signedOut: t('🔔 Sign in to get alerted about new SOS requests.'),
    blocked: t('🔕 Notifications are blocked. Enable them for this site in your browser settings to get SOS alerts.'),
    on: t('✅ SOS alerts are on'),
    offer: t('Get pinged the moment a family posts an SOS.'),
    button: t('🔔 Get SOS alerts'),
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

export default function NotifyButton({ variant = 'sos' }) {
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
    try {
      await subscribeToPush(user)
      setState('subscribed')
    } catch (e) {
      setError(e.message || t('Could not enable notifications.'))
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
