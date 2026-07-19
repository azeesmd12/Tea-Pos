-- Run this in the Supabase SQL editor (or through your migration pipeline).
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null check (price > 0),
  category text not null,
  description text not null default '',
  image_url text not null default '',
  favorite boolean not null default false,
  available boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sales (
  id uuid primary key,
  bill_number text not null unique,
  subtotal numeric not null,
  discount numeric not null default 0,
  tax numeric not null default 0,
  grand_total numeric not null,
  payment_method text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  product_id uuid not null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric not null,
  subtotal numeric not null
);

create table if not exists public.settings (
  id boolean primary key default true check (id),
  shop_name text not null,
  shop_address text not null default '',
  phone text not null default '',
  currency text not null default 'INR',
  currency_symbol text not null default '₹',
  timezone text not null default 'Asia/Kolkata',
  theme text not null default 'light',
  language text not null default 'en',
  payment_methods jsonb not null default '{"cash": true, "upi": true, "card": false, "wallet": false, "upiId": ""}'::jsonb,
  qr_image_url text not null default '',
  updated_at timestamptz not null default now()
);

create index if not exists products_display_order_idx on public.products(display_order);
create index if not exists sale_items_sale_id_idx on public.sale_items(sale_id);

insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('settings', 'settings', true)
on conflict (id) do nothing;

alter table public.products enable row level security;
alter table public.sales enable row level security;
alter table public.sale_items enable row level security;
alter table public.settings enable row level security;

-- Baseline policies for the future authenticated owner role. Replace these
-- with shop/user ownership policies when authentication is introduced.
create policy "authenticated product access" on public.products for all to authenticated using (true) with check (true);
create policy "authenticated sales access" on public.sales for all to authenticated using (true) with check (true);
create policy "authenticated sale items access" on public.sale_items for all to authenticated using (true) with check (true);
create policy "authenticated settings access" on public.settings for all to authenticated using (true) with check (true);
create policy "authenticated product image access" on storage.objects for all to authenticated using (bucket_id = 'products') with check (bucket_id = 'products');
create policy "authenticated settings image access" on storage.objects for all to authenticated using (bucket_id = 'settings') with check (bucket_id = 'settings');
