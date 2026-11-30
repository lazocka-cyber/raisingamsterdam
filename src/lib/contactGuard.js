import { t } from '../i18n'

// Free-text fields of a parent's request must not carry contact details:
// the parent unlocks WhatsApp with membership. Same rule lives in the database
// (supabase/family_requests_no_contact.sql) so it can't be bypassed via the API.
//
// Blocked: 6+ digits in a row (single space, dot, dash or bracket between
// digits is ignored, so "06 12 34 56 78" and "+31 6-1234-5678" are caught),
// "@", links, "wa.me" and the word "whatsapp".
// Allowed: "2 years", "from 8:30", "3 days a week".
// Times are taken out first (30. 11. 2026): Dutch parents write "15.30-18.30"
// and that used to count as 8 digits in a row. A phone written with dots
// ("06.12.34.56.78") is not a time and is still caught.
// The database rule: supabase/family_requests_no_contact_2026_11_30.sql.

const LONG_NUMBER = /[0-9]([ .()-]?[0-9]){5,}/
const TIME = /(^|[^0-9.:])(?:[01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])/g
const OTHER_CONTACT = /@|https?:|www\.|wa\.me|whatsapp/i

export function hasContactDetails(text) {
  if (!text) return false
  return LONG_NUMBER.test(text.replace(TIME, '$1~')) || OTHER_CONTACT.test(text)
}

export const CONTACT_ERROR = t(
  "Please don't write a phone number, email or link here. You unlock WhatsApp after a babysitter replies.",
)
