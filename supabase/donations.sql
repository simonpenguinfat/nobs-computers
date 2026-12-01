-- Bytecycle donor credit log.
-- Security model: ADMINS (role = 'builder') can read; anyone may add a record for themselves; nobody else can read.
-- Run this once in the Supabase SQL editor. Safe to re-run.
--
-- Requires public.is_builder() (already defined by supabase/fix-decline-order.sql).

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  parts text,
  note text,
  created_at timestamptz not null default now()
);

alter table public.donations enable row level security;

-- READ: only admins. With no SELECT policy for anyone else, row-level security hides every row
-- from the anon/public key, so donors are never visible to ordinary visitors.
drop policy if exists "Admins can read donations" on public.donations;
create policy "Admins can read donations"
  on public.donations for select
  using (public.is_builder());

-- INSERT: anyone (including signed-out visitors) may credit themselves, with length limits
-- enforced at the database so a bad client can't store oversized or empty rows.
drop policy if exists "Anyone can add a donation" on public.donations;
create policy "Anyone can add a donation"
  on public.donations for insert
  with check (
    char_length(coalesce(name, '')) between 1 and 40
    and char_length(coalesce(parts, '')) <= 200
    and char_length(coalesce(note, '')) <= 300
  );

-- No UPDATE or DELETE policies => nobody can alter the log through the public key.
-- Admins manage it from the Supabase dashboard (service_role) if ever needed.
grant select, insert on public.donations to anon, authenticated;
grant all on public.donations to service_role;

create index if not exists donations_created_at_idx on public.donations (created_at desc);
