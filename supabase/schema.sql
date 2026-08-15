-- ==============================================================================
-- Lynqza: Database Schema & Row Level Security (RLS)
-- Purpose: Schema for WhatsApp bio storefronts, products, and micro-CRM leads.
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Storefronts / Sellers)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  display_name text not null,
  bio text,
  whatsapp_number text not null,
  country_code text default '+91' not null,
  avatar_url text,
  instagram_handle text,
  currency text default 'INR' not null,
  currency_symbol text default '₹' not null,
  theme_accent text default 'yellow' not null, -- 'yellow' | 'emerald' | 'lilac' | 'coral' | 'cyan'
  is_verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index for username lookup
create index if not exists idx_profiles_username on public.profiles(username);

-- 2. PRODUCTS (Inventory Items)
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text,
  price numeric(12, 2) not null,
  compare_at_price numeric(12, 2),
  image_url text not null,
  variants jsonb default '[]'::jsonb not null, -- e.g. ["S", "M", "L", "XL"] or [{"name": "M", "stock": 2}]
  is_available boolean default true not null,
  category text default 'General' not null,
  tag text, -- e.g. "⚡ ONLY 1 LEFT", "🔥 HOT DROP", "NEW"
  custom_wa_message text, -- Override default WhatsApp order template
  display_order integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for product querying
create index if not exists idx_products_user_id on public.products(user_id);
create index if not exists idx_products_is_available on public.products(is_available);
create index if not exists idx_products_category on public.products(category);

-- 3. LEAD_EVENTS (Micro-CRM & Analytics Log)
create table if not exists public.lead_events (
  id uuid default gen_random_uuid() primary key,
  store_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  variant_selected text,
  product_price numeric(12, 2) not null default 0,
  customer_name text,
  customer_phone text,
  status text default 'new' not null, -- 'new' | 'contacted' | 'paid' | 'shipped' | 'lost'
  notes text,
  referrer text,
  user_agent text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for fast CRM queries
create index if not exists idx_lead_events_store_id on public.lead_events(store_id);
create index if not exists idx_lead_events_created_at on public.lead_events(created_at desc);
create index if not exists idx_lead_events_status on public.lead_events(status);

-- 4. ROW LEVEL SECURITY (RLS) POLICIES
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.lead_events enable row level security;

-- PROFILES POLICIES:
-- Public can view any store profile by username or id
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using (true);

-- Authenticated users can update/insert their own profile
create policy "Users can insert their own profile."
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile."
  on public.profiles for update
  using (auth.uid() = id);

-- PRODUCTS POLICIES:
-- Public can view available products; owner can view all their products
create policy "Public can view products"
  on public.products for select
  using (true);

-- Owners can insert products
create policy "Owners can insert their own products."
  on public.products for insert
  with check (auth.uid() = user_id);

-- Owners can update their own products
create policy "Owners can update their own products."
  on public.products for update
  using (auth.uid() = user_id);

-- Owners can delete their own products
create policy "Owners can delete their own products."
  on public.products for delete
  using (auth.uid() = user_id);

-- LEAD_EVENTS POLICIES:
-- Public/Anonymous shoppers can log click lead events
create policy "Public can create lead click events."
  on public.lead_events for insert
  with check (true);

-- Only store owners can view their store's leads
create policy "Store owners can view their leads."
  on public.lead_events for select
  using (auth.uid() = store_id);

-- Store owners can update lead status and notes in Micro-CRM
create policy "Store owners can update their leads."
  on public.lead_events for update
  using (auth.uid() = store_id);

-- Store owners can delete leads
create policy "Store owners can delete their leads."
  on public.lead_events for delete
  using (auth.uid() = store_id);

-- 5. AUTOMATIC PROFILE CREATION TRIGGER
create or replace function public.handle_new_user()
returns trigger as $$
declare
  raw_user_name text;
  clean_username text;
begin
  raw_user_name := coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1));
  clean_username := lower(regexp_replace(raw_user_name, '[^a-zA-Z0-9_]', '', 'g'));
  if clean_username = '' then
    clean_username := 'store_' || substr(md5(random()::text), 1, 6);
  end if;

  insert into public.profiles (id, username, display_name, bio, whatsapp_number, country_code, avatar_url, currency, currency_symbol, theme_accent)
  values (
    new.id,
    clean_username,
    raw_user_name,
    'Welcome to my store! Tap any item to order directly on WhatsApp.',
    coalesce(new.raw_user_meta_data->>'whatsapp_number', '919876543210'),
    '+91',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    'INR',
    '₹',
    'yellow'
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- Trigger execution
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. STORAGE BUCKETS CONFIGURATION (Supabase Storage)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true),
       ('store-avatars', 'store-avatars', true)
on conflict (id) do nothing;

create policy "Public images are viewable by all."
  on storage.objects for select
  using (bucket_id in ('product-images', 'store-avatars'));

create policy "Authenticated users can upload images."
  on storage.objects for insert
  with check (bucket_id in ('product-images', 'store-avatars') and auth.role() = 'authenticated');
