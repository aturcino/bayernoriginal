-- Add is_featured column to brands table
ALTER TABLE public.brands 
ADD COLUMN is_featured boolean DEFAULT false;

-- Mark sigikid and pureposition as featured
UPDATE public.brands SET is_featured = true WHERE slug IN ('sigikid', 'pureposition');