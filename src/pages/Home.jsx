import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import LogoBall from '../components/LogoBall'
import ShareCard from '../components/ShareCard'
import { supabase } from '../lib/supabase'
import { formatPrice } from '../lib/listingUtils'
import { t, tr } from '../i18n'

const ACCENT = '#34d399'

const BLUE = '#00b8ff'

// Two front doors: parents go straight to the babysitters (no account needed),
// babysitters go to a sign-up page written only for them.
function Door({ to, title, sub, bg, color }) {
  return (
    <Link
      to={to}
      className="home-door"
      style={{ background: bg, color }}
    >
      <span>
        <span className="home-door__title">{title}</span>
        <span className="home-door__sub">{sub}</span>
      </span>
      <span className="home-door__arrow" aria-hidden="true">→</span>
    </Link>
  )
}

function SitterCard({ listing }) {
  const meta = [listing.location, formatPrice(listing.price)].filter(Boolean).join(' · ')
  return (
    <Link to={`/listings/${listing.id}`} className="home-sitter">
      <span className="home-sitter__photo">
        {listing.photo_url ? (
          <img src={listing.photo_url} alt="" />
        ) : (
          <span aria-hidden="true">{(listing.title || 'B').trim().charAt(0).toUpperCase()}</span>
        )}
      </span>
      <span style={{ minWidth: 0 }}>
        <span className="home-sitter__name">{listing.title}</span>
        {meta && <span className="home-sitter__meta">{meta}</span>}
      </span>
    </Link>
  )
}

export default function Home() {
  const [sitters, setSitters] = useState([])

  useEffect(() => {
    let cancelled = false
    async function load() {
      const { data, error } = await supabase
        .from('listings')
        .select('id, title, price, location, photo_url, created_at')
        .eq('category', 'babysitter')
        .order('created_at', { ascending: false })
      if (cancelled || error || !data) return
      // Faces first: babysitters with a photo, newest on top.
      const withPhoto = data.filter((l) => l.photo_url)
      const rest = data.filter((l) => !l.photo_url)
      setSitters([...withPhoto, ...rest].slice(0, 3))
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="w-full">
      <section className="w-full px-6 pt-6 pb-12 sm:pt-14">
        <div className="mx-auto w-full max-w-xl">
          <div className="flex items-center gap-4">
            <div className="home-logo">
              <LogoBall size={84} />
            </div>
            <h1 className="text-[31px] leading-[1.12] sm:text-5xl font-extrabold text-white tracking-tight">
              {tr('Babysitters in <0>Amsterdam</0>', (c) => <span style={{ color: '#60d0ff' }}>{c}</span>)}
            </h1>
          </div>
          <p className="mt-3 text-[17px] sm:text-xl text-white/75 leading-snug">
            {t('English-speaking babysitters for international families. You message them on WhatsApp.')}
          </p>

          <Door
            to="/listings?cat=babysitter"
            title={t('I need a babysitter')}
            sub={t('See babysitters · free to look')}
            bg={BLUE}
            color="#06243f"
          />
          <Door
            to="/register?for=sitter"
            title={t('I am a babysitter')}
            sub={t('Get found by families · always free')}
            bg={ACCENT}
            color="#06301f"
          />

          {/* SOS, on the first screen: same background as the page, orange waves leave the button */}
          <div className="home-sos">
            <span>
              <span className="home-sos__title">{t('Need a babysitter today?')}</span>
              <span className="home-sos__sub">{t('Babysitters get a ping on their phone')}</span>
            </span>
            <Link to="/sos/new" className="home-sos__btn">
              {t('Send SOS')}
            </Link>
          </div>

          <ShareCard />

          {/* fixed room for the three cards, so the page does not jump when they arrive */}
          <div className="home-sitters">
          {sitters.length > 0 && (
            <>
              <h2 className="home-label">{t('Babysitters on RaisingAmsterdam')}</h2>
              {sitters.map((l) => (
                <SitterCard key={l.id} listing={l} />
              ))}
              <Link to="/listings?cat=babysitter" className="home-all">
                {t('See all babysitters →')}
              </Link>
            </>
          )}
          </div>
        </div>
      </section>
    </div>
  )
}
