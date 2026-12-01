-- Run in Supabase SQL Editor. The service-role key must remain server-side.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 avatar_url text,
 created_at timestamptz default now()
);
create table if not exists public.solves (
 id bigint generated always as identity primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 challenge_slug text not null,
 points integer not null default 0 check(points >= 0),
 created_at timestamptz default now(),
 unique(user_id,challenge_slug)
);
create table if not exists public.challenge_flags (
 challenge_slug text primary key,
 flag_value text not null
);
alter table public.profiles enable row level security;
alter table public.solves enable row level security;
alter table public.challenge_flags enable row level security;
drop policy if exists "profiles are public" on public.profiles;
create policy "profiles are public" on public.profiles for select using (true);
drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles for update using (auth.uid()=user_id);
drop policy if exists "users read own solves" on public.solves;
create policy "users read own solves" on public.solves for select using (auth.uid()=user_id);
-- No client policies on challenge_flags. Only the server service-role API can read it.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(user_id,display_name,avatar_url)
 values(new.id,coalesce(new.raw_user_meta_data->>'full_name',new.email),new.raw_user_meta_data->>'avatar_url')
 on conflict(user_id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create or replace view public.leaderboard as
 select p.display_name,p.avatar_url,coalesce(sum(s.points),0)::integer as score
 from public.profiles p left join public.solves s on s.user_id=p.user_id
 group by p.user_id,p.display_name,p.avatar_url
 order by score desc;
grant select on public.leaderboard to anon, authenticated;
-- Example flags for this local learning scaffold. Change these before publishing.
insert into public.challenge_flags(challenge_slug,flag_value) values
 ('source-trail','FLAG{SOURCE_COMMENTS}'),
 ('cookie-crumbs','FLAG{COOKIE_CRUMB}'),
 ('encoded-note','FLAG{BASE64_FAN}'),
 ('access-maze','FLAG{ACCESS_CHECK}'),
 ('query-logic','FLAG{PARAMETERIZED_SQL}'),
 ('script-reflection','FLAG{OUTPUT_ENCODING}')
on conflict(challenge_slug) do update set flag_value=excluded.flag_value;
