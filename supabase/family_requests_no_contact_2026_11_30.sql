-- RaisingAmsterdam — poptávka rodiče: časy psané s tečkou už nejsou "telefon".
-- (30. 11. 2026) Dřív pravidlo odmítlo "van 15.30-18.30 uur" nebo "8.30-12.30",
-- protože v tom vidělo 6+ číslic za sebou. Nizozemci tak časy píšou běžně.
--
-- Nově se z textu nejdřív vyjmou časy (h.mm, hh.mm, h:mm, hh:mm) a teprve pak
-- se hledá 6+ číslic za sebou. Telefon psaný s tečkami (06.12.34.56.78) se za
-- čas nepovažuje a dál neprojde. Stejné pravidlo: src/lib/contactGuard.js.
--
-- Spusť v Supabase → SQL Editor. Dá se pustit opakovaně.
-- NOT VALID = kontroluje jen NOVÉ a upravené řádky, staré nechává být.

ALTER TABLE public.family_requests DROP CONSTRAINT IF EXISTS family_requests_note_no_contact;
ALTER TABLE public.family_requests
  ADD CONSTRAINT family_requests_note_no_contact
  CHECK (
    note IS NULL OR (
      regexp_replace(note, '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g')
        !~ '[0-9]([ .()-]?[0-9]){5,}'
      AND note !~* '@|https?:|www\.|wa\.me|whatsapp'
    )
  ) NOT VALID;

ALTER TABLE public.family_requests DROP CONSTRAINT IF EXISTS family_requests_area_no_contact;
ALTER TABLE public.family_requests
  ADD CONSTRAINT family_requests_area_no_contact
  CHECK (
    regexp_replace(area, '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g')
      !~ '[0-9]([ .()-]?[0-9]){5,}'
    AND area !~* '@|https?:|www\.|wa\.me|whatsapp'
  ) NOT VALID;

-- Kontrola: má vrátit jeden řádek  t | t | f | f
-- (časy projdou, telefony ne).
SELECT
  regexp_replace('van 15.30-18.30 uur', '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g') !~ '[0-9]([ .()-]?[0-9]){5,}' AS cas_s_teckou,
  regexp_replace('ma 8.30-12.30 14.00-17.00', '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g') !~ '[0-9]([ .()-]?[0-9]){5,}' AS vic_casu,
  regexp_replace('06.12.34.56.78', '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g') !~ '[0-9]([ .()-]?[0-9]){5,}' AS telefon_s_teckami,
  regexp_replace('06 1234 5678 na 18.30', '(^|[^0-9.:])([01]?[0-9]|2[0-3])[.:][0-5][0-9](?![.:]?[0-9])', '\1~', 'g') !~ '[0-9]([ .()-]?[0-9]){5,}' AS telefon_a_cas;
