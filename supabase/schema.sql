-- ==============================================================================
-- Lynqza: Production Database Schema & Row Level Security (RLS)
-- Purpose: Schema for WhatsApp bio storefronts, product catalogs, micro-CRM leads & analytics
-- Safe to run on blank databases OR existing projects (idempotent & self-healing).
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Storefronts / Sellers)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  username text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  logo_url text,
  whatsapp_number text,
  instagram_handle text,
  theme text default 'dark',
  currency text default 'INR',
  currency_symbol text default '₹',
  theme_accent text default 'yellow',
  is_verified boolean default true,
  total_views int default 0,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

-- Ensure all columns exist if table was created previously
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists logo_url text;
alter table public.profiles add column if not exists whatsapp_number text;
alter table public.profiles add column if not exists instagram_handle text;
alter table public.profiles add column if not exists theme text default 'dark';
alter table public.profiles add column if not exists currency text default 'INR';
alter table public.profiles add column if not exists currency_symbol text default '₹';
alter table public.profiles add column if not exists theme_accent text default 'yellow';
alter table public.profiles add column if not exists is_verified boolean default true;
alter table public.profiles add column if not exists total_views int default 0;
alter table public.profiles add column if not exists created_at timestamptz default timezone('utc'::text, now());
alter table public.profiles add column if not exists updated_at timestamptz default timezone('utc'::text, now());

create index if not exists idx_profiles_username on public.profiles(username);

-- 2. PRODUCTS (Inventory Items)
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  price numeric not null default 0,
  compare_at_price numeric,
  image_url text,
  category text,
  tag text,
  variants jsonb default '[]'::jsonb,
  is_active boolean default true,
  is_available boolean default true,
  order_index int default 0,
  display_order int default 0,
  custom_wa_message text,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

-- Ensure all columns exist if products table was created in an older revision
alter table public.products add column if not exists title text;
alter table public.products add column if not exists description text;
alter table public.products add column if not exists price numeric default 0;
alter table public.products add column if not exists compare_at_price numeric;
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists category text;
alter table public.products add column if not exists tag text;
alter table public.products add column if not exists variants jsonb default '[]'::jsonb;
alter table public.products add column if not exists is_active boolean default true;
alter table public.products add column if not exists is_available boolean default true;
alter table public.products add column if not exists order_index int default 0;
alter table public.products add column if not exists display_order int default 0;
alter table public.products add column if not exists custom_wa_message text;
alter table public.products add column if not exists created_at timestamptz default timezone('utc'::text, now());
alter table public.products add column if not exists updated_at timestamptz default timezone('utc'::text, now());

create index if not exists idx_products_user_id on public.products(user_id);
create index if not exists idx_products_is_available on public.products(is_available);
create index if not exists idx_products_is_active on public.products(is_active);
create index if not exists idx_products_category on public.products(category);

-- 3. LEADS (Micro-CRM & Customer Order Inquiries)
create table if not exists public.leads (
  id uuid default gen_random_uuid() primary key,
  store_id uuid references public.profiles(id) on delete cascade not null,
  customer_name text,
  customer_phone text,
  product_id uuid references public.products(id) on delete set null,
  product_title text,
  product_image text,
  product_price numeric default 0,
  variant_selected text,
  status text default 'new', -- 'new' | 'contacted' | 'paid' | 'shipped' | 'lost'
  notes text,
  referrer text,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- Ensure all columns exist if leads table was created previously
alter table public.leads add column if not exists customer_name text;
alter table public.leads add column if not exists customer_phone text;
alter table public.leads add column if not exists product_id uuid references public.products(id) on delete set null;
alter table public.leads add column if not exists product_title text;
alter table public.leads add column if not exists product_image text;
alter table public.leads add column if not exists product_price numeric default 0;
alter table public.leads add column if not exists variant_selected text;
alter table public.leads add column if not exists status text default 'new';
alter table public.leads add column if not exists notes text;
alter table public.leads add column if not exists referrer text;
alter table public.leads add column if not exists created_at timestamptz default timezone('utc'::text, now());

create index if not exists idx_leads_store_id on public.leads(store_id);
create index if not exists idx_leads_created_at on public.leads(created_at desc);
create index if not exists idx_leads_status on public.leads(status);

-- 4. ANALYTICS (Storefront Event Tracking)
create table if not exists public.analytics (
  id uuid default gen_random_uuid() primary key,
  store_id uuid references public.profiles(id) on delete cascade not null,
  event_type text not null, -- 'view' | 'click' | 'share' | 'order_initiated'
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

alter table public.analytics add column if not exists event_type text;
alter table public.analytics add column if not exists metadata jsonb default '{}'::jsonb;
alter table public.analytics add column if not exists created_at timestamptz default timezone('utc'::text, now());

create index if not exists idx_analytics_store_id on public.analytics(store_id);
create index if not exists idx_analytics_event_type on public.analytics(event_type);

-- 5. ROW LEVEL SECURITY (RLS) POLICIES
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.leads enable row level security;
alter table public.analytics enable row level security;

-- PROFILES POLICIES:
drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using (true);

drop policy if exists "Users can insert their own profile." on public.profiles;
create policy "Users can insert their own profile."
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile." on public.profiles;
create policy "Users can update their own profile."
  on public.profiles for update
  using (auth.uid() = id);

-- PRODUCTS POLICIES:
drop policy if exists "Public can view active products." on public.products;
drop policy if exists "Public can view products" on public.products;
create policy "Public can view active products."
  on public.products for select
  using (is_active = true or is_available = true or auth.uid() = user_id);

drop policy if exists "Owners can insert their own products." on public.products;
create policy "Owners can insert their own products."
  on public.products for insert
  with check (auth.uid() = user_id);

drop policy if exists "Owners can update their own products." on public.products;
create policy "Owners can update their own products."
  on public.products for update
  using (auth.uid() = user_id);

drop policy if exists "Owners can delete their own products." on public.products;
create policy "Owners can delete their own products."
  on public.products for delete
  using (auth.uid() = user_id);

-- LEADS POLICIES:
drop policy if exists "Public can create lead click events." on public.leads;
create policy "Public can create lead click events."
  on public.leads for insert
  with check (true);

drop policy if exists "Store owners can view their leads." on public.leads;
create policy "Store owners can view their leads."
  on public.leads for select
  using (auth.uid() = store_id);

drop policy if exists "Store owners can update their leads." on public.leads;
create policy "Store owners can update their leads."
  on public.leads for update
  using (auth.uid() = store_id);

drop policy if exists "Store owners can delete their leads." on public.leads;
create policy "Store owners can delete their leads."
  on public.leads for delete
  using (auth.uid() = store_id);

-- ANALYTICS POLICIES:
drop policy if exists "Public can log analytics events." on public.analytics;
create policy "Public can log analytics events."
  on public.analytics for insert
  with check (true);

drop policy if exists "Store owners can view their analytics." on public.analytics;
create policy "Store owners can view their analytics."
  on public.analytics for select
  using (auth.uid() = store_id);

-- 6. AUTOMATIC PROFILE CREATION TRIGGER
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

  insert into public.profiles (
    id,
    username,
    display_name,
    bio,
    whatsapp_number,
    avatar_url,
    currency,
    currency_symbol,
    theme_accent
  )
  values (
    new.id,
    clean_username,
    raw_user_name,
    'Welcome to our store! Tap any item to order directly on WhatsApp.',
    coalesce(new.raw_user_meta_data->>'whatsapp_number', '919876543210'),
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    'INR',
    '₹',
    'yellow'
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 7. STORAGE BUCKETS CONFIGURATION (Supabase Storage)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true),
       ('avatars', 'avatars', true),
       ('store-avatars', 'store-avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "Public images are viewable by all." on storage.objects;
create policy "Public images are viewable by all."
  on storage.objects for select
  using (bucket_id in ('product-images', 'avatars', 'store-avatars'));

drop policy if exists "Authenticated users can upload images." on storage.objects;
create policy "Authenticated users can upload images."
  on storage.objects for insert
  with check (bucket_id in ('product-images', 'avatars', 'store-avatars') and auth.role() = 'authenticated');

drop policy if exists "Authenticated users can update their images." on storage.objects;
create policy "Authenticated users can update their images."
  on storage.objects for update
  using (bucket_id in ('product-images', 'avatars', 'store-avatars') and auth.role() = 'authenticated');

drop policy if exists "Authenticated users can delete their images." on storage.objects;
create policy "Authenticated users can delete their images."
  on storage.objects for delete
  using (bucket_id in ('product-images', 'avatars', 'store-avatars') and auth.role() = 'authenticated');
