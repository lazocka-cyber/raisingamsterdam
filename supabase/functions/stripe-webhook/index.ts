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
// Po odemčení: zapíše platbu do tabulky payments (supabase/payments_table.sql)
// a pošle rodiči uvítací e-mail přes Resend (jen jednou na platbu).
//
// Tajné hodnoty (Supabase → Edge Functions → Secrets):
//   STRIPE_WEBHOOK_SECRET — vložila Zdeny 27. 11. 2026
//   RESEND_API_KEY — už existuje kvůli offer-notify; bez něj mail jen nepůjde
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

  // E-mail rodiče: ten, kterým se přihlašuje do appky; kdyby chyběl, ten ze Stripu.
  const { data: authData } = await admin.auth.admin.getUserById(userId)
  const email = authData?.user?.email ?? session.customer_details?.email ?? null

  // Zápis platby do tabulky payments. Stripe občas stejnou zprávu pošle znovu —
  // provider_ref je unikátní, takže druhý zápis se tiše přeskočí a mail nepůjde dvakrát.
  const { data: inserted, error: payErr } = await admin
    .from('payments')
    .upsert(
      {
        user_id: userId,
        email,
        amount_cents: session.amount_total ?? null,
        currency: session.currency ?? null,
        provider: 'stripe',
        provider_ref: session.id,
      },
      { onConflict: 'provider_ref', ignoreDuplicates: true },
    )
    .select('id')

  if (payErr) {
    // Členství je odemčené i tak; jen se nepovedl záznam (např. chybí tabulka).
    console.error('Zápis do payments selhal:', payErr.message)
    return json({ received: true, unlocked: true, recorded: false })
  }
  if (!inserted || inserted.length === 0) {
    console.log('Platba už zapsaná dřív, mail neposílám znovu:', session.id)
    return json({ received: true, unlocked: true, duplicate: true })
  }

  const sent = email ? await sendWelcomeEmail(email) : false
  if (sent) await admin.from('payments').update({ welcome_sent: true }).eq('id', inserted[0].id)

  return json({ received: true, unlocked: true, recorded: true, welcome_sent: sent })
})

// ---------------------------------------------------------------------------
// Uvítací e-mail po zaplacení (Resend; klíč RESEND_API_KEY už je v Secrets
// kvůli offer-notify / request-notify). Bez klíče se mail jen přeskočí.
// ---------------------------------------------------------------------------
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? ''
const SITE = 'https://raisingamsterdam.com'
const FROM = 'RaisingAmsterdam <raisingamsterdam@raisingsmall.com>'
const REPLY_TO = 'raisingamsterdam.info@gmail.com'

async function sendWelcomeEmail(to: string) {
  if (!RESEND_API_KEY) {
    console.warn('RESEND_API_KEY chybí — uvítací mail neodešel')
    return false
  }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [to],
        reply_to: REPLY_TO,
        subject: "You're a member of RaisingAmsterdam — thank you!",
        html: welcomeHtml(),
        text: welcomeText(),
      }),
    })
    if (!r.ok) console.error('Resend chyba:', r.status, await r.text())
    else console.log('Uvítací mail odeslán')
    return r.ok
  } catch (e) {
    console.error('Uvítací mail selhal:', String(e))
    return false
  }
}

const STEPS = [
  {
    title: 'Message babysitters on WhatsApp',
    text: 'Open any babysitter or local service and tap the WhatsApp button. Contact is unlocked for you now.',
    link: `${SITE}/listings`,
    cta: 'Browse babysitters',
  },
  {
    title: 'Post what you need',
    text: 'Tell us the day, the time and your area. Babysitters reply to you, and you can message them directly.',
    link: `${SITE}/families/new`,
    cta: 'Post a request',
  },
  {
    title: 'Send an SOS when it is urgent',
    text: 'Sick day, late meeting, sudden plans? An SOS pings every babysitter who has alerts on, right away.',
    link: `${SITE}/sos`,
    cta: 'See how SOS works',
  },
]

function welcomeText() {
  return (
    `Thank you, and welcome to RaisingAmsterdam!\n\n` +
    `Your membership is active. You paid once, so there is no subscription and nothing renews.\n\n` +
    STEPS.map((s, i) => `${i + 1}. ${s.title}\n${s.text}\n${s.link}`).join('\n\n') +
    `\n\nYour payment receipt is sent separately by Stripe, our payment partner, under the name Yoga Therapy Moment. ` +
    `If it hasn't reached you, simply reply to this email and we'll gladly send you a copy.\n\n` +
    `Sign in with this email address to use your membership on any phone or computer.\n` +
    `Questions? Just reply to this email.\n\n` +
    `Warmly,\nRaisingAmsterdam\n${SITE}`
  )
}

function welcomeHtml() {
  const steps = STEPS.map(
    (s, i) => `
    <tr><td style="padding:0 0 18px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td width="34" valign="top" style="padding-top:2px;">
          <div style="width:26px;height:26px;border-radius:13px;background:#34d399;color:#0b1f17;font-weight:800;font-size:14px;line-height:26px;text-align:center;">${i + 1}</div>
        </td>
        <td valign="top">
          <p style="margin:0 0 4px;font-size:16px;font-weight:700;color:#111827;">${s.title}</p>
          <p style="margin:0 0 6px;font-size:15px;line-height:1.5;color:#374151;">${s.text}</p>
          <a href="${s.link}" style="font-size:15px;font-weight:700;color:#0b7fc4;text-decoration:none;">${s.cta} &rarr;</a>
        </td>
      </tr></table>
    </td></tr>`,
  ).join('')

  return `
<div style="background:#042C53;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px 28px;">
    <p style="margin:0 0 20px;font-size:20px;font-weight:700;color:#042C53;">Raising<span style="color:#0b7fc4;">Amsterdam</span></p>
    <h1 style="margin:0 0 12px;font-size:24px;line-height:1.3;color:#111827;">Thank you, you're a member!</h1>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.5;color:#374151;">
      Your membership is active. You paid once, so there is no subscription and nothing renews.
      Here is how to get the most out of it:
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>
    <a href="${SITE}/listings"
       style="display:block;margin-top:6px;background:#34d399;color:#0b1f17;text-decoration:none;text-align:center;font-size:17px;font-weight:700;padding:16px 20px;border-radius:12px;">
      Find a babysitter now
    </a>
    <p style="margin:24px 0 0;font-size:14px;line-height:1.5;color:#374151;">
      Your payment receipt is sent separately by Stripe, our payment partner, under the name
      <strong>Yoga Therapy Moment</strong>. If it hasn't reached you, simply reply to this email
      and we'll gladly send you a copy.
    </p>
    <p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:#6b7280;">
      Sign in with this email address to use your membership on any phone or computer.
      Questions? Just reply to this email.
    </p>
  </div>
</div>`
}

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
