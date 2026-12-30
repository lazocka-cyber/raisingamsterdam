import { useEffect, useRef, useState } from 'react'
import { BASE, t } from '../i18n'

// The full address with https:// on purpose: WhatsApp only draws a preview card for a full
// address. Dutch visitors pass on the Dutch page, which has its own preview picture.
const SHARE_URL = `https://raisingamsterdam.com${BASE || '/'}`

// Home: pass RaisingAmsterdam on through the phone's own share sheet.
// Without a share sheet (most desktop browsers) the button copies the address.
export default function ShareCard() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(SHARE_URL)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt(t('Copy this address:'), SHARE_URL)
    }
  }

  async function share() {
    if (!navigator.share) {
      await copyLink()
      return
    }
    try {
      // Only the address: with a text next to it, iPhones pass on two separate items.
      await navigator.share({ url: SHARE_URL })
    } catch (err) {
      // Closed without choosing, or the sheet is already open: nothing to do.
      if (err?.name === 'AbortError' || err?.name === 'InvalidStateError') return
      await copyLink()
    }
  }

  return (
    <div className="home-sos">
      <span>
        <span className="home-sos__title">{t('Know someone who could use this?')}</span>
        <span className="home-sos__sub">{t('Pass it on to friends or family.')}</span>
      </span>
      <button
        type="button"
        onClick={share}
        className={`home-share__btn ${copied ? '' : 'home-share__btn--hop'}`}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {copied ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : (
            <path d="M12 15V4M8 7.5L12 3.5l4 4M6 11.5H5v9h14v-9h-1" />
          )}
        </svg>
        <span aria-live="polite">{copied ? t('Copied') : t('Share')}</span>
      </button>
    </div>
  )
}
