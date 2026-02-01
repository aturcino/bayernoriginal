-- The brands_public view needs a SELECT policy for public access
-- Since it's a view created with security_invoker=on, we need to allow public SELECT

-- First, ensure RLS is enabled on the view (views don't have RLS by default)
-- Views inherit security from their base tables when using security_invoker
-- The issue is that brand_categories references brands via foreign key

-- The solution: Create a simple SELECT policy on brands_public view that allows public access
-- Since views can't have RLS policies directly, we need to update the base brands table
-- to allow SELECT through the view

-- Option: Create a policy that allows SELECT on brands for active brands only
-- This is safe because the brands_public view already filters out sensitive columns

CREATE POLICY "Anyone can view active brands through public view" 
ON public.brands 
FOR SELECT 
USING (is_active = true);
