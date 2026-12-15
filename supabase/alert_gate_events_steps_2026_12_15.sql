-- Počítadlo výzvy k upozornění: měření každého kroku, 15. 12. 2026
-- Nové události:
--   app_opened  = appka otevřená z ikony na ploše (i nepřihlášená, pak bez user_id)
--   tapped      = chůva ťukla na tlačítko „Turn on alerts“ na výzvě
-- Na stávající řádky nesahá, jen povolí nové hodnoty a zápis bez přihlášení.

ALTER TABLE public.alert_gate_events ALTER COLUMN user_id DROP NOT NULL;

ALTER TABLE public.alert_gate_events DROP CONSTRAINT IF EXISTS alert_gate_events_event_check;
ALTER TABLE public.alert_gate_events ADD CONSTRAINT alert_gate_events_event_check
  CHECK (event IN ('shown','enabled','failed','blocked','skipped','signed_out','tapped','app_opened'));

-- Nepřihlášený smí zapsat jen „appka otevřená z ikony“, a to bez uživatele.
DROP POLICY IF EXISTS "anon app opened insert" ON public.alert_gate_events;
CREATE POLICY "anon app opened insert" ON public.alert_gate_events
  FOR INSERT TO anon
  WITH CHECK (user_id IS NULL AND event = 'app_opened');

GRANT INSERT (event, device) ON public.alert_gate_events TO anon;

-- Kontrola po spuštění:
SELECT
  (SELECT is_nullable FROM information_schema.columns
     WHERE table_schema='public' AND table_name='alert_gate_events' AND column_name='user_id') AS user_id_muze_byt_prazdne,
  (SELECT pg_get_constraintdef(oid) FROM pg_constraint WHERE conname='alert_gate_events_event_check') AS povolene_udalosti,
  (SELECT count(*) FROM pg_policies WHERE tablename='alert_gate_events') AS pocet_pravidel;

-- Přehled po týdnu (kde chůvy odpadají):
--   SELECT device, event, count(DISTINCT user_id) AS lidi, count(*) AS krat
--   FROM public.alert_gate_events
--   WHERE created_at > '2026-12-16'
--   GROUP BY 1, 2 ORDER BY 1, 2;
