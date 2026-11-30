import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { setParentIntent } from '../lib/intent'
import { MEMBERSHIP_PRICE, MEMBERSHIP_NOW_PRICE, MEMBERSHIP_OFFER_ON, MEMBERSHIP_OFFER_LONG } from '../lib/listingUtils'
import SosSpotlight from '../components/SosSpotlight'
import SeeBabysittersLink from '../components/SeeBabysittersLink'
import { t, tr } from '../i18n'

// Landing page for PARENTS (ads, group posts, flyers): /for-parents.
// One job: get a parent to post a free request. Everything here is true today —
// no counts are shown (28. 11. 2026), the phone screen is labelled "Example".

const NAVY = '#042C53'
const GREEN = '#34d399'
const CYAN = '#60d0ff'
const PURPLE = '#a78bfa'
const CARD = 'transparent'
// Page background (App.jsx) — fills the inside of the gradient number rings
const PAGE_BG = '#2E2A5C'
const CTA_GRADIENT = 'linear-gradient(90deg, #34d399, #60d0ff)'

const SERVICES = ['Tutors & homework help', 'Dutch lessons for parents', 'Kids yoga', 'Birthday parties', 'Private chef & family meals', 'Cleaning & home help']

const STEPS = [
  { n: 1, title: t('Post what you need'), text: t('Your neighbourhood, the days you need help and your kids’ ages. Free.') },
  { n: 2, title: t('Babysitters reply'), text: t('Babysitters who can help tap “I can help”. You see their profile and references.') },
  { n: 3, title: t('Message them on WhatsApp'), text: `${t('Pick who you like. One payment of {price} unlocks WhatsApp for every babysitter and service.', { price: MEMBERSHIP_NOW_PRICE })}${MEMBERSHIP_OFFER_ON ? ` ${MEMBERSHIP_OFFER_LONG}` : ''}` },
]

function CtaButton({ onClick, children, small }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: CTA_GRADIENT,
        color: NAVY,
        border: 'none',
        borderRadius: 14,
        padding: small ? '13px 22px' : '17px 30px',
        fontWeight: 800,
        fontSize: small ? 16 : 18,
        cursor: 'pointer',
        boxShadow: '0 14px 34px rgba(52,211,153,0.25)',
      }}
    >
      {children}
    </button>
  )
}

export default function ForParents() {
  const { user } = useAuth()
  const navigate = useNavigate()
  // The request form first, the account last (5. 10. 2026).
  function start() {
    if (!user) setParentIntent()
    navigate('/families/new')
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="mx-auto px-6 pt-12 pb-10" style={{ maxWidth: 1000 }}>
        <div className="grid gap-10 items-center md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p style={{ color: GREEN, fontWeight: 700, letterSpacing: 1.2, fontSize: 13, textTransform: 'uppercase' }}>
              {t('For parents in Amsterdam')}
            </p>
            <h1 className="text-white font-bold" style={{ fontSize: 'clamp(38px, 6vw, 60px)', lineHeight: 1.04, letterSpacing: -1.2, marginTop: 10 }}>
              {t('Post once.')}
              <br />
              <span style={{ background: CTA_GRADIENT, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                {t('Babysitters come to you.')}
              </span>
            </h1>
            <p className="text-white/70" style={{ fontSize: 19, lineHeight: 1.55, marginTop: 18, maxWidth: 520 }}>
              {t('Tell us your neighbourhood, days and your kids’ ages. Babysitters who can help reply, and you choose who to message.')}
            </p>
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
              <CtaButton onClick={start}>{t('Post your free request →')}</CtaButton>
              <SeeBabysittersLink />
              {MEMBERSHIP_OFFER_ON && (
                <p
                  style={{
                    border: `1.5px solid ${GREEN}`,
                    background: 'rgba(52,211,153,0.12)',
                    borderRadius: 14,
                    padding: '10px 14px',
                    color: 'white',
                    fontSize: 16,
                    lineHeight: 1.45,
                    maxWidth: 440,
                  }}
                >
                  {tr(
                    '<0>December offer:</0> {now} once instead of <1>{full}</1>, for the first 100 families.',
                    (c) => <b style={{ color: GREEN }}>{c}</b>,
                    (c) => <s className="text-white/60">{c}</s>,
                    { now: MEMBERSHIP_NOW_PRICE, full: MEMBERSHIP_PRICE },
                  )}
                </p>
              )}
              <p className="text-white/55" style={{ fontSize: 14 }}>
                {t('Free to post · {price} once to message · No subscription', { price: MEMBERSHIP_NOW_PRICE })}
              </p>
            </div>
            {(
              <div className="flex flex-wrap gap-3" style={{ marginTop: 22 }}>
                <span style={{ background: 'rgba(167,139,250,0.16)', border: `1px solid ${PURPLE}66`, color: '#ddd6fe', borderRadius: 999, padding: '8px 16px', fontWeight: 700, fontSize: 14 }}>
                  {t('Babysitters')}
                </span>
                <span style={{ background: 'rgba(96,208,255,0.14)', border: `1px solid ${CYAN}66`, color: '#bae6fd', borderRadius: 999, padding: '8px 16px', fontWeight: 700, fontSize: 14 }}>
                  {t('Family services')}
                </span>
                <span style={{ background: 'rgba(52,211,153,0.14)', border: `1px solid ${GREEN}66`, color: '#a7f3d0', borderRadius: 999, padding: '8px 16px', fontWeight: 700, fontSize: 14 }}>
                  {t('References from families')}
                </span>
              </div>
            )}
            {(
              <p className="text-white/60" style={{ fontSize: 14, marginTop: 14 }}>
                {t('We’re new in Amsterdam. The more families post, the more babysitters join. Posting costs nothing.')}
              </p>
            )}
          </div>

          {/* Example screen in a phone frame */}
          <figure style={{ margin: 0, justifySelf: 'center' }}>
            <div
              style={{
                width: 270,
                padding: 10,
                borderRadius: 44,
                background: 'linear-gradient(150deg, #3a4357 0%, #121725 25%, #0b0f1a 60%, #262d3d 100%)',
                boxShadow: '8px 10px 0 #060911, 0 40px 80px rgba(0,0,0,0.45)',
                transform: 'rotate(2.5deg)',
              }}
            >
              <img
                src="/img/for-parents-example.jpg"
                alt={t("Example: a parent's request with three babysitters who want to help")}
                width={250}
                height={466}
                style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 34 }}
              />
            </div>
            <figcaption className="text-white/40 text-xs text-center" style={{ marginTop: 14 }}>
              {t('Example')}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* SOS — need someone today */}
      <section className="mx-auto px-6 pb-12" style={{ maxWidth: 1000 }}>
        <SosSpotlight forSitters={false} />
      </section>

      {/* How it works */}
      <section className="mx-auto px-6 pb-12" style={{ maxWidth: 1000 }}>
        <h2 className="text-white font-bold text-2xl">{t('How it works')}</h2>
        <div className="grid gap-4 sm:grid-cols-3" style={{ marginTop: 18 }}>
          {STEPS.map((s) => (
            <div key={s.n} style={{ background: CARD, borderRadius: 18, padding: '22px 22px 24px', border: 'var(--ra-card-border)' }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  border: '3px solid transparent',
                  background: `linear-gradient(${PAGE_BG}, ${PAGE_BG}) padding-box, ${CTA_GRADIENT} border-box`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: 20,
                }}
              >
                {s.n}
              </div>
              <p className="text-white font-bold" style={{ fontSize: 19, marginTop: 14 }}>{s.title}</p>
              <p className="text-white/65" style={{ fontSize: 15, lineHeight: 1.55, marginTop: 6 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Not only babysitters */}
      <section className="mx-auto px-6 pb-12" style={{ maxWidth: 1000 }}>
        <h2 className="text-white font-bold text-2xl">{t('Not only babysitters')}</h2>
        <p className="text-white/65" style={{ marginTop: 8 }}>{t('Local family services in Amsterdam are on RaisingAmsterdam too.')}</p>
        <div className="flex flex-wrap gap-2" style={{ marginTop: 16 }}>
          {SERVICES.map((c, i) => (
            <span
              key={c}
              style={{
                borderRadius: 999,
                padding: '9px 16px',
                fontWeight: 600,
                fontSize: 15,
                color: 'white',
                background: [`${GREEN}22`, `${CYAN}22`, `${PURPLE}26`][i % 3],
                border: `1px solid ${[GREEN, CYAN, PURPLE][i % 3]}77`,
              }}
            >
              {t(c)}
            </span>
          ))}
        </div>
        <p style={{ marginTop: 14 }}>
          <Link to="/listings" style={{ color: CYAN, fontWeight: 600 }}>{t('Browse all listings →')}</Link>
        </p>
      </section>

      {/* Price */}
      <section className="mx-auto px-6 pb-16" style={{ maxWidth: 1000 }}>
        <div style={{ background: CARD, borderRadius: 22, padding: '26px 24px', border: `1px solid ${GREEN}55` }}>
          <h2 className="text-white font-bold text-2xl">{t('One payment. No subscription.')}</h2>
          <div style={{ marginTop: 14, display: 'grid', gap: 8, maxWidth: 520 }}>
            {[
              [t('Post your requests'), t('Free'), GREEN],
              [t('See who wants to help'), t('Free'), GREEN],
              [t('WhatsApp every babysitter & service'), t('{price} once', { price: MEMBERSHIP_NOW_PRICE }), CYAN],
              [t('Send an SOS when you need someone fast'), t('Included'), CYAN],
              [t('Access'), t('Lifetime'), CYAN],
            ].map(([a, b, col]) => (
              <div key={a} className="flex items-center justify-between gap-4" style={{ fontSize: 16 }}>
                <span className="text-white/80">{a}</span>
                <b style={{ color: col, whiteSpace: 'nowrap' }}>{b}</b>
              </div>
            ))}
          </div>
          <p className="text-white/45" style={{ fontSize: 13, marginTop: 12 }}>
            {t('Incl. VAT. You only pay when you want to message someone.')}
            {MEMBERSHIP_OFFER_ON && ` ${MEMBERSHIP_OFFER_LONG}`}
          </p>
          <div style={{ marginTop: 20 }}>
            <CtaButton onClick={start} small>{t('Post your free request →')}</CtaButton>
          </div>
        </div>
      </section>
    </div>
  )
}
