-- Fix 1: Remove the admin policy that allows reading ALL user roles
-- Keep only the policy that allows users to read their own roles
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;

-- Fix 2: Create a public view for brands that excludes sensitive business data
-- First, create a view that excludes subscription information
CREATE OR REPLACE VIEW public.brands_public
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
FROM public.brands;

-- Grant SELECT on the view to all roles
GRANT SELECT ON public.brands_public TO anon, authenticated;

-- Fix 3: Update brands RLS policies to restrict public access
-- Drop the current public policy that exposes all data
DROP POLICY IF EXISTS "Anyone can view active brands" ON public.brands;

-- Create a more restrictive policy: Public can only see active brands via the view
-- But direct table access should be limited to admins and brand managers
CREATE POLICY "Brand managers can view their brand" 
ON public.brands 
FOR SELECT 
USING (is_brand_manager(auth.uid(), id));

-- Add a comment documenting the security design
COMMENT ON VIEW public.brands_public IS 'Public-facing view that excludes sensitive business data (subscription_tier, subscription_expires_at). Use this view for public-facing queries instead of the brands table directly.';