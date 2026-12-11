import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { LISTING_COLUMNS, MEMBERSHIP_NOW_PRICE, MEMBERSHIP_OFFER_ON, MEMBERSHIP_OFFER_SHORT } from '../lib/listingUtils'
import SosAlertsCard from '../components/SosAlertsCard'
import NotifyButton from '../components/NotifyButton'
import SirenIcon from '../components/SirenIcon'
import { t, tr } from '../i18n'

const GREEN = '#34d399'
const PURPLE = '#a78bfa'
const NAVY = '#042C53'
const ST = (c) => <strong>{c}</strong>

function StepIcon({ done, n }) {
  return (
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        fontWeight: 700,
        color: done ? NAVY : 'rgba(255,255,255,0.7)',
        background: done ? GREEN : 'rgba(255,255,255,0.08)',
        border: done ? 'none' : '1px solid rgba(255,255,255,0.2)',
      }}
    >
      {done ? '✓' : n}
    </div>
  )
}

function ChecklistStep({ step, n, isNext }) {
  return (
    <div
      className="flex items-start gap-3"
      style={{
        background: isNext ? 'rgba(167,139,250,0.1)' : 'transparent',
        border: isNext ? `1px solid ${PURPLE}55` : '1px solid transparent',
        borderRadius: 12,
        padding: '12px 14px',
      }}
    >
      <StepIcon done={step.done} n={n} />
      <div className="flex-1 min-w-0">
        <p
          className="font-semibold"
          style={{
            color: step.done ? 'rgba(255,255,255,0.5)' : 'white',
            textDecoration: step.done ? 'line-through' : 'none',
          }}
        >
          {step.title}
        </p>
        {!step.done && <p className="text-white/55 text-sm mt-1">{step.desc}</p>}
      </div>
      {isNext && step.cta && (
        <Link
          to={step.cta.to}
          style={{
            background: PURPLE,
            color: 'white',
            borderRadius: 9,
            padding: '8px 16px',
            fontWeight: 600,
            fontSize: 14,
            whiteSpace: 'nowrap',
          }}
        >
          {step.cta.label}
        </Link>
      )}
    </div>
  )
}

function SitterOnboarding({ listings }) {
  const hasListing = listings.length > 0
  const hasPhoto = listings.some((l) => l.photo_url)
  const profileComplete = listings.some(
    (l) => l.description && l.languages?.length && l.availability?.length,
  )
  const firstId = listings[0]?.id

  const steps = [
    {
      done: hasListing,
      title: t('Post your first listing'),
      desc: t('Tell families who you are and how you can help.'),
      cta: { to: '/post-listing', label: t('Start') },
    },
    {
      done: hasPhoto,
      title: t('Add a photo'),
      desc: t('A friendly face gets far more replies from parents.'),
      cta: firstId ? { to: `/post-listing/${firstId}`, label: t('Add photo') } : { to: '/post-listing', label: t('Start') },
    },
    {
      done: profileComplete,
      title: t('Complete your profile'),
      desc: t('Add a description, the languages you speak and your availability.'),
      cta: firstId ? { to: `/post-listing/${firstId}`, label: t('Finish') } : { to: '/post-listing', label: t('Start') },
    },
  ]

  const nextIndex = steps.findIndex((s) => !s.done)
  const allDone = nextIndex === -1
  const completed = steps.filter((s) => s.done).length

  return (
    <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-8 text-left">
      {allDone ? (
        <>
          <h2 className="text-white text-xl font-bold">{t("You're all set! 🎉")}</h2>
          <p className="text-white/60 mt-2">
            {t('Your profile is complete and live. Parents can now find and message you.')}
          </p>
        </>
      ) : (
        <>
          <h2 className="text-white text-xl font-bold">{t('Finish setting up your profile')}</h2>
          <p className="text-white/60 mt-2">
            {t('{done} of {total} done — just a couple more steps to start getting replies.', { done: completed, total: steps.length })}
          </p>
        </>
      )}

      <div className="mt-5 flex flex-col gap-2">
        {steps.map((step, i) => (
          <ChecklistStep key={step.title} step={step} n={i + 1} isNext={i === nextIndex} />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/my-listings"
          style={{
            background: 'rgba(255,255,255,0.08)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 10,
            padding: '10px 20px',
            fontWeight: 600,
          }}
        >
          {t('My listings')}{hasListing ? ` (${listings.length})` : ''}
        </Link>
        <Link
          to="/listings"
          style={{
            background: 'rgba(255,255,255,0.08)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 10,
            padding: '10px 20px',
            fontWeight: 600,
          }}
        >
          {t('Browse listings')}
        </Link>
      </div>
    </div>
  )
}

// A single onboarding card: emoji, title, body and optional action buttons.
function GuideCard({ emoji, title, children, actions, accent }) {
  return (
    <div
      style={{ background: 'transparent', borderRadius: 16, border: accent ? `2px solid ${accent}` : 'var(--ra-card-border)' }}
      className="p-6 text-left"
    >
      <div className="flex items-start gap-3">
        <span style={{ fontSize: 26, lineHeight: 1 }} aria-hidden="true">
          {emoji}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold">{title}</h3>
          <div className="text-white/65 text-sm mt-1">{children}</div>
          {actions && <div className="mt-4 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </div>
  )
}

function GuideButton({ to, label, primary, danger }) {
  return (
    <Link
      to={to}
      style={{
        background: danger ? 'linear-gradient(90deg, #ef4444, #f97316)' : primary ? GREEN : 'rgba(255,255,255,0.08)',
        color: danger ? 'white' : primary ? NAVY : 'white',
        border: primary || danger ? 'none' : '1px solid rgba(255,255,255,0.18)',
        borderRadius: 10,
        padding: '9px 18px',
        fontWeight: 600,
        fontSize: 14,
      }}
    >
      {label}
    </Link>
  )
}

// A numbered, easy-to-follow step list.
function Steps({ steps, note }) {
  return (
    <>
      <ol style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
        {steps.map((step, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <span
              style={{
                flexShrink: 0,
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: 'rgba(167,139,250,0.18)',
                border: `1px solid ${PURPLE}66`,
                color: 'white',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {i + 1}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.5, paddingTop: 1 }}>
              {step}
            </span>
          </li>
        ))}
      </ol>
      {note && (
        <p
          style={{
            marginTop: 14,
            padding: '10px 12px',
            borderRadius: 10,
            background: 'rgba(52,211,153,0.1)',
            border: '1px solid rgba(52,211,153,0.3)',
            color: 'rgba(255,255,255,0.85)',
            fontSize: 13,
            lineHeight: 1.5,
          }}
        >
          {note}
        </p>
      )}
    </>
  )
}

// Platform-aware "Add to home screen" instructions. Hides itself once the app
// is already running as an installed PWA (standalone display mode).
function AddToHomeScreen() {
  const [installed, setInstalled] = useState(false)
  const [platform, setPlatform] = useState('other') // 'ios' | 'android' | 'other'

  useEffect(() => {
    const standalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    setInstalled(Boolean(standalone))

    const ua = window.navigator.userAgent || ''
    if (/iPhone|iPad|iPod/i.test(ua)) setPlatform('ios')
    else if (/Android/i.test(ua)) setPlatform('android')
  }, [])

  if (installed) {
    return (
      <GuideCard emoji="✅" title={t('App added to your home screen')}>
        {t("You're all set — open RaisingAmsterdam any time straight from your home screen, and you'll be able to receive alerts.")}
      </GuideCard>
    )
  }

  let body
  if (platform === 'ios') {
    body = (
      <Steps
        steps={[
          tr("Open this page in <0>Safari</0> (it won't work in Chrome or in-app browsers on iPhone).", ST),
          tr('Tap the <0>Share</0> button — the square with an arrow pointing up ⬆️ — in the bar at the bottom of the screen.', ST),
          tr('In the menu that slides up, scroll down and tap <0>Add to Home Screen</0>.', ST),
          tr('Tap <0>Add</0> in the top-right corner.', ST),
          tr('Done! The <0>RaisingAmsterdam</0> icon is now on your home screen — open it from there from now on.', ST),
        ]}
        note={t('📌 On iPhone, adding the app to your home screen is required to receive alerts. Once added, open the app from the new icon and tap “🔔 Turn on alerts”.')}
      />
    )
  } else if (platform === 'android') {
    body = (
      <Steps
        steps={[
          tr('Open this page in <0>Chrome</0>.', ST),
          t('Tap the menu — the three dots ⋮ in the top-right corner.'),
          tr('Tap <0>Install app</0> (on some phones it says <1>Add to Home screen</1>).', ST, ST),
          tr('Confirm by tapping <0>Install</0> / <1>Add</1>.', ST, ST),
          tr('Done! The <0>RaisingAmsterdam</0> icon is now on your home screen.', ST),
        ]}
        note={t('🔔 After installing, open the app and tap “🔔 Turn on alerts”.')}
      />
    )
  } else {
    body = (
      <>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>
          {tr("You're on a computer right now. To add RaisingAmsterdam to your phone, open <0>raisingamsterdam.com</0> on your phone and follow the steps below.", ST)}
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {/* iPhone column */}
          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <p style={{ color: 'white', fontSize: 14, fontWeight: 600, marginBottom: 10 }}>
              {t('📱 On iPhone (Safari)')}
            </p>
            <Steps
              steps={[
                tr('Open the page in <0>Safari</0>.', ST),
                tr('Tap the <0>Share</0> button ⬆️ at the bottom.', ST),
                tr('Scroll down and tap <0>Add to Home Screen</0>.', ST),
                tr('Tap <0>Add</0> in the top-right corner.', ST),
              ]}
              note={t('📌 On iPhone this is required to receive alerts.')}
            />
          </div>

          {/* Android column */}
          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <p style={{ color: 'white', fontSize: 14, fontWeight: 600, marginBottom: 10 }}>
              {t('🤖 On Android (Chrome)')}
            </p>
            <Steps
              steps={[
                tr('Open the page in <0>Chrome</0>.', ST),
                t('Tap the menu ⋮ (top-right).'),
                tr('Tap <0>Install app</0> / <1>Add to Home screen</1>.', ST, ST),
                tr('Confirm with <0>Install</0> / <1>Add</1>.', ST, ST),
              ]}
            />
          </div>
        </div>
      </>
    )
  }

  return (
    <GuideCard emoji="📲" title={t('Add the app to your home screen')}>
      {body}
    </GuideCard>
  )
}

// Parents: SOS is the most important feature, so it sits at the very top.
function ParentSosCard() {
  return (
    <GuideCard
      accent="rgba(239,68,68,0.6)"
      emoji={
        <span style={{ color: '#f87171', display: 'inline-flex' }}>
          <SirenIcon size={26} />
        </span>
      }
      title={t('Need someone today? Send an SOS')}
      actions={
        <>
          <GuideButton to="/sos/new" label={t('Send an SOS')} danger />
          <GuideButton to="/sos" label={t('Open SOS board')} />
        </>
      }
    >
      {t('Babysitters and services who turned on alerts get a ping on their phone right away, and message you on WhatsApp. Sending an SOS is for members.')}
    </GuideCard>
  )
}

function ParentOnboarding() {
  return (
    <div className="flex flex-col gap-4">
      <div
        style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }}
        className="p-8 text-center"
      >
        <h2 className="text-white text-xl font-bold">{t('Welcome! 👋')}</h2>
        <p className="text-white/65 mt-2">
          {t("Here's how to find help in Amsterdam.")}
        </p>
      </div>

      <GuideCard
        emoji="🙋"
        title={t('Tell babysitters what you need')}
        actions={
          <>
            <GuideButton to="/families/new" label={t('Post a free request')} primary />
            <GuideButton to="/my-requests" label={t('My requests')} />
          </>
        }
      >
        {t("Post your neighbourhood, days and your children's ages. Babysitters who can help reply, and you see them under My requests.")}
      </GuideCard>

      <GuideCard
        emoji="🔎"
        title={t('Find babysitters & local services')}
        actions={
          <>
            <GuideButton to="/listings?cat=babysitter" label={t('Find a babysitter')} />
            <GuideButton to="/listings?cat=services" label={t('Local services')} />
          </>
        }
      >
        {t('Browse trusted babysitters and family services in Amsterdam. Use the filters to narrow by area, language and age group.')}
      </GuideCard>

      <AddToHomeScreen />

      <GuideCard
        emoji="💬"
        title={t('How to get in touch')}
        actions={<GuideButton to="/listings?cat=babysitter" label={t('Browse babysitters')} />}
      >
        {tr('Found someone? Open their listing and tap <0>Contact via WhatsApp</0> to message them directly — no middleman, no waiting.', ST)}
      </GuideCard>
    </div>
  )
}

function MemberBadge({ isMember }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 12,
        fontWeight: 700,
        lineHeight: 1,
        padding: '4px 10px',
        borderRadius: 999,
        color: isMember ? NAVY : 'rgba(255,255,255,0.75)',
        background: isMember ? GREEN : 'rgba(255,255,255,0.08)',
        border: isMember ? 'none' : '1px solid rgba(255,255,255,0.2)',
      }}
    >
      {isMember ? t('💜 Member') : t('Free account')}
    </span>
  )
}

function MembershipBanner() {
  return (
    <div
      style={{
        background: 'rgba(167,139,250,0.1)',
        border: `1px solid ${PURPLE}55`,
        borderRadius: 16,
      }}
      className="p-6 mb-6"
    >
      <h2 className="text-white font-bold text-lg">🔓 {t('Unlock contact')}</h2>
      <p className="text-white/65 text-sm mt-1">
        {t('{price} once{offer} — no subscription. Send an SOS when you need someone fast, and message babysitters and local services directly on WhatsApp, as often as you like.', { price: MEMBERSHIP_NOW_PRICE, offer: MEMBERSHIP_OFFER_ON ? ` (${MEMBERSHIP_OFFER_SHORT})` : '' })}
      </p>
      <Link
        to="/membership"
        style={{
          display: 'inline-block',
          marginTop: 16,
          background: `linear-gradient(90deg, ${PURPLE}, #60d0ff)`,
          color: NAVY,
          borderRadius: 10,
          padding: '10px 20px',
          fontWeight: 700,
        }}
      >
        {t('Become a member')}
      </Link>
    </div>
  )
}

export default function Dashboard() {
  const { user, profile, signOut, isMember } = useAuth()
  const role = profile?.role ?? 'sitter'

  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    let cancelled = false
    async function load() {
      const { data, error: dbError } = await supabase
        .from('listings')
        .select(LISTING_COLUMNS)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      if (cancelled) return
      // Forwarding users without a listing to the form now lives in
      // ListingGate (App-level) — it covers every route, not just this one.
      if (dbError) {
        console.warn('Could not load listings:', dbError.message)
      }
      setListings(data ?? [])
      setLoading(false)
    }
    load()
    return () => {
      cancelled = true
    }
  }, [user, role])

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">{t('Dashboard')}</h1>
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            {user?.email && <span className="text-white/40 text-sm">{user.email}</span>}
            <MemberBadge isMember={isMember} />
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          style={{
            background: 'rgba(255,255,255,0.08)',
            color: 'white',
            borderRadius: 10,
            padding: '10px 18px',
            fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.18)',
            cursor: 'pointer',
          }}
        >
          {t('Sign out')}
        </button>
      </div>

      {/* Parents: SOS first. */}
      {role === 'parent' && (
        <div className="mb-6">
          <ParentSosCard />
        </div>
      )}

      {/* Sitters without a listing: the ONE thing to do here is publish it —
          it goes first, pulsing, and the membership pitch waits its turn. */}
      {!loading && role !== 'parent' && listings.length === 0 ? (
        <div className="mb-6">
          <Link
            to="/post-listing?welcome=1"
            className="listing-cta-pulse"
            style={{
              display: 'block',
              background: 'linear-gradient(90deg, #34d399, #60d0ff)',
              color: NAVY,
              borderRadius: 12,
              padding: '16px 20px',
              fontWeight: 800,
              fontSize: 16,
              textAlign: 'center',
            }}
          >
            {t("✍️ Your listing isn't live yet — publish it now (2 min)")}
          </Link>
        </div>
      ) : (
        <>
          {/* Babysitters and services: requests and SOS only reach them fast with alerts on. */}
          {role !== 'parent' && (
            <div className="mb-6">
              <SosAlertsCard />
            </div>
          )}

          {/* Parents: hear it the moment a babysitter replies. */}
          {role === 'parent' && (
            <div
              className="mb-6"
              style={{
                background: 'rgba(52,211,153,0.10)',
                border: '2px solid rgba(52,211,153,0.5)',
                borderRadius: 16,
                padding: '18px 20px',
              }}
            >
              <p className="text-white font-bold" style={{ fontSize: 17 }}>
                {t('🔔 Know the moment a babysitter replies')}
              </p>
              <p className="text-white/75 text-sm" style={{ marginTop: 6, lineHeight: 1.55 }}>
                {t('Turn on alerts and your phone pings when a babysitter offers to help, so you can book before someone else does.')}
              </p>
              <NotifyButton variant="family" />
            </div>
          )}

          {/* Model B: anyone can unlock contact (one-time). Members don't see this. */}
          {!isMember && <MembershipBanner />}

          {/* Anyone can offer something — listing is free. */}
          <div className="mb-6">
            <Link
              to="/post-listing"
              style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.08)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 10,
                padding: '10px 18px',
                fontWeight: 600,
              }}
            >
              {t('＋ Offer babysitting or a service — post a listing (free)')}
            </Link>
          </div>
        </>
      )}

      {loading ? (
        <div style={{ background: 'transparent', border: 'var(--ra-card-border)', borderRadius: 16 }} className="p-10 text-center text-white/50">
          {t('Loading…')}
        </div>
      ) : role === 'parent' ? (
        <ParentOnboarding />
      ) : (
        <SitterOnboarding listings={listings} />
      )}

      {/* Account management */}
      <div className="mt-10 pt-6 border-t border-white/10 text-center">
        <Link
          to="/delete-account"
          className="inline-flex items-center gap-1.5 text-white/40 text-sm hover:text-white/70 underline"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f87171"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          {t('Delete account')}
        </Link>
      </div>
    </section>
  )
}
