-- XEVEL E-Commerce & Device Repair Schema
-- Run this migration in your Supabase SQL Editor or via `supabase db push`

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'XEVEL Customer',
  email text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, 'Customer'), '@', 1)),
    new.email,
    new.phone
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  full_name text not null,
  phone text not null,
  street text not null,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_addresses_user_id on public.addresses(user_id);
alter table public.addresses enable row level security;

create policy "Users can manage their own addresses"
  on public.addresses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. ORDERS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'Processing' check (status in ('Processing', 'Shipped', 'Delivered', 'Cancelled')),
  subtotal integer not null check (subtotal >= 0),
  shipping integer not null default 0 check (shipping >= 0),
  total integer not null check (total >= 0),
  payment_method text not null default 'UPI',
  shipping_address jsonb not null,
  preview_image text,
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders(user_id, created_at desc);
alter table public.orders enable row level security;

create policy "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can create their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- 4. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  variant_label text,
  product_name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  image_url text
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);
alter table public.order_items enable row level security;

create policy "Users can view their own order items"
  on public.order_items for select
  using (auth.uid() = user_id);

create policy "Users can insert their own order items"
  on public.order_items for insert
  with check (auth.uid() = user_id);

-- 5. WISHLIST ITEMS
create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  variant_label text,
  product_name text not null,
  subtitle text,
  price integer not null check (price >= 0),
  mrp integer,
  image_url text,
  slug text not null,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists idx_wishlist_user_id on public.wishlist_items(user_id);
alter table public.wishlist_items enable row level security;

create policy "Users can manage their own wishlist"
  on public.wishlist_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. REPAIR REQUESTS
create table if not exists public.repair_requests (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  repair_type text not null,
  device_model text not null,
  service_mode text not null check (service_mode in ('walk-in', 'mail-in')),
  customer_name text not null,
  phone text not null,
  preferred_date text not null,
  notes text,
  estimated_price integer not null check (estimated_price >= 0),
  status text not null default 'Confirmed' check (status in ('Confirmed', 'In Diagnosis', 'Repairing', 'Completed')),
  image_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_repairs_user_id on public.repair_requests(user_id, created_at desc);
alter table public.repair_requests enable row level security;

create policy "Users can view their own repair requests"
  on public.repair_requests for select
  using (auth.uid() = user_id);

create policy "Authenticated users or guests can submit repair requests"
  on public.repair_requests for insert
  with check (user_id is null or auth.uid() = user_id);

create policy "Users can update their own repair requests"
  on public.repair_requests for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
