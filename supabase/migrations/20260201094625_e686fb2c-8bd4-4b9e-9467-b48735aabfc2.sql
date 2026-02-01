-- Drop the policy that exposes subscription data and recreate the view with security_definer
-- This is the correct approach: the view runs with elevated privileges but only exposes safe columns

-- First, drop the overly permissive policy
DROP POLICY IF EXISTS "Anyone can view active brands through public view" ON public.brands;

-- Drop the existing view
DROP VIEW IF EXISTS public.brands_public;

-- Recreate the view WITHOUT security_invoker (defaults to security_definer behavior for views)
-- This allows the view to access the brands table while hiding sensitive columns
CREATE VIEW public.brands_public AS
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

-- Grant SELECT on the view to anon and authenticated roles
GRANT SELECT ON public.brands_public TO anon, authenticated;