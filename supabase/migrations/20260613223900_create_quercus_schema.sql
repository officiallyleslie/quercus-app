-- Quercus initial Supabase schema.
-- Apply this in Supabase after reviewing the RLS policies for your project.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  birth_date date,
  birth_time text,
  birth_place text,
  avatar_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  date date not null default current_date,
  title text,
  body text,
  mood text,
  energy_level text,
  intentions text,
  gratitude text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.numerology_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  life_path_number integer,
  personal_year_number integer,
  personal_month_number integer,
  personal_day_number integer,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.natal_charts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  sun_sign text,
  moon_sign text,
  rising_sign text,
  chart_data jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.daily_guidance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  guidance_date date not null default current_date,
  headline text,
  guidance_text text,
  focus_area text,
  numerology_summary text,
  astrology_summary text,
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;
alter table public.journal_entries enable row level security;
alter table public.numerology_profiles enable row level security;
alter table public.natal_charts enable row level security;
alter table public.daily_guidance enable row level security;

drop policy if exists "Users can select their own profile" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Users can delete their own profile" on public.profiles;
drop policy if exists "Users can select their own journal entries" on public.journal_entries;
drop policy if exists "Users can insert their own journal entries" on public.journal_entries;
drop policy if exists "Users can update their own journal entries" on public.journal_entries;
drop policy if exists "Users can delete their own journal entries" on public.journal_entries;
drop policy if exists "Users can select their own numerology profiles" on public.numerology_profiles;
drop policy if exists "Users can insert their own numerology profiles" on public.numerology_profiles;
drop policy if exists "Users can update their own numerology profiles" on public.numerology_profiles;
drop policy if exists "Users can delete their own numerology profiles" on public.numerology_profiles;
drop policy if exists "Users can select their own natal charts" on public.natal_charts;
drop policy if exists "Users can insert their own natal charts" on public.natal_charts;
drop policy if exists "Users can update their own natal charts" on public.natal_charts;
drop policy if exists "Users can delete their own natal charts" on public.natal_charts;
drop policy if exists "Users can select their own daily guidance" on public.daily_guidance;
drop policy if exists "Users can insert their own daily guidance" on public.daily_guidance;
drop policy if exists "Users can update their own daily guidance" on public.daily_guidance;
drop policy if exists "Users can delete their own daily guidance" on public.daily_guidance;

create policy "Users can select their own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can insert their own profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can delete their own profile"
on public.profiles for delete
using (auth.uid() = id);

create policy "Users can select their own journal entries"
on public.journal_entries for select
using (auth.uid() = user_id);

create policy "Users can insert their own journal entries"
on public.journal_entries for insert
with check (auth.uid() = user_id);

create policy "Users can update their own journal entries"
on public.journal_entries for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own journal entries"
on public.journal_entries for delete
using (auth.uid() = user_id);

create policy "Users can select their own numerology profiles"
on public.numerology_profiles for select
using (auth.uid() = user_id);

create policy "Users can insert their own numerology profiles"
on public.numerology_profiles for insert
with check (auth.uid() = user_id);

create policy "Users can update their own numerology profiles"
on public.numerology_profiles for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own numerology profiles"
on public.numerology_profiles for delete
using (auth.uid() = user_id);

create policy "Users can select their own natal charts"
on public.natal_charts for select
using (auth.uid() = user_id);

create policy "Users can insert their own natal charts"
on public.natal_charts for insert
with check (auth.uid() = user_id);

create policy "Users can update their own natal charts"
on public.natal_charts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own natal charts"
on public.natal_charts for delete
using (auth.uid() = user_id);

create policy "Users can select their own daily guidance"
on public.daily_guidance for select
using (auth.uid() = user_id);

create policy "Users can insert their own daily guidance"
on public.daily_guidance for insert
with check (auth.uid() = user_id);

create policy "Users can update their own daily guidance"
on public.daily_guidance for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own daily guidance"
on public.daily_guidance for delete
using (auth.uid() = user_id);

drop trigger if exists set_profiles_updated_at on public.profiles;
drop trigger if exists set_journal_entries_updated_at on public.journal_entries;
drop trigger if exists set_numerology_profiles_updated_at on public.numerology_profiles;
drop trigger if exists set_natal_charts_updated_at on public.natal_charts;

create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create trigger set_journal_entries_updated_at
before update on public.journal_entries
for each row
execute function public.set_updated_at();

create trigger set_numerology_profiles_updated_at
before update on public.numerology_profiles
for each row
execute function public.set_updated_at();

create trigger set_natal_charts_updated_at
before update on public.natal_charts
for each row
execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name'
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();
