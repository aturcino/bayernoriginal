-- Fix: The SECURITY INVOKER view won't work for public users because they can't access brands table
-- We need to use a SECURITY DEFINER view (or function) to provide safe public access to filtered brand data
-- This is the recommended pattern for exposing a subset of columns to public users

-- Drop the current SECURITY INVOKER view
DROP VIEW IF EXISTS public.brands_public;

-- Recreate as SECURITY DEFINER view (WITHOUT security_invoker option = defaults to SECURITY DEFINER)
-- This allows the view to access the brands table even though public users can't access it directly
-- The view only exposes non-sensitive columns, hiding subscription_tier and subscription_expires_at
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

-- Grant SELECT access on the view to public roles
GRANT SELECT ON public.brands_public TO anon, authenticated;

-- Add a comment explaining why SECURITY DEFINER is used intentionally
COMMENT ON VIEW public.brands_public IS 
'SECURITY DEFINER view that exposes only non-sensitive brand fields to public users. 
Intentionally uses SECURITY DEFINER to bypass RLS on the brands table.
This is safe because the view explicitly excludes sensitive fields: subscription_tier, subscription_expires_at.
Base brands table is protected by RLS - only admins and brand managers can access it directly.';