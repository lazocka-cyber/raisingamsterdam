-- RaisingAmsterdam: SOS phone only for babysitters and services (15. 12. 2026).
-- Security review 15. 12.: get_sos_contact gave the parent's WhatsApp number to
-- anyone with ANY listing, incl. a free "community" listing. Zdeny chose:
-- only a listing in the category babysitter or services (or the SOS author).
-- The SOS board already says "Only babysitters and services with a listing can
-- contact families", so the page needs no change.

CREATE OR REPLACE FUNCTION public.get_sos_contact(p_sos_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_phone text;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'NOT_SIGNED_IN';
  END IF;
  IF NOT EXISTS (
       SELECT 1 FROM public.listings
       WHERE user_id = auth.uid() AND category IN ('babysitter', 'services')
     )
     AND NOT EXISTS (SELECT 1 FROM public.sos_requests WHERE id = p_sos_id AND user_id = auth.uid()) THEN
    RAISE EXCEPTION 'NEEDS_LISTING';
  END IF;
  SELECT phone INTO v_phone
  FROM public.sos_requests
  WHERE id = p_sos_id AND status = 'open' AND expires_at > NOW();
  RETURN v_phone;
END;
$$;
REVOKE ALL ON FUNCTION public.get_sos_contact(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_sos_contact(uuid) TO authenticated;

-- Check (only reads). Expected: the function body contains "babysitter".
-- SELECT position('babysitter' in prosrc) > 0 AS jen_chuvy_a_sluzby
-- FROM pg_proc WHERE proname = 'get_sos_contact';
