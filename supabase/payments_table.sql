-- RaisingAmsterdam — tabulka plateb (27. 11. 2026)
-- Spustit JEDNOU v Supabase → SQL Editor.
-- Každá platba za členství se sem zapíše (zatím Stripe přes funkci stripe-webhook).
-- Zdeny ji uvidí v Table Editor → payments. Appka (prohlížeč) do ní nevidí ani nezapíše,
-- zapisuje jen server (service_role) — proto RLS zapnuté a žádná pravidla pro uživatele.

create table if not exists public.payments (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  user_id       uuid references auth.users(id) on delete set null,
  email         text,
  amount_cents  integer,
  currency      text,
  provider      text not null default 'stripe',
  provider_ref  text not null unique,  -- Stripe checkout session id (cs_…); brání dvojímu zápisu
  welcome_sent  boolean not null default false
);

alter table public.payments enable row level security;
revoke all on public.payments from anon, authenticated;

create index if not exists payments_created_at_idx on public.payments (created_at desc);
