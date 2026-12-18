-- Guestbook table and Row Level Security (RLS) policies for MyProfile
-- Run this script once in the Supabase SQL Editor.

create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null check (char_length(trim(author_name)) between 1 and 100),
  author_avatar text,
  provider text not null check (provider in ('github', 'google')),
  message text not null check (char_length(trim(message)) between 1 and 500),
  created_at timestamptz not null default now()
);

create index if not exists guestbook_entries_created_at_idx
  on public.guestbook_entries (created_at desc);

alter table public.guestbook_entries enable row level security;

-- Grant explicit least-privilege table permissions for Supabase Data API roles.
grant usage on schema public to anon, authenticated;
grant select on table public.guestbook_entries to anon, authenticated;
grant insert, delete on table public.guestbook_entries to authenticated;

-- Allow everyone to read guestbook entries.
drop policy if exists "Guestbook entries are publicly readable" on public.guestbook_entries;
create policy "Guestbook entries are publicly readable"
  on public.guestbook_entries
  for select
  using (true);

-- Allow authenticated users to insert entries only under their own user_id.
drop policy if exists "Authenticated users can insert own guestbook entries" on public.guestbook_entries;
create policy "Authenticated users can insert own guestbook entries"
  on public.guestbook_entries
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Allow entry owners or the site admin email to delete entries.
-- Replace 'your-admin-email@example.com' with your admin GitHub/Google email before running in Supabase SQL Editor.
drop policy if exists "Owners or admin can delete guestbook entries" on public.guestbook_entries;
create policy "Owners or admin can delete guestbook entries"
  on public.guestbook_entries
  for delete
  to authenticated
  using (
    auth.uid() = user_id
    or lower(coalesce(auth.jwt() ->> 'email', '')) = lower('your-admin-email@example.com')
  );
