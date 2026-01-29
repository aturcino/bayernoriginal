-- The brands_public view uses security_invoker=on, so it needs RLS access to brands table
-- We need to restore public read access for active brands, but the view excludes sensitive subscription data
-- Add back the public read policy for active brands
CREATE POLICY "Anyone can view active brands" 
ON public.brands 
FOR SELECT 
USING (is_active = true);