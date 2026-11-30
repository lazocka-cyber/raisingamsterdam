-- RaisingAmsterdam — rodina smí mít až 3 otevřené poptávky (30. 11. 2026).
-- Od 29. 11. platilo "max 1". Zdeny 30. 11.: vrátit na 3, než se rodič v appce
-- zorientuje; appka to tak i píše ("You already have 3 open requests").
-- Mění se jen číslo v pravidle pro vkládání. Funkce my_open_request_count()
-- z 29. 11. zůstává. Dá se pustit opakovaně.

drop policy if exists "Signed-in users post own requests" on public.family_requests;
create policy "Signed-in users post own requests"
  on public.family_requests for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and public.my_open_request_count() < 3
  );

-- Kontrola (jen čte): v řádku má být "my_open_request_count() < 3".
select policyname, with_check
from pg_policies
where schemaname = 'public' and cmd = 'INSERT' and tablename = 'family_requests';
