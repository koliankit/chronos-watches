-- ============================================================
-- CHRONOS Watch Marketplace — Supabase Database Schema
-- Run this entire file in your Supabase SQL Editor
-- Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── PROFILES ───────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  avatar_url text,
  phone text,
  address text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── CART ────────────────────────────────────────────────────
create table if not exists public.cart_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  brand_id integer not null,
  brand_name text not null,
  tier text not null,
  price_num bigint not null,
  price_display text not null,
  added_at timestamptz default now()
);

alter table public.cart_items enable row level security;

create policy "Users manage own cart"
  on public.cart_items for all using (auth.uid() = user_id);

-- ─── WISHLIST ────────────────────────────────────────────────
create table if not exists public.wishlist (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  brand_id integer not null,
  brand_name text not null,
  tier text not null,
  added_at timestamptz default now(),
  unique(user_id, brand_id)
);

alter table public.wishlist enable row level security;

create policy "Users manage own wishlist"
  on public.wishlist for all using (auth.uid() = user_id);

-- ─── ENQUIRIES ───────────────────────────────────────────────
create table if not exists public.enquiries (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete set null,
  user_email text not null,
  user_name text,
  items jsonb not null,
  total_amount bigint not null,
  status text default 'pending' check (status in ('pending','contacted','closed')),
  notes text,
  created_at timestamptz default now()
);

alter table public.enquiries enable row level security;

create policy "Users view own enquiries"
  on public.enquiries for select using (auth.uid() = user_id);

create policy "Users create enquiries"
  on public.enquiries for insert with check (auth.uid() = user_id);

-- Admin can view all (set up in Supabase dashboard roles)
create policy "Service role full access to enquiries"
  on public.enquiries for all using (true)
  with check (true);

-- ─── DONE ────────────────────────────────────────────────────
-- Your database is ready! Now set up your .env.local file.
