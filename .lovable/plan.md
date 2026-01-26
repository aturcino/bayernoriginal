
# FromBayern Backend Implementation Plan

## Overview
This plan enables a lightweight, scalable backend using Lovable Cloud (Supabase) to power admin management, brand subscriptions, featured placements, and analytics tracking. The architecture is designed to scale toward future checkout integration and advanced analytics.

---

## Phase 1: Database Foundation

### Database Tables

**1. Categories Table**
```sql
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
```

**2. Brands Table**
```sql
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
```

**3. Brand Categories Junction**
```sql
create table public.brand_categories (
  brand_id uuid references public.brands(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  primary key (brand_id, category_id)
);
```

**4. Products Table**
```sql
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
```

**5. Featured Placements Table**
```sql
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
```

**6. Analytics Events Table**
```sql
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

-- Index for efficient analytics queries
create index idx_analytics_brand_date on public.analytics_events(brand_id, created_at);
create index idx_analytics_product_date on public.analytics_events(product_id, created_at);
```

**7. User Roles Table (Secure Admin Access)**
```sql
create type public.app_role as enum ('admin', 'brand_manager', 'viewer');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  brand_id uuid references public.brands(id) on delete cascade, -- null for admins
  unique (user_id, role, brand_id)
);
```

---

## Phase 2: Security & RLS Policies

### Role Check Function
```sql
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
```

### RLS Policies

**Public Read Access (Categories, Brands, Products)**
- Anyone can read active categories, brands, and products
- Only admins can create/update/delete

**Brand Manager Access**
- Brand managers can edit their own brand and products
- Cannot access other brands' data

**Analytics**
- Insert allowed for everyone (anonymous tracking)
- Select restricted to admins and respective brand managers

---

## Phase 3: File Structure & New Components

### New Directories
```
src/
├── lib/
│   └── supabase.ts              # Supabase client
├── hooks/
│   ├── useBrands.ts             # Brand data fetching
│   ├── useProducts.ts           # Product data fetching
│   ├── useCategories.ts         # Category data fetching
│   ├── useAuth.ts               # Authentication hook
│   ├── useAnalytics.ts          # Analytics tracking
│   └── useAdmin.ts              # Admin role checks
├── pages/
│   ├── admin/
│   │   ├── Dashboard.tsx        # Admin overview
│   │   ├── BrandsManager.tsx    # CRUD for brands
│   │   ├── ProductsManager.tsx  # CRUD for products
│   │   ├── FeaturedManager.tsx  # Manage placements
│   │   └── Analytics.tsx        # Analytics dashboard
│   ├── auth/
│   │   ├── Login.tsx            # Login page
│   │   └── Callback.tsx         # Auth callback
│   └── ForBrands.tsx            # Brand subscription info page
└── components/
    ├── admin/
    │   ├── AdminLayout.tsx      # Admin shell
    │   ├── BrandForm.tsx        # Brand create/edit form
    │   ├── ProductForm.tsx      # Product create/edit form
    │   └── AnalyticsChart.tsx   # Analytics visualization
    └── auth/
        └── ProtectedRoute.tsx   # Route guard
```

---

## Phase 4: Core Features Implementation

### 1. Authentication Setup
- Enable Supabase Auth with email/password
- Create login page for admins and brand managers
- Implement protected routes for admin area
- Add auth state to header (show admin link when logged in)

### 2. Data Migration
- Create a seed script to migrate mock data to database
- Map existing mockData.ts structure to new tables

### 3. Replace Mock Data with Live Queries
Update existing components to use React Query + Supabase:
- `Products.tsx` - Fetch from `products` table
- `Brands.tsx` - Fetch from `brands` table  
- `BrandDetail.tsx` - Fetch brand and related products
- `FeaturedProducts.tsx` - Query featured products
- `FeaturedBrands.tsx` - Query brands with premium tier or featured placements

### 4. Admin Dashboard
- Overview cards: total brands, products, monthly views/clicks
- Quick actions: add brand, add product
- Recent activity feed

### 5. Brand Management
- Data table with search, filter, pagination
- Create/Edit brand form with image upload
- Subscription tier management
- Toggle active/inactive status

### 6. Product Management
- Data table with brand filter
- Create/Edit product form
- Featured toggle
- Affiliate URL management

### 7. Featured Placements
- Calendar view of active placements
- Create placement with date range
- Placement types: Homepage Hero, Brand of the Week, Seasonal, Category Highlight

### 8. Analytics Tracking
- Track page views on brand and product pages
- Track affiliate link clicks
- Create edge function to record events (bypasses RLS)
- Dashboard with charts:
  - Views over time (line chart)
  - Top brands by clicks (bar chart)
  - Conversion rates (affiliate clicks / views)

---

## Phase 5: Subscription Tier Features

### Tier Definitions
| Feature | Free | Premium | Enterprise |
|---------|------|---------|------------|
| Basic listing | Yes | Yes | Yes |
| Product limit | 5 | 25 | Unlimited |
| Featured placement | No | 1/month | Unlimited |
| Analytics access | Basic | Full | Full + Export |
| Brand of Week | No | Eligible | Priority |
| Custom branding | No | No | Yes |

### Implementation
- Add tier badge to brand cards
- Filter featured placement eligibility by tier
- Show upgrade prompts for free tier brands
- Create "For Brands" page explaining tiers

---

## Phase 6: Storage Setup

### Buckets
```sql
insert into storage.buckets (id, name, public) values 
  ('brand-assets', 'brand-assets', true),
  ('product-images', 'product-images', true);
```

### Policies
- Public read access for all images
- Authenticated upload for admins and brand managers

---

## Implementation Sequence

| Step | Description | Estimated Effort |
|------|-------------|------------------|
| 1 | Enable Lovable Cloud | Quick |
| 2 | Create database schema (all tables) | Medium |
| 3 | Set up RLS policies | Medium |
| 4 | Create Supabase client + auth hooks | Quick |
| 5 | Create login page + protected routes | Medium |
| 6 | Migrate mock data to database | Quick |
| 7 | Update existing pages to use live data | Medium |
| 8 | Build admin layout + dashboard | Medium |
| 9 | Build brand management CRUD | Medium |
| 10 | Build product management CRUD | Medium |
| 11 | Implement analytics tracking | Medium |
| 12 | Build analytics dashboard | Medium |
| 13 | Create featured placements manager | Medium |
| 14 | Add storage buckets + image upload | Quick |
| 15 | Create "For Brands" subscription page | Quick |

---

## Technical Highlights

### Scalability Considerations
- **Indexed analytics**: Efficient queries for large datasets
- **Separation of concerns**: Analytics in separate table, easy to move to dedicated analytics service later
- **Modular subscriptions**: Tier system can easily integrate with Stripe in Phase 3
- **Regional expansion ready**: Region column on brands/products supports future clones (FromTirol, etc.)

### Security
- Role-based access using secure server-side function
- RLS policies on all tables
- No sensitive data exposed client-side
- Admin status verified server-side, never in localStorage

### Performance
- React Query for caching and background updates
- Pagination on list views
- Optimistic updates in admin forms

---

## Ready to Implement
Shall I proceed with enabling Lovable Cloud and building this backend? I'll start with the database schema and work through the implementation sequence step by step.
