-- RaisingAmsterdam — kdo z majitelů inzerátu má zapnutá upozornění.
-- Appka podle toho ukáže u inzerátu štítek "🔔 Alerts on" a řadí takové
-- inzeráty výš. Vrací JEN id uživatelů, kteří mají inzerát a zároveň aspoň
-- jedno zapnuté zařízení. Nic dalšího z tabulky push_subscriptions (adresy
-- zařízení, klíče) ven nejde — ta zůstává zamčená jako dosud.
--
-- Spustit v Supabase SQL editoru. Skript jde pustit opakovaně.
-- Dokud nepoběží, appka funguje normálně, jen štítek a řazení se neukážou.

CREATE OR REPLACE FUNCTION public.listing_owners_with_alerts()
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT DISTINCT l.user_id
  FROM public.listings l
  JOIN public.push_subscriptions p ON p.user_id = l.user_id
  WHERE l.user_id IS NOT NULL
$$;

REVOKE ALL ON FUNCTION public.listing_owners_with_alerts() FROM public;
GRANT EXECUTE ON FUNCTION public.listing_owners_with_alerts() TO anon, authenticated;
