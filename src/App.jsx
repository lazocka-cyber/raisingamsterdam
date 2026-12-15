import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { supabase } from './lib/supabase'
import { hasParentIntent } from './lib/intent'
import { draftFromUser, loadRequestDraft } from './lib/requestDraft'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Listings from './pages/Listings.jsx'
import Guides from './pages/Guides.jsx'
import Meetups from './pages/Meetups.jsx'
import PostMeetup from './pages/PostMeetup.jsx'
import Membership from './pages/Membership.jsx'
import ListingDetail from './pages/ListingDetail.jsx'
import Reference from './pages/Reference.jsx'
import FamilyRequests from './pages/FamilyRequests.jsx'
import ForParents from './pages/ForParents.jsx'
import PostFamilyRequest from './pages/PostFamilyRequest.jsx'
import MyRequests from './pages/MyRequests.jsx'
import Dashboard from './pages/Dashboard.jsx'
import PostListing from './pages/PostListing.jsx'
import MyListings from './pages/MyListings.jsx'
import SosBoard from './pages/SosBoard.jsx'
import PostSos from './pages/PostSos.jsx'
import DeleteAccount from './pages/DeleteAccount.jsx'
import ListingGate from './components/ListingGate.jsx'
import AlertsGate from './components/AlertsGate.jsx'
import PendingRequestPublisher from './components/PendingRequestPublisher.jsx'
import { BASE, LANG, switchLang, t, tr } from './i18n/index.js'
import {
  MEMBERSHIP_STRIPE_SELLER,
  MEMBERSHIP_STRIPE_SELLER_KVK,
  MEMBERSHIP_STRIPE_SELLER_URL,
} from './lib/listingUtils.js'

// Page background — soft indigo since 29. 10. 2026 (was navy #042C53)
const PAGE_BG = '#2E2A5C'

// Handles the Supabase magic-link redirect. Two link styles:
// - new (since 1. 10. 2026): the e-mail links straight to raisingamsterdam.com
//   with ?token_hash=…&type=… — we verify it here, so people never see the
//   supabase.co address. The token is used only when the page runs, so mail
//   link scanners (Outlook) can't burn it by pre-opening the link.
// - old: Supabase appends #access_token to the URL hash.
// Once the session is established we send the user to the dashboard.
function AuthCallback() {
  const navigate = useNavigate()
  useEffect(() => {
    // Read before AuthContext clears it: parents go straight to the request form.
    const home = hasParentIntent() ? '/families/new' : '/dashboard'
    // A request saved before sign-up: PendingRequestPublisher posts it and
    // opens My requests itself — don't race it with a second redirect.
    const localDraft = Boolean(loadRequestDraft())
    const params = new URLSearchParams(window.location.search)
    const tokenHash = params.get('token_hash')
    if (tokenHash) {
      supabase.auth
        .verifyOtp({ token_hash: tokenHash, type: params.get('type') || 'email' })
        .then(({ data, error }) => {
          if (error) return navigate('/register?link=expired', { replace: true })
          if (localDraft || draftFromUser(data?.user)) return
          navigate(home, { replace: true })
        })
      return
    }
    if (window.location.hash.includes('access_token')) {
      supabase.auth.getSession().then(({ data }) => {
        if (localDraft || draftFromUser(data?.session?.user)) return
        navigate(home, { replace: true })
      })
    }
  }, [navigate])
  return null
}

const linkClass = ({ isActive }) =>
  `px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
    isActive
      ? 'bg-white/15 text-white'
      : 'text-white/70 hover:text-white hover:bg-white/10'
  }`

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) {
    return (
      <div className="px-6 py-16 text-center text-white/60">{t('Loading…')}</div>
    )
  }
  if (!user) {
    // Remember where they were heading, so signing in with the e-mail code
    // brings them back (Register.jsx reads ?next=).
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/register?for=signin&next=${next}`} replace />
  }
  return children
}

// EN / NL switch — always visible in the top bar, also on a phone.
// The choice is remembered (see src/i18n/index.js).
function LangSwitch() {
  const item = (code, label) => (
    <button
      type="button"
      lang={code}
      aria-label={label}
      aria-pressed={LANG === code}
      onClick={() => switchLang(code)}
      style={{
        padding: '5px 7px',
        borderRadius: 7,
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.4,
        border: 'none',
        cursor: LANG === code ? 'default' : 'pointer',
        background: LANG === code ? 'rgba(255,255,255,0.18)' : 'transparent',
        color: LANG === code ? 'white' : 'rgba(255,255,255,0.6)',
      }}
    >
      {code.toUpperCase()}
    </button>
  )
  // On a phone the top bar has no room for both buttons (logo + SOS + menu fill
  // a 360px screen), so it shows the current language with a small arrow;
  // tapping it opens the two choices (Zdeny, 30. 11. 2026).
  const [open, setOpen] = useState(false)
  const choice = (code, label) => (
    <button
      type="button"
      lang={code}
      role="menuitemradio"
      aria-checked={LANG === code}
      onClick={() => (LANG === code ? setOpen(false) : switchLang(code))}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: '10px 14px',
        fontSize: 15,
        fontWeight: LANG === code ? 700 : 500,
        color: 'white',
        background: LANG === code ? 'rgba(255,255,255,0.12)' : 'transparent',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        textAlign: 'left',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ width: 14, color: '#34d399' }} aria-hidden="true">{LANG === code ? '✓' : ''}</span>
      {label}
    </button>
  )
  return (
    <>
      <div className="sm:hidden" style={{ position: 'relative' }}>
        <button
          type="button"
          aria-label="Language / Taal"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            padding: '5px 6px',
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.4,
            cursor: 'pointer',
            background: open ? 'rgba(255,255,255,0.15)' : 'transparent',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.3)',
          }}
        >
          {LANG.toUpperCase()}
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 3.5l3 3 3-3" />
          </svg>
        </button>
        {open && (
          <>
            {/* tap anywhere else to close */}
            <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
            <div
              role="menu"
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 8px)',
                zIndex: 41,
                padding: 6,
                borderRadius: 12,
                background: PAGE_BG,
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
              }}
            >
              {choice('en', 'English')}
              {choice('nl', 'Nederlands')}
            </div>
          </>
        )}
      </div>
      <div
        role="group"
        aria-label="Language / Taal"
        className="hidden sm:flex"
        style={{ gap: 2, padding: 2, borderRadius: 9, border: '1px solid rgba(255,255,255,0.18)' }}
      >
        {item('en', 'English')}
        {item('nl', 'Nederlands')}
      </div>
    </>
  )
}

function NavBar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  async function handleSignOut() {
    setOpen(false)
    await signOut()
    navigate('/')
  }

  // The links shared by the desktop row and the mobile dropdown.
  const navLinks = (
    <>
      <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
        {t('Home')}
      </NavLink>
      <NavLink to="/listings" className={linkClass} onClick={() => setOpen(false)}>
        {t('Listings')}
      </NavLink>
      <NavLink to="/meetups" className={linkClass} onClick={() => setOpen(false)}>
        {t('Meet')}
      </NavLink>
      <NavLink to="/guides" className={linkClass} onClick={() => setOpen(false)}>
        {t('Guides')}
      </NavLink>
      <NavLink to="/families" className={linkClass} onClick={() => setOpen(false)}>
        {t('Families')}
      </NavLink>
      {user ? (
        <>
          <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
            {t('Dashboard')}
          </NavLink>
          <NavLink to="/my-listings" className={linkClass} onClick={() => setOpen(false)}>
            {t('My listings')}
          </NavLink>
          <NavLink to="/my-requests" className={linkClass} onClick={() => setOpen(false)}>
            {t('My requests')}
          </NavLink>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-4 py-2 rounded-md text-sm font-medium text-left text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            {t('Sign out')}
          </button>
        </>
      ) : (
        <NavLink to="/register?for=signin" className={linkClass} onClick={() => setOpen(false)}>
          {t('Sign in / Join free')}
        </NavLink>
      )}
    </>
  )

  return (
    <header
      className="border-b border-white/10"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-3 min-[370px]:px-4 min-[385px]:px-6 py-4">
        <Link
          to="/"
          className="text-white text-lg font-bold tracking-tight"
          onClick={() => setOpen(false)}
        >
          Raising<span className="text-sky-300">Amsterdam</span>
        </Link>

        <div className="flex items-center gap-1.5 min-[385px]:gap-2">
          {/* Desktop links — only where they all fit; otherwise the menu button
              takes over and the SOS button stays visible next to it. */}
          <div className={`hidden items-center gap-1 ${user ? 'xl:flex' : 'lg:flex'}`}>{navLinks}</div>

          {/* SOS — the app's most important feature, always visible (also on mobile) */}
          <NavLink
            to="/sos"
            title={t('Need a babysitter today? Send an SOS')}
            onClick={() => setOpen(false)}
            className={({ isActive }) => `sos-pill${isActive ? ' sos-pill--active' : ''}`}
          >
            <span className="sos-pill__dot" aria-hidden="true" />
            SOS
          </NavLink>

          <LangSwitch />

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`${user ? 'xl:hidden' : 'lg:hidden'} flex flex-col justify-center gap-[5px] p-2 rounded-md hover:bg-white/10 transition-colors`}
          >
            <span
              className="block h-0.5 w-6 bg-white transition-transform"
              style={open ? { transform: 'translateY(7px) rotate(45deg)' } : undefined}
            />
            <span
              className="block h-0.5 w-6 bg-white transition-opacity"
              style={open ? { opacity: 0 } : undefined}
            />
            <span
              className="block h-0.5 w-6 bg-white transition-transform"
              style={open ? { transform: 'translateY(-7px) rotate(-45deg)' } : undefined}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {open && (
        <div className={`${user ? 'xl:hidden' : 'lg:hidden'} border-t border-white/10 px-4 pb-4 pt-2`}>
          <div className="flex flex-col gap-1">{navLinks}</div>
        </div>
      )}
    </header>
  )
}

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PAGE_BG }}>
      <NavBar />
      <main className="flex-1 w-full">{children}</main>
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-6 text-center text-white/40 text-sm">
          © {new Date().getFullYear()} RaisingAmsterdam
          <span className="mx-2">·</span>
          <Link
            to="/delete-account"
            className="inline-flex items-center gap-1.5 hover:text-white/70 underline align-middle"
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
          <span className="mx-2">·</span>
          <a href="/privacy.html" className="underline hover:text-white/70 align-middle">{t('Privacy')}</a>
          <span className="mx-2">·</span>
          <a href="/terms.html" className="underline hover:text-white/70 align-middle">{t('Terms')}</a>

          <div className="mt-2">
            {tr(
              'Membership payments are handled by <0>{seller}</0> · KvK {kvk}',
              (c) => (
                <a href={MEMBERSHIP_STRIPE_SELLER_URL} className="underline hover:text-white/70">
                  {c}
                </a>
              ),
              { seller: MEMBERSHIP_STRIPE_SELLER, kvk: MEMBERSHIP_STRIPE_SELLER_KVK },
            )}
          </div>

          <div className="mt-2">
            {t('More from us:')}{' '}
            <a href="https://www.raisingsmall.com" className="underline hover:text-white/70">RaisingSmall</a>
            <span className="mx-2">·</span>
            <a href="https://mysticapatyka.com/" className="underline hover:text-white/70">Mystická Apatyka</a>
            <span className="mx-2">·</span>
            <a href="https://pottytraininggame.com/" className="underline hover:text-white/70">Potty Training Game</a>
            <span className="mx-2">·</span>
            <a href="https://toddlerbiting.com/" className="underline hover:text-white/70">Toddler Biting</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={BASE || undefined}>
      <AuthProvider>
        <AuthCallback />
        <PendingRequestPublisher />
        <Analytics />
        <ListingGate />
        <AlertsGate />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/listings/:id" element={<ListingDetail />} />
            <Route path="/reference/:listingId" element={<Reference />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/meetups" element={<Meetups />} />
            <Route
              path="/meetups/new"
              element={
                <ProtectedRoute>
                  <PostMeetup />
                </ProtectedRoute>
              }
            />
            <Route path="/sos" element={<SosBoard />} />
            <Route path="/families" element={<FamilyRequests />} />
            <Route path="/for-parents" element={<ForParents />} />
            {/* Open without an account: the form first, the account last (5. 10. 2026) */}
            <Route path="/families/new" element={<PostFamilyRequest />} />
            <Route
              path="/my-requests"
              element={
                <ProtectedRoute>
                  <MyRequests />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sos/new"
              element={
                <ProtectedRoute>
                  <PostSos />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-listings"
              element={
                <ProtectedRoute>
                  <MyListings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/post-listing"
              element={
                <ProtectedRoute>
                  <PostListing />
                </ProtectedRoute>
              }
            />
            <Route
              path="/post-listing/:id"
              element={
                <ProtectedRoute>
                  <PostListing />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  )
}
