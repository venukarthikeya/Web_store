-- Run this in your Supabase SQL Editor to create the requests table and RLS policy.

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  business_name text not null,
  business_type text not null,
  phone text,
  email text,
  website_slug text not null,
  message text
);

alter table public.requests enable row level security;

-- Anonymous visitors can insert only. No select, update, or delete policies.
create policy "Allow anonymous inserts"
  on public.requests
  for insert
  to anon
  with check (true);
