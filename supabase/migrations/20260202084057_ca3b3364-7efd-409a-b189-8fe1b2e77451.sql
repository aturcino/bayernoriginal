-- Add policy to allow public read access to active brands
-- This is needed so that the brands relation resolves when querying products
CREATE POLICY "Anyone can view active brands"
ON public.brands
FOR SELECT
USING (is_active = true);