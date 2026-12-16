-- Draft schema only. Apply after reviewing your chosen Supabase/Postgres setup.

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  tournament text,
  status text not null default 'upcoming'
    check (status in ('upcoming', 'live', 'completed')),
  starts_at timestamptz,
  home_team text,
  away_team text,
  home_score integer,
  away_score integer,
  thumbnail_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.streams (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references public.matches(id) on delete set null,
  title text not null,
  playback_path text,
  is_live boolean not null default false,
  created_at timestamptz not null default now()
);

-- Do not enable public writes. Add authentication, admin-only policies,
-- and viewer analytics tables before production use.
