alter table public.matches enable row level security;
alter table public.drills enable row level security;
alter table public.goals enable row level security;
alter table public.profiles enable row level security;

-- Matches policies
create policy if not exists "select own matches" on public.matches
  for select using (auth.uid() = user_id);
create policy if not exists "insert own matches" on public.matches
  for insert with check (auth.uid() = user_id);
create policy if not exists "update own matches" on public.matches
  for update using (auth.uid() = user_id);
create policy if not exists "delete own matches" on public.matches
  for delete using (auth.uid() = user_id);

-- Drills policies
create policy if not exists "select own drills" on public.drills
  for select using (auth.uid() = user_id);
create policy if not exists "insert own drills" on public.drills
  for insert with check (auth.uid() = user_id);
create policy if not exists "update own drills" on public.drills
  for update using (auth.uid() = user_id);
create policy if not exists "delete own drills" on public.drills
  for delete using (auth.uid() = user_id);

-- Goals policies
create policy if not exists "select own goals" on public.goals
  for select using (auth.uid() = user_id);
create policy if not exists "insert own goals" on public.goals
  for insert with check (auth.uid() = user_id);
create policy if not exists "update own goals" on public.goals
  for update using (auth.uid() = user_id);
create policy if not exists "delete own goals" on public.goals
  for delete using (auth.uid() = user_id);

-- Profiles policies
create policy if not exists "select own profile" on public.profiles
  for select using (auth.uid() = id);
create policy if not exists "upsert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy if not exists "update own profile" on public.profiles
  for update using (auth.uid() = id);
