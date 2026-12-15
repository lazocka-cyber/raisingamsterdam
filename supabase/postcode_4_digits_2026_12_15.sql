-- RaisingAmsterdam: keep only the 4 digits of a Dutch postcode (15. 12. 2026).
-- Security review 15. 12.: 55 of 78 listings showed a full postcode ("1012 AB"),
-- which points to one street, next to a public photo of the sitter. Zdeny
-- agreed to trim the existing ones too (the letters are gone for good).
-- The app trims it as well (postcodeArea in src/lib/listingUtils.js); this
-- trigger also covers older app versions still cached on phones.

CREATE OR REPLACE FUNCTION public.ra_postcode_area(p text)
RETURNS text
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE
    WHEN p ~ '^\s*[0-9]{4}\s*[A-Za-z]{0,2}\s*$' THEN substring(p from '[0-9]{4}')
    ELSE p
  END
$$;

CREATE OR REPLACE FUNCTION public.ra_trim_postcode()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.postcode := public.ra_postcode_area(NEW.postcode);
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trim_postcode ON public.listings;
CREATE TRIGGER trim_postcode BEFORE INSERT OR UPDATE OF postcode ON public.listings
  FOR EACH ROW EXECUTE FUNCTION public.ra_trim_postcode();

DROP TRIGGER IF EXISTS trim_postcode ON public.sos_requests;
CREATE TRIGGER trim_postcode BEFORE INSERT OR UPDATE OF postcode ON public.sos_requests
  FOR EACH ROW EXECUTE FUNCTION public.ra_trim_postcode();

-- Trim what is already stored.
UPDATE public.listings SET postcode = public.ra_postcode_area(postcode)
  WHERE postcode IS DISTINCT FROM public.ra_postcode_area(postcode);
UPDATE public.sos_requests SET postcode = public.ra_postcode_area(postcode)
  WHERE postcode IS DISTINCT FROM public.ra_postcode_area(postcode);

-- Check (only reads). Expected: 0 full postcodes left in both tables.
SELECT
  (SELECT count(*) FROM public.listings WHERE postcode ~ '[0-9]{4}\s*[A-Za-z]{2}') AS inzeraty_cele_psc,
  (SELECT count(*) FROM public.sos_requests WHERE postcode ~ '[0-9]{4}\s*[A-Za-z]{2}') AS sos_cele_psc,
  (SELECT count(*) FROM public.listings) AS inzeratu_celkem;
