-- Remove the public SELECT policy on brands table that exposes sensitive business data
-- Public users should access brand data through the brands_public view instead
DROP POLICY IF EXISTS "Public can view active brands" ON public.brands;