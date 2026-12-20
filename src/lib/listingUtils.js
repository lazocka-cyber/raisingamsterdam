// Shared listing helpers — used by Listings.jsx and ListingDetail.jsx.

import { supabase } from './supabase'
import { t } from '../i18n'

// Explicit list of listing columns the app reads — deliberately EXCLUDES `phone`.
// The phone number is private and is fetched on demand via the get_listing_contact
// RPC (members / the owner only), never sent in the public listing rows.
// Privacy (security review 15. 12. 2026): a full Dutch postcode ("1012 AB")
// points to one street, so only the 4 digits are stored and shown. The
// database trims it too (supabase/postcode_4_digits_2026_12_15.sql).
export function postcodeArea(value) {
  const s = (value ?? '').trim()
  const m = s.match(/^(\d{4})\s*[A-Za-z]{0,2}$/)
  return m ? m[1] : s
}

export const LISTING_COLUMNS =
  'id, user_id, title, description, category, price, location, contact_email, created_at, postcode, languages, experience_years, availability, age_groups, photo_url'

// Fetch a listing's WhatsApp number securely and open the chat.
// The database function returns the number only to a paying member (or the
// listing's owner); everyone else gets an error and a friendly nudge.
//
// Safari on iPhone blocks a window opened AFTER waiting for the database, so
// the tab is opened first, right inside the tap, and pointed at WhatsApp once
// the number arrives (30. 11. 2026). If even that tab is blocked, WhatsApp
// opens in this tab instead — the member always gets there.
export async function openListingContact(listingId) {
  const tab = window.open('', '_blank')
  const { data, error } = await supabase.rpc('get_listing_contact', {
    p_listing_id: listingId,
  })
  if (error || !data) {
    tab?.close()
    alert(
      error
        ? t('Unlocking contact is for members. Please activate your membership first.')
        : t('This listing has no contact number yet.'),
    )
    return
  }
  const url = `https://wa.me/${waNumber(data)}`
  if (tab) {
    tab.opener = null
    tab.location.href = url
  } else {
    window.location.href = url
  }
}

// Category badge colours (match the form's section accent colours).
export const BADGE = {
  babysitter: { label: t('Babysitter'), color: '#a78bfa' },
  services: { label: t('Services'), color: '#60d0ff' },
  community: { label: t('Community'), color: '#f97316' },
}

// Map of stored experience_years value → human label (mirrors PostListing).
export const EXPERIENCE_LABELS = {
  0: t('Less than 1 year'),
  1: t('1-2 years'),
  3: t('3-5 years'),
  5: t('5+ years'),
}

// Prefix € when the price is a bare number ("18" → "€18"); otherwise show
// the value as-is ("Free", "negotiable", "€12/hour").
export function formatPrice(price) {
  if (price == null) return ''
  const value = String(price).trim()
  // The "price to be agreed" option is stored in English; show it translated.
  if (value === 'To be agreed with the parents') return t(value)
  return /^\d+(\.\d+)?$/.test(value) ? `€${value}` : value
}

// Normalize a stored number for a wa.me link: strip spaces/dashes,
// replace a leading 0 with 31 (Dutch), and drop the + on + numbers.
export function waNumber(phone) {
  const n = String(phone).replace(/[\s-]/g, '')
  if (n.startsWith('+')) return n.slice(1)
  if (n.startsWith('0')) return `31${n.slice(1)}`
  return n
}

// Options shared by the listing form and family requests (same wording, so a
// request "Weekends" matches a sitter's "Weekends").
// These English strings are what the database stores, filters by and what goes
// into e-mails: never translate them here, only when showing them — t(option).
export const AVAILABILITY_OPTIONS = [
  'Monday-Friday mornings',
  'Monday-Friday afternoons',
  'Monday-Friday evenings',
  'Weekends',
  'Flexible / on-call',
  'Overnight stays',
]
export const AGE_GROUP_OPTIONS = ['0-1 year', '1-2 years', '2-4 years', '4-6 years', '6-12 years']

// "today", "yesterday", "3 days ago"
export function daysAgo(value) {
  if (!value) return ''
  const days = Math.floor((Date.now() - new Date(value).getTime()) / 86400000)
  if (days <= 0) return t('today')
  if (days === 1) return t('yesterday')
  return t('{n} days ago', { n: days })
}

// Membership price as the parent pays it in the Netherlands (incl. 21 % VAT).
// Gumroad shows prices BEFORE VAT, so the Gumroad base price is €20.62 —
// keep the two in sync (checked on the real checkout 3. 10. 2026).
export const MEMBERSHIP_PRICE = '€24.95'
export const MEMBERSHIP_BUY_URL = 'https://peuterpraktisch.gumroad.com/l/raisingamsterdam'
// Sleva pro prvních 100 rodin (Gumroad kód FIRST100): základ €12.40 + 21 % DPH = €15.
// Až se kód vyčerpá nebo zruší, nastav MEMBERSHIP_DISCOUNT_URL na null a řádek se slevou zmizí.
export const MEMBERSHIP_DISCOUNT_URL = 'https://peuterpraktisch.gumroad.com/l/raisingamsterdam/FIRST100'
export const MEMBERSHIP_DISCOUNT_PRICE = '€15'
// Hlavní placení od 27. 11. 2026: Stripe odkaz (účet Lucky, iDEAL/karta/Apple Pay).
// Appka k odkazu přidá ?client_reference_id=<id rodiče>; Edge funkce stripe-webhook
// pak rodiči sama zapíše is_member. Po platbě Stripe vrací na /membership?paid=1.
// Prvních 100 plateb hlídá Lucka ručně; pak se tu změní odkaz a cena.
export const MEMBERSHIP_STRIPE_URL = 'https://buy.stripe.com/00w7sL4pl31d6MC6a24ZG03'
export const MEMBERSHIP_STRIPE_PRICE = '€15'
// Název, který rodič uvidí na platební stránce a na výpisu z banky.
export const MEMBERSHIP_STRIPE_SELLER = 'Yoga Therapy Moment'
// KvK prodejce (Lucka), ukazuje se v patičce. Povinný údaj u placeného webu v NL.
export const MEMBERSHIP_STRIPE_SELLER_KVK = '66686024'
export const MEMBERSHIP_STRIPE_SELLER_URL = 'https://yogatherapymoment.com/'

// Sleva pro prvních 100 rodin, bez názvu měsíce (Zdeny 21. 12. 2026) (prvních 100 platících rodin, pak zpět na MEMBERSHIP_PRICE).
// Všude, kde appka ukazuje cenu, bere ji odsud. Až sleva skončí: MEMBERSHIP_STRIPE_URL
// přepnout na odkaz s plnou cenou a MEMBERSHIP_OFFER_ON nastavit na false.
export const MEMBERSHIP_OFFER_ON = Boolean(MEMBERSHIP_STRIPE_URL)
export const MEMBERSHIP_NOW_PRICE = MEMBERSHIP_OFFER_ON ? MEMBERSHIP_STRIPE_PRICE : MEMBERSHIP_PRICE
export const MEMBERSHIP_OFFER_SHORT = t('First 100 families, then {price}', { price: MEMBERSHIP_PRICE })
export const MEMBERSHIP_OFFER_LONG = t('Offer for the first 100 families. After that {price}.', { price: MEMBERSHIP_PRICE })

export function stripeCheckoutUrl(userId) {
  if (!MEMBERSHIP_STRIPE_URL || !userId) return null
  return `${MEMBERSHIP_STRIPE_URL}?client_reference_id=${encodeURIComponent(userId)}`
}
