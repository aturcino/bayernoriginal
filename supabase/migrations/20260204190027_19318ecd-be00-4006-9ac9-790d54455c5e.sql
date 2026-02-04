-- Add public SELECT policy for active brands
CREATE POLICY "Public can view active brands"
ON public.brands
FOR SELECT
USING (is_active = true);