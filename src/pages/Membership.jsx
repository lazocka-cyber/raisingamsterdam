import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import {
  MEMBERSHIP_BUY_URL,
  MEMBERSHIP_PRICE,
  MEMBERSHIP_STRIPE_PRICE,
  MEMBERSHIP_STRIPE_SELLER,
  stripeCheckoutUrl,
} from '../lib/listingUtils'
import PaymentNote from '../components/PaymentNote'
import { motion } from 'motion/react'
import { Hourglass, Confetti } from '../components/PaymentAnimations'
import { t, tr } from '../i18n'

const GREEN = '#34d399'
const PURPLE = '#a78bfa'
const BLUE = '#60d0ff'
const NAVY = '#042C53'
// Membership is granted SERVER-SIDE by the Edge Function `verify-membership`:
// it checks the Gumroad licence with the secret service-role key and sets
// is_member. The browser can no longer set is_member itself — that column is
// locked in the database, so the only way in is through this verified path.
// Stripe (main way since 27. 11. 2026): the Edge Function `stripe-webhook`
// sets is_member when Stripe confirms the payment. Stripe sends the parent
// back to /membership?paid=1 and this page waits until the profile flips.

const inputStyle = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.18)',
  borderRadius: 10,
  padding: '12px 14px',
  color: 'white',
  width: '100%',
  outline: 'none',
}

function Perk({ children }) {
  return (
    <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <span style={{ color: GREEN, fontWeight: 700 }}>✓</span>
      <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14.5, lineHeight: 1.5 }}>
        {children}
      </span>
    </li>
  )
}

export default function Membership() {
  const { user, isMember, refreshProfile } = useAuth()
  const [searchParams] = useSearchParams()
  const justPaid = searchParams.get('paid') === '1'
  // After a Stripe payment the webhook usually lands within seconds.
  // 'waiting' → keep checking the profile; 'slow' → gave up checking, show help.
  const [paidStatus, setPaidStatus] = useState(justPaid ? 'waiting' : null)

  const [licenseKey, setLicenseKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  // Parents who posted a request go back to their replies after unlocking.
  const [hasRequests, setHasRequests] = useState(false)

  useEffect(() => {
    if (!user) return
    let cancelled = false
    supabase
      .from('family_requests')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .then(({ count }) => {
        if (!cancelled) setHasRequests((count ?? 0) > 0)
      })
    return () => {
      cancelled = true
    }
  }, [user])

  // Back from Stripe: check the profile every 2 s for up to a minute.
  useEffect(() => {
    if (!justPaid || !user || isMember) return
    let tries = 0
    const timer = setInterval(async () => {
      tries += 1
      await refreshProfile()
      if (tries >= 30) {
        clearInterval(timer)
        setPaidStatus('slow')
      }
    }, 2000)
    return () => clearInterval(timer)
  }, [justPaid, user, isMember])

  // Not signed in → ask them to join first (free).
  if (!user) {
    return (
      <section className="mx-auto px-6 py-16" style={{ maxWidth: 520 }}>
        <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-10 text-center">
          <h1 className="text-white text-2xl font-bold">
            {justPaid ? t('Thank you for your payment!') : t('Become a member')}
          </h1>
          <p className="text-white/65 mt-3">
            {justPaid
              ? t('Sign in with the same account you used before paying, and your membership will be there.')
              : t("Sign in first (it's free) — then unlock contact whenever you're ready.")}
          </p>
          <Link
            to="/register?for=signin"
            style={{ display: 'inline-block', marginTop: 22, background: GREEN, color: NAVY, borderRadius: 10, padding: '11px 22px', fontWeight: 700 }}
          >
            {t('Sign in / Join free')}
          </Link>
        </div>
      </section>
    )
  }

  // Already a member.
  if (isMember || done) {
    return (
      <section className="mx-auto px-6 py-16" style={{ maxWidth: 520 }}>
        <motion.div
          style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16, position: 'relative' }}
          className="p-10 text-center"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          {/* Confetti only right after unlocking (key or Stripe), not on every visit. */}
          {(done || justPaid) && <Confetti />}
          <motion.div
            style={{ fontSize: 44, display: 'inline-block' }}
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 12, delay: 0.15 }}
          >
            🎉
          </motion.div>
          <h1 className="text-white text-2xl font-bold mt-2">{t("You're a member!")}</h1>
          <p className="text-white/65 mt-3">
            {t('You can now message babysitters and local services directly on WhatsApp — anytime, no subscription.')}
          </p>
          <div className="flex flex-col items-center gap-3" style={{ marginTop: 22 }}>
            <Link
              to={hasRequests ? '/my-requests' : '/listings'}
              style={{ display: 'inline-block', background: GREEN, color: NAVY, borderRadius: 10, padding: '11px 22px', fontWeight: 700 }}
            >
              {hasRequests ? t('See who replied to your requests') : t('Browse listings')}
            </Link>
            {hasRequests && (
              <Link to="/listings" className="text-white/60 underline text-sm">
                {t('Browse all listings')}
              </Link>
            )}
          </div>
        </motion.div>
      </section>
    )
  }

  // Back from Stripe, membership not visible yet.
  if (paidStatus) {
    return (
      <section className="mx-auto px-6 py-16" style={{ maxWidth: 520 }}>
        <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-10 text-center">
          {paidStatus === 'waiting' ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Hourglass size={64} />
              </div>
              <h1 className="text-white text-2xl font-bold mt-4">{t('Payment received')}</h1>
              <p className="text-white/65 mt-3">{t('Unlocking your membership… this takes a few seconds.')}</p>
            </>
          ) : (
            <>
              <h1 className="text-white text-2xl font-bold">{t('Almost there')}</h1>
              <p className="text-white/65 mt-3" style={{ lineHeight: 1.6 }}>
                {tr(
                  "Your payment is still being confirmed. Please refresh this page in a few minutes. If it still doesn't unlock, email <0>raisingamsterdam.info@gmail.com</0> and we'll sort it out right away.",
                  (c) => <a className="underline" href="mailto:raisingamsterdam.info@gmail.com">{c}</a>,
                )}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{ marginTop: 22, background: GREEN, color: NAVY, borderRadius: 10, padding: '11px 22px', fontWeight: 700 }}
              >
                {t('Refresh')}
              </button>
            </>
          )}
        </div>
      </section>
    )
  }

  const stripeUrl = stripeCheckoutUrl(user.id)

  async function handleUnlock(e) {
    e.preventDefault()
    setError('')
    if (!licenseKey.trim()) {
      setError(t('Enter your access key, or buy access below.'))
      return
    }
    setLoading(true)
    try {
      const { data, error: fnError } = await supabase.functions.invoke('verify-membership', {
        body: { license_key: licenseKey.trim() },
      })
      if (fnError || !data?.ok) {
        const code = data?.error
        setError(
          code === 'REFUNDED'
            ? t('This purchase was refunded, so it can no longer unlock access.')
            : code === 'INVALID_KEY'
              ? t('That key looks invalid. Double-check it, or buy access below.')
              : t('Could not verify your key right now. Please try again.'),
        )
        return
      }
      await refreshProfile()
      setDone(true)
    } catch (err) {
      setError(err.message || t('Something went wrong. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto px-6 py-12" style={{ maxWidth: 520 }}>
      <h1 className="text-white text-3xl font-bold">{t('Unlock contact')}</h1>
      <p className="mt-2 text-white/60">
        {stripeUrl ? (
          tr(
            '<0>{now} once</0> for the first 100 families this December (then {full}), incl. VAT — no subscription, no recurring fees.',
            (c) => <strong className="text-white">{c}</strong>,
            { now: MEMBERSHIP_STRIPE_PRICE, full: MEMBERSHIP_PRICE },
          )
        ) : (
          tr(
            '<0>{full} once</0>, incl. VAT — no subscription, no recurring fees.',
            (c) => <strong className="text-white">{c}</strong>,
            { full: MEMBERSHIP_PRICE },
          )
        )}
      </p>

      <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-6 mt-6">
        <p className="text-white/80 font-semibold" style={{ marginBottom: 12 }}>
          {t('Membership unlocks:')}
        </p>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Perk>
            {tr(
              '<0>Send an SOS</0> when you need a sitter fast: babysitters and services with alerts on get a ping right away',
              (c) => <strong className="text-white">{c}</strong>,
            )}
          </Perk>
          <Perk>{t('Message babysitters & local services directly on WhatsApp')}</Perk>
          <Perk>{t('See which babysitters replied to your request — and message them')}</Perk>
          <Perk>{t('Reach out as often as you like — pay once, keep forever')}</Perk>
          <Perk>{t('Support a small, ad-free community for expat parents 💛')}</Perk>
        </ul>

        {stripeUrl && (
          <>
            <a
              href={stripeUrl}
              style={{
                display: 'block',
                marginTop: 22,
                textAlign: 'center',
                background: `linear-gradient(90deg, ${GREEN}, ${BLUE})`,
                color: NAVY,
                borderRadius: 12,
                padding: 15,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              {t('Get access')} · {MEMBERSHIP_STRIPE_PRICE}
            </a>
            <p className="text-white/75 text-sm" style={{ marginTop: 10, lineHeight: 1.6 }}>
              {tr(
                '<0>Pay with iDEAL, card or Apple Pay.</0> Secure checkout by Stripe. Your membership unlocks automatically right after paying — no key needed. The checkout and your bank statement show <1>{seller}</1>, our payment partner.',
                (c) => <strong className="text-white">{c}</strong>,
                (c) => <strong className="text-white">{c}</strong>,
                { seller: MEMBERSHIP_STRIPE_SELLER },
              )}
            </p>
            <p
              className="text-white/70 text-sm font-semibold"
              style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.1)' }}
            >
              {t('Or pay with Gumroad (card, PayPal):')}
            </p>
          </>
        )}

        <a
          href={MEMBERSHIP_BUY_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={
            stripeUrl
              ? {
                  display: 'block',
                  marginTop: 10,
                  textAlign: 'center',
                  background: 'transparent',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: 12,
                  padding: 13,
                  fontWeight: 700,
                  fontSize: 15,
                }
              : {
                  display: 'block',
                  marginTop: 22,
                  textAlign: 'center',
                  background: `linear-gradient(90deg, ${GREEN}, ${BLUE})`,
                  color: NAVY,
                  borderRadius: 12,
                  padding: 15,
                  fontWeight: 800,
                  fontSize: 16,
                }
          }
        >
          {stripeUrl ? `${t('Pay via Gumroad')} · ${MEMBERSHIP_PRICE}` : `${t('Get access')} · ${MEMBERSHIP_PRICE}`}
        </a>
        <PaymentNote style={{ marginTop: 10 }} />

        <p
          className="text-white/70 text-sm font-semibold"
          style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          {t('Already paid? Paste the access key from your Gumroad email:')}
        </p>
        <form onSubmit={handleUnlock} style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="text"
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
            placeholder={t('Your access key')}
            style={inputStyle}
          />
          {error && <p style={{ color: '#fca5a5', fontSize: 14 }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: 'transparent',
              color: 'white',
              border: `1px solid ${PURPLE}`,
              borderRadius: 12,
              padding: 13,
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            {loading ? t('Unlocking…') : t('🔓 Unlock with my key')}
          </button>
        </form>

      </div>
    </section>
  )
}
