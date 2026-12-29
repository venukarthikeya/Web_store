-- Run this in your Supabase SQL Editor.
-- Row Level Security is enabled with NO anonymous policies,
-- so only the backend (using SUPABASE_SERVICE_ROLE_KEY) can insert rows.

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

drop policy if exists "Allow anonymous inserts" on public.requests;
