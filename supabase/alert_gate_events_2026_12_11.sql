-- Počítadlo výzvy k upozornění (AlertsGate), 11. 12. 2026
-- Každý řádek = jedna událost na výzvě: kdo ji viděl a co udělal.
-- Události: shown | enabled | failed | blocked | skipped | signed_out
-- Zařízení: ios-browser | ios-app | android | desktop
-- Jen přidává novou tabulku, na stávající data nesahá.

CREATE TABLE IF NOT EXISTS public.alert_gate_events (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  event      TEXT NOT NULL CHECK (event IN ('shown','enabled','failed','blocked','skipped','signed_out')),
  device     TEXT NOT NULL CHECK (device IN ('ios-browser','ios-app','android','desktop')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS alert_gate_events_created_idx
  ON public.alert_gate_events (created_at);

ALTER TABLE public.alert_gate_events ENABLE ROW LEVEL SECURITY;

-- Přihlášený člověk smí zapsat jen vlastní událost. Číst nesmí nikdo z appky,
-- čísla se čtou jen v Supabase dashboardu.
DROP POLICY IF EXISTS "own gate events insert" ON public.alert_gate_events;
CREATE POLICY "own gate events insert" ON public.alert_gate_events
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

REVOKE ALL ON public.alert_gate_events FROM anon, authenticated;
GRANT INSERT (event, device) ON public.alert_gate_events TO authenticated;

-- Přehled: kolik různých lidí udělalo co, podle zařízení.
--   SELECT device, event, count(DISTINCT user_id) AS lidi, count(*) AS udalosti
--   FROM public.alert_gate_events
--   WHERE created_at > now() - interval '7 days'
--   GROUP BY 1, 2 ORDER BY 1, 2;
