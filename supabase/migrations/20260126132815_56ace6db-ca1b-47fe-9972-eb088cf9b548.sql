-- =============================================
-- FromBayern Database Schema
-- =============================================

-- 1. Create app_role enum for user roles
create type public.app_role as enum ('admin', 'brand_manager', 'viewer');

-- 2. Categories Table
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_de text not null,
  icon text,
  image_url text,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Brands Table
create table public.brands (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description_en text,
  description_de text,
  story_en text,
  story_de text,
  logo_url text,
  cover_image_url text,
  region text,
  website text,
  subscription_tier text default 'free' check (subscription_tier in ('free', 'premium', 'enterprise')),
  subscription_expires_at timestamptz,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Brand Categories Junction Table
create table public.brand_categories (
  brand_id uuid references public.brands(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  primary key (brand_id, category_id)
);

-- 5. Products Table
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_de text not null,
  description_en text,
  description_de text,
  price decimal(10,2) not null,
  currency text default 'EUR',
  image_url text,
  category_id uuid references public.categories(id),
  brand_id uuid references public.brands(id) on delete cascade,
  region text,
  affiliate_url text,
  is_featured boolean default false,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. Featured Placements Table
create table public.featured_placements (
  id uuid primary key default gen_random_uuid(),
  placement_type text not null check (placement_type in ('homepage_hero', 'brand_of_week', 'seasonal', 'category_highlight')),
  brand_id uuid references public.brands(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  title_en text,
  title_de text,
  start_date timestamptz not null,
  end_date timestamptz not null,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 7. Analytics Events Table
create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('view', 'click', 'affiliate_click')),
  brand_id uuid references public.brands(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  referrer text,
  user_agent text,
  session_id text,
  created_at timestamptz default now()
);

-- Analytics Indexes for efficient queries
create index idx_analytics_brand_date on public.analytics_events(brand_id, created_at);
create index idx_analytics_product_date on public.analytics_events(product_id, created_at);
create index idx_analytics_event_type on public.analytics_events(event_type, created_at);

-- 8. User Roles Table
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  brand_id uuid references public.brands(id) on delete cascade,
  created_at timestamptz default now(),
  unique (user_id, role, brand_id)
);

-- =============================================
-- Security Definer Function for Role Checks
-- =============================================

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

-- Function to check if user is brand manager for specific brand
create or replace function public.is_brand_manager(_user_id uuid, _brand_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id 
      and role = 'brand_manager'
      and brand_id = _brand_id
  )
$$;

-- =============================================
-- Enable Row Level Security
-- =============================================

alter table public.categories enable row level security;
alter table public.brands enable row level security;
alter table public.brand_categories enable row level security;
alter table public.products enable row level security;
alter table public.featured_placements enable row level security;
alter table public.analytics_events enable row level security;
alter table public.user_roles enable row level security;

-- =============================================
-- RLS Policies: Categories
-- =============================================

-- Public read access
create policy "Anyone can view categories"
  on public.categories for select
  using (true);

-- Admin write access
create policy "Admins can insert categories"
  on public.categories for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update categories"
  on public.categories for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete categories"
  on public.categories for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies: Brands
-- =============================================

-- Public read for active brands
create policy "Anyone can view active brands"
  on public.brands for select
  using (is_active = true);

-- Admins can view all brands
create policy "Admins can view all brands"
  on public.brands for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Admin insert
create policy "Admins can insert brands"
  on public.brands for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

-- Admin or brand manager update
create policy "Admins can update any brand"
  on public.brands for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Brand managers can update their brand"
  on public.brands for update
  to authenticated
  using (public.is_brand_manager(auth.uid(), id));

-- Admin delete
create policy "Admins can delete brands"
  on public.brands for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies: Brand Categories
-- =============================================

create policy "Anyone can view brand categories"
  on public.brand_categories for select
  using (true);

create policy "Admins can manage brand categories"
  on public.brand_categories for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies: Products
-- =============================================

-- Public read for active products
create policy "Anyone can view active products"
  on public.products for select
  using (is_active = true);

-- Admins can view all products
create policy "Admins can view all products"
  on public.products for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Admin insert
create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

-- Brand manager insert for their brand
create policy "Brand managers can insert products for their brand"
  on public.products for insert
  to authenticated
  with check (public.is_brand_manager(auth.uid(), brand_id));

-- Admin update
create policy "Admins can update any product"
  on public.products for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Brand manager update their products
create policy "Brand managers can update their products"
  on public.products for update
  to authenticated
  using (public.is_brand_manager(auth.uid(), brand_id));

-- Admin delete
create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Brand manager delete their products
create policy "Brand managers can delete their products"
  on public.products for delete
  to authenticated
  using (public.is_brand_manager(auth.uid(), brand_id));

-- =============================================
-- RLS Policies: Featured Placements
-- =============================================

-- Public read for active placements within date range
create policy "Anyone can view active featured placements"
  on public.featured_placements for select
  using (is_active = true and now() between start_date and end_date);

-- Admin full access
create policy "Admins can manage featured placements"
  on public.featured_placements for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies: Analytics Events
-- =============================================

-- Anyone can insert analytics (anonymous tracking)
create policy "Anyone can insert analytics"
  on public.analytics_events for insert
  with check (true);

-- Admins can view all analytics
create policy "Admins can view all analytics"
  on public.analytics_events for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Brand managers can view their brand analytics
create policy "Brand managers can view their brand analytics"
  on public.analytics_events for select
  to authenticated
  using (public.is_brand_manager(auth.uid(), brand_id));

-- =============================================
-- RLS Policies: User Roles
-- =============================================

-- Users can view their own roles
create policy "Users can view their own roles"
  on public.user_roles for select
  to authenticated
  using (user_id = auth.uid());

-- Admins can view all roles
create policy "Admins can view all roles"
  on public.user_roles for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Only admins can manage roles
create policy "Admins can manage user roles"
  on public.user_roles for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- Updated At Trigger Function
-- =============================================

create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Apply trigger to tables with updated_at
create trigger update_categories_updated_at
  before update on public.categories
  for each row execute function public.update_updated_at_column();

create trigger update_brands_updated_at
  before update on public.brands
  for each row execute function public.update_updated_at_column();

create trigger update_products_updated_at
  before update on public.products
  for each row execute function public.update_updated_at_column();

-- =============================================
-- Storage Buckets
-- =============================================

insert into storage.buckets (id, name, public) values 
  ('brand-assets', 'brand-assets', true),
  ('product-images', 'product-images', true);

-- Storage Policies: Public read
create policy "Public read access for brand assets"
  on storage.objects for select
  using (bucket_id = 'brand-assets');

create policy "Public read access for product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Storage Policies: Authenticated upload
create policy "Authenticated users can upload brand assets"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'brand-assets');

create policy "Authenticated users can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

-- Storage Policies: Admin/Brand Manager update/delete
create policy "Authenticated users can update brand assets"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'brand-assets');

create policy "Authenticated users can delete brand assets"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'brand-assets');

create policy "Authenticated users can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images');

create policy "Authenticated users can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');