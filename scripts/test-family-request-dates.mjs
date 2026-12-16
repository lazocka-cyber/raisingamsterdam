// Run: node scripts/test-family-request-dates.mjs
// Add --sql for a read-only PostgreSQL test of the actual CHECK expression.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { hasContactDetails } from '../src/lib/contactGuard.js'

const allowed = [
  null, '', 'Oost', 'Amsterdam 1091', '2 years', '3 days a week',
  'Saturday 19-12-2026', '19.12.2026', '2026-12-19', '19/12/2026',
  '3-1-2027', '3.1.2027', '3/1/2027', 'Op 09-01-2027 om 9.30 uur.',
  '29-02-2028', '2028-02-29', '29.2.2000', '30-04-2027', '31-10-2026',
  'Saturday (19-12-2026).', 'Zaterdag 19.12.2026, 15.30-18.30 uur',
  '19-12-2026 18:30-21:30', '2026-12-19 18.30-21.30',
  '19-12-2026 en 20.12.2026', '19.12.2026-20.12.2026', '19-12-2026 20-12-2026',
  '19-12-2026 - 20-12-2026', '19-12-2026, 20-12-2026', '8.30-12.30 14.00-17.00',
  'One toddler, bedtime at 19:30. English or Dutch.', '19-12-2026, 2 kids',
]
const blocked = [
  '0612345678', '06 12 34 56 78', '+31 6-1234-5678', '06.12.34.56.78',
  '06 1234 5678 na 18.30', '123456', '19122026', '19-12-26', '19.12-2026',
  '31-04-2026', '29.02.2026', '2026-02-29', '00-12-2026', '12-13-2026',
  '06.12.20.26.34', '06.12.2026.34', '06-12-2026 34', '06-12-2026-34', '06 12-10-2026', '0619-12-2026', '+31-12-2026',
  '19-12-2026 06 1234 5678', '06 1234 5678 on 19.12.2026',
  '19-12-2026 18:30-21:30 +31 6 1234 5678', '2026-12-19 user@example.org',
  'user@example.org', 'www.example.org', '19-12-2026 https://example.org',
  'wa.me/31612345678', 'WhatsApp me on 19.12.2026', '19-12-2026 123456',
]
const cases = [...allowed.map(s => [s, false]), ...blocked.map(s => [s, true])]
for (const [s, expected] of cases) assert.equal(hasContactDetails(s), expected, String(s))

if (process.argv.includes('--sql')) {
  const sql = readFileSync(new URL('../supabase/family_requests_dates_2026_12_16.sql', import.meta.url), 'utf8')
  const rows = cases.map(([s, b], i) => '(' + [i, s === null ? 'NULL' : "'" + s.replaceAll("'", "''") + "'", b].join(',') + ')')
  const checks = [...sql.matchAll(/CHECK \(([\s\S]*?)\) NOT VALID/g)].map(m => m[1])
  assert.equal(checks.length, 2)
  console.log(`WITH samples(id, input, blocked) AS (VALUES ${rows.join(',\n')}),
  tested AS (SELECT id, blocked, coalesce((${checks[0]}), true) AS note_ok,
    coalesce((${checks[1]}), true) AS area_ok FROM (SELECT *, input AS note, input AS area FROM samples) v)
  SELECT count(*) n, count(*) filter(where note_ok = blocked) note_failures,
    count(*) filter(where area_ok = blocked) area_failures,
    array_agg(id) filter(where note_ok = blocked or area_ok = blocked) failed_ids FROM tested;`)
} else {
  console.log(cases.length + ' contact and date checks passed')
}
