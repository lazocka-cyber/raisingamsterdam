// RaisingAmsterdam — stripe-webhook Edge Function
// Odemkne rodiči členství, když zaplatí přes Stripe (odkaz na platbu od Lucky).
//
// Jak to jde:
//   1. Appka pošle rodiče na Stripe odkaz s ?client_reference_id=<id rodiče>.
//   2. Rodič zaplatí (iDEAL, karta, Apple Pay…).
//   3. Stripe zavolá tuhle funkci s událostí checkout.session.completed.
//   4. Funkce ověří podpis Stripu (klíč STRIPE_WEBHOOK_SECRET, začíná whsec_)
//      a zapíše rodiči is_member = true přes service_role
//      (sloupec is_member je pro běžné uživatele zamčený, jinou cestou nejde).
//
// Ochrana: bez platného podpisu od Stripu funkce nic neudělá. Podpis se
// počítá z tajného klíče, který zná jen Stripe a Supabase.
// Platby bez client_reference_id (např. Lucčiny jógové platby na stejném
// Stripe účtu) funkce jen přeskočí.
//
// Tajné hodnoty (Supabase → Edge Functions → Secrets):
//   STRIPE_WEBHOOK_SECRET — vložila Zdeny 27. 11. 2026
// SUPABASE_URL a SUPABASE_SERVICE_ROLE_KEY dodá Supabase sám.
//
// "Verify JWT" musí být u této funkce VYPNUTÉ (volá ji Stripe, ne přihlášený člověk).

import { createClient } from 'npm:@supabase/supabase-js@2'

const WEBHOOK_SECRET = Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? ''
// Stripe podpis platí 5 minut — starší zprávy odmítneme (ochrana proti přehrání).
const TOLERANCE_SECONDS = 300
// Nejnižší cena členství (15 € pro prvních 100 rodin) v centech.
const MIN_AMOUNT_CENTS = 1500
const UUID_RE =/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

Deno.serve(async (req) => {
  if (req.method !== 'POST') return text('Method not allowed', 405)
  if (!WEBHOOK_SECRET) {
    console.error('STRIPE_WEBHOOK_SECRET chybí v Secrets')
    return text('Server not configured', 500)
  }

  // Podpis se počítá ze SUROVÉHO textu zprávy, proto nejdřív text, pak JSON.
  const payload = await req.text()
  const sigHeader = req.headers.get('stripe-signature') ?? ''
  const valid = await verifyStripeSignature(payload, sigHeader, WEBHOOK_SECRET)
  if (!valid) {
    console.warn('Neplatný podpis Stripe — zpráva odmítnuta')
    return text('Invalid signature', 400)
  }

  let event: any
  try {
    event = JSON.parse(payload)
  } catch {
    return text('Bad JSON', 400)
  }

  // checkout.session.completed = platba hotová (karta, iDEAL, Apple Pay).
  // async_payment_succeeded = platba, která se dokončí později (kdyby se zapnula).
  const type = event?.type
  if (type !== 'checkout.session.completed' && type !== 'checkout.session.async_payment_succeeded') {
    return json({ received: true, ignored: type })
  }

  const session = event.data?.object ?? {}
  if (session.payment_status !== 'paid') {
    // Např. platba čeká na banku — přijde ještě async_payment_succeeded.
    console.log('Platba zatím nezaplacená, čekáme:', session.id, session.payment_status)
    return json({ received: true, pending: true })
  }

  const userId = session.client_reference_id
  if (!userId || !UUID_RE.test(userId)) {
    // Platba odjinud (ne z appky) — nic neodemykáme.
    console.log('Platba bez rodiče z appky, přeskočeno:', session.id, session.payment_link)
    return json({ received: true, skipped: 'no client_reference_id' })
  }

  // Na Lucčině účtu jsou i jiné (třeba levnější) odkazy. Aby si nikdo neodemkl
  // členství levnějším odkazem s přidaným client_reference_id, chceme aspoň 15 € v eurech.
  if (session.currency !== 'eur' || (session.amount_total ?? 0) < MIN_AMOUNT_CENTS) {
    console.warn('Platba s client_reference_id, ale nízká částka — neodemčeno:', session.id, session.amount_total, session.currency, session.payment_link)
    return json({ received: true, skipped: 'amount too low' })
  }

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )
  const { data, error } = await admin
    .from('profiles')
    .update({ is_member: true })
    .eq('id', userId)
    .select('id')

  if (error) {
    console.error('Zápis is_member selhal:', userId, error.message)
    // 500 → Stripe to během dalších hodin zkusí znovu.
    return text('DB error', 500)
  }
  if (!data || data.length === 0) {
    console.error('Rodič s tímto id neexistuje:', userId, session.id, session.customer_details?.email)
    return json({ received: true, warning: 'profile not found' })
  }

  console.log('Členství odemčeno přes Stripe:', userId, session.id, session.amount_total, session.currency)
  return json({ received: true, unlocked: true })
})

// Ověření podpisu podle Stripe: hlavička "t=<čas>,v1=<podpis>[,v1=…]",
// podpis = HMAC-SHA256(klíč, "<čas>.<surový text>") v hex.
async function verifyStripeSignature(payload: string, header: string, secret: string) {
  const parts = header.split(',').map((p) => p.trim().split('='))
  const timestamp = parts.find(([k]) => k === 't')?.[1]
  const signatures = parts.filter(([k]) => k === 'v1').map(([, v]) => v)
  if (!timestamp || signatures.length === 0) return false

  const age = Math.abs(Date.now() / 1000 - Number(timestamp))
  if (!Number.isFinite(age) || age > TOLERANCE_SECONDS) return false

  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${timestamp}.${payload}`))
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('')
  return signatures.some((sig) => safeEqual(sig, expected))
}

// Porovnání bez úniku času (nevyzradí, kolik znaků sedí).
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function text(body: string, status: number) {
  return new Response(body, { status })
}
