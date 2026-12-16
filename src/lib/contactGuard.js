import { t } from '../i18n/index.js'

// Keep in sync with supabase/family_requests_dates_2026_12_16.sql.
// Only mask times and complete calendar dates for the number check. Never
// change the original message or skip the other contact checks.
const LONG_NUMBER = /[0-9]([ .()-]?[0-9]){5,}/
const TIME = /(^|[^0-9.:])(?:[01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9]|-[0-9]{4})/g
const OTHER_CONTACT = /@|https?:|www\.|wa\.me|whatsapp/i

// D-M-YYYY, D.M.YYYY, D/M/YYYY or ISO YYYY-MM-DD. A four-digit year
// in 2000–2099 avoids treating short phone groups as dates.
const MONTH = '(?:0?[1-9]|1[0-2])'
const LONG_MONTH = '(?:0?[13578]|1[02])'
const NOT_FEB = '(?:0?[13456789]|1[0-2])'
const YEAR = '20[0-9]{2}'
const LEAP = '20(?:[02468][048]|[13579][26])'
const dates = [
  ['(?:0?[1-9]|1[0-9]|2[0-8])', MONTH, YEAR],
  ['(?:29|30)', NOT_FEB, YEAR],
  ['31', LONG_MONTH, YEAR],
  ['29', '0?2', LEAP],
]
const calendar = dates.flatMap(([day, month, year]) => [
  ...['-', '[.]', '/'].map(sep => [day, month, year].join(sep)),
  [year, month, day].join('-'),
]).join('|')

// A range can have two complete dates without whitespace around the dash.
// Keep any preceding punctuation. Do not mask a date inside a longer
// number such as 06-12-2026-34 or 06 12-10-2026. No lookbehind on iOS.
const DATE = new RegExp(
  '(^|[^0-9+ .()/-]|(?:^|[^0-9+])[ .()/-])' +
    `(?:${calendar})(?:[ -](?:${calendar}))*(?![ .()/-]?[0-9])`,
  'g',
)

export function hasContactDetails(text) {
  if (!text) return false
  if (OTHER_CONTACT.test(text)) return true
  const numbers = text.replace(TIME, '$1~').replace(DATE, '$1~')
  return LONG_NUMBER.test(numbers)
}

export const CONTACT_ERROR = t(
  "Please don't write a phone number, email or link here. You unlock WhatsApp after a babysitter replies.",
)
