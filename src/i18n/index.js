// Languages of the interface (since 30. 11. 2026): English and Dutch.
//
// How it works:
// - The language comes from the address: /nl/... is Dutch, everything else is
//   English. App.jsx gives the router the matching basename, so every existing
//   <Link> and navigate() stays inside the chosen language without changes.
// - Texts are written in English in the code and wrapped in t('English text').
//   Dutch lives in ./nl.js, keyed by that same English text. A text without a
//   Dutch entry simply shows in English.
// - Only the INTERFACE is translated. What people wrote themselves (listings,
//   requests, notes) is never translated, and the values stored in the database
//   (days, age groups, categories) stay English: t() is used only to DISPLAY them.
// - The name RaisingAmsterdam is never translated.
import { createElement, Fragment } from 'react'
import nl from './nl.js'

const STORAGE_KEY = 'ra_lang'
const hasWindow = typeof window !== 'undefined'

export const LANG = hasWindow && /^\/nl(\/|$)/.test(window.location.pathname) ? 'nl' : 'en'
// Router basename and prefix for plain <a href> links into the app.
export const BASE = LANG === 'nl' ? '/nl' : ''

const dict = LANG === 'nl' ? nl : null

function fill(text, vars) {
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match))
}

// t('Hello {name}', { name }) → the text in the current language.
export function t(en, vars) {
  if (typeof en !== 'string') return en
  return fill(dict?.[en] ?? en, vars)
}

// Text with bold parts or links inside: t-rich.
// tr('Tap <0>Share</0> then <1>Add</1>', (c) => <b>{c}</b>, (c) => <b>{c}</b>)
// Variables go last as a plain object: tr('…{price}…', fn, { price }).
export function tr(en, ...rest) {
  const vars = rest.length && typeof rest[rest.length - 1] === 'object' ? rest.pop() : null
  const text = t(en, vars)
  const parts = []
  const pattern = /<(\d)>(.*?)<\/\1>/gs
  let last = 0
  let match
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const render = rest[Number(match[1])]
    parts.push(
      createElement(Fragment, { key: parts.length }, render ? render(match[2]) : match[2]),
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function readStored() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function store(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Private mode / blocked storage: the address still carries the language.
  }
}

// The same page in the other language (used by the EN / NL switch).
export function pathInLang(lang) {
  const { pathname, search, hash } = window.location
  const bare = pathname.replace(/^\/nl(?=\/|$)/, '') || '/'
  return `${lang === 'nl' ? '/nl' : ''}${bare}`.replace(/^$/, '/') + search + hash
}

export function switchLang(lang) {
  if (lang === LANG) return
  store(lang)
  window.location.assign(pathInLang(lang))
}

// Runs once before the app renders. Returns true when the browser is being
// sent to the Dutch address (the caller then skips rendering).
// - Someone who chose Dutch and arrives on an English address (sign-in link
//   from an e-mail, return from the payment page, an old bookmark) goes to the
//   same page in Dutch. Query and hash are kept, so sign-in tokens survive.
// - There is deliberately NO switching by browser language: until the whole
//   app is translated, English stays the default for everyone.
export function applyStoredLang() {
  if (!hasWindow) return false
  document.documentElement.lang = LANG
  const stored = readStored()
  if (LANG === 'nl') {
    if (!stored) store('nl')
    return false
  }
  if (stored === 'nl') {
    window.location.replace(pathInLang('nl'))
    return true
  }
  return false
}
