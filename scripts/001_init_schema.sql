-- Enable UUID if needed (Supabase has uuid-ossp by default)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  played_at date not null,
  map text not null,
  agent text not null,
  acs numeric not null,
  kd numeric not null,
  hs numeric not null, -- percent 0-100
  created_at timestamptz not null default now()
);

create index if not exists matches_user_id_idx on public.matches(user_id);
create index if not exists matches_played_at_idx on public.matches(played_at desc);

create table if not exists public.drills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  trained_at date not null,
  mode text not null,
  score numeric not null,
  created_at timestamptz not null default now()
);

create index if not exists drills_user_id_idx on public.drills(user_id);
create index if not exists drills_trained_at_idx on public.drills(trained_at desc);

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  period text not null check (period in ('weekly','monthly')),
  title text not null,
  target_acs numeric,
  target_kd numeric,
  target_hs numeric,
  due_date date not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists goals_user_id_idx on public.goals(user_id);
create index if not exists goals_due_date_idx on public.goals(due_date asc);

-- Optional: user profile
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  dpi integer,
  sens numeric,
  crosshair_id text,
  created_at timestamptz not null default now()
);
