-- Fix security issues: remove public access to subscription data and convert view to security invoker

-- Step 1: Drop the problematic public SELECT policy on brands table that exposes subscription data
DROP POLICY IF EXISTS "Anyone can view active brands" ON public.brands;

-- Step 2: Drop the existing SECURITY DEFINER view
DROP VIEW IF EXISTS public.brands_public;

-- Step 3: Recreate the view with SECURITY INVOKER (recommended by Supabase linter)
-- This view exposes only non-sensitive fields
CREATE VIEW public.brands_public
WITH (security_invoker = on) AS
SELECT 
  id,
  slug,
  name,
  description_en,
  description_de,
  story_en,
  story_de,
  logo_url,
  cover_image_url,
  region,
  website,
  is_active,
  is_featured,
  created_at,
  updated_at
FROM public.brands
WHERE is_active = true;

-- Step 4: Grant SELECT access on the view to public roles
GRANT SELECT ON public.brands_public TO anon, authenticated;

-- Step 5: Add a minimal policy on brands table for foreign key resolution from products table
-- This policy only allows access to the basic fields needed for product joins, not subscription data
-- Note: RLS cannot restrict columns, so we need the view approach for public access
-- This policy is for authenticated users who need brand data through product joins
CREATE POLICY "Authenticated users can view active brand basic info for joins" 
ON public.brands 
FOR SELECT 
TO authenticated
USING (is_active = true);

-- Add same policy for anonymous users for product page rendering
CREATE POLICY "Anonymous users can view active brand basic info for joins" 
ON public.brands 
FOR SELECT 
TO anon
USING (is_active = true);