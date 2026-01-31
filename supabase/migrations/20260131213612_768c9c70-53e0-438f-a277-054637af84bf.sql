-- Fix: Remove public SELECT access to brands table to prevent subscription data exposure
-- Public access should only be through the brands_public view which excludes sensitive columns

-- Drop the "Anyone can view active brands" policy that exposes subscription_tier and subscription_expires_at
DROP POLICY IF EXISTS "Anyone can view active brands" ON public.brands;

-- Note: The brands_public view already exists and excludes subscription_tier and subscription_expires_at
-- Public queries should use the brands_public view instead of the brands table directly
-- Admin and brand manager SELECT policies remain in place for authorized access