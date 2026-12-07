-- ALIF ENTERPRISES wholesale catalogue and enquiries
create extension if not exists pgcrypto;
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null, slug text unique not null, category text not null,
 description text not null default '', grade text, moq_kg numeric not null default 5,
 image_url text, indicative_price numeric, unit text not null default 'kg',
 featured boolean not null default false, active boolean not null default true,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(),
 business_name text not null, contact_name text not null, phone text not null,
 city text not null, products text not null, quantity text, message text,
 status text not null default 'new', created_at timestamptz not null default now()
);
alter table public.products enable row level security;
alter table public.enquiries enable row level security;
-- Public can read active products. Only authenticated admins can manage catalogue.
create policy "Public read active products" on public.products for select using (active = true);
create policy "Admins manage products" on public.products for all to authenticated using (true) with check (true);
-- Visitors may submit enquiries. Only authenticated admins can read/manage them.
create policy "Anyone can submit enquiry" on public.enquiries for insert with check (true);
create policy "Admins read enquiries" on public.enquiries for select to authenticated using (true);
create policy "Admins update enquiries" on public.enquiries for update to authenticated using (true) with check (true);
-- Add an admin account in Supabase Authentication > Users before using /admin.
insert into public.products (name,slug,category,description,grade,moq_kg,featured,active)
values
('Premium Almonds','premium-almonds','Almonds','Selected almonds for retailers, sweet makers and food-service buyers.','Premium',5,true,true),
('Whole Cashews','whole-cashews','Cashews','Ask for available grades and current rates.','W320 / W240',5,true,true),
('Premium Raisins','premium-raisins','Raisins','Bulk raisins for retail counters, bakeries and food businesses.','Selected',5,true,true)
on conflict (slug) do nothing;
