-- Fix: Remove the overly permissive policies just created that still expose all columns
-- Public access should ONLY be through the brands_public view

-- Drop the policies that expose subscription data
DROP POLICY IF EXISTS "Authenticated users can view active brand basic info for joins" ON public.brands;
DROP POLICY IF EXISTS "Anonymous users can view active brand basic info for joins" ON public.brands;

-- The brands table should only be directly accessible by:
-- 1. Admins (already exists: "Admins can view all brands")
-- 2. Brand managers for their own brand (already exists: "Brand managers can view their brand")

-- For public brand access, the application MUST use the brands_public view
-- The view uses SECURITY INVOKER so it doesn't bypass RLS
-- But since the view has WHERE is_active = true, and we grant SELECT to anon/authenticated,
-- they can access the filtered, safe columns through the view

-- Verify current policies on brands table - only these should exist for SELECT:
-- - "Admins can view all brands" (admin access)
-- - "Brand managers can view their brand" (owner access)

-- No changes needed - the migration just cleaned up the overly permissive policies