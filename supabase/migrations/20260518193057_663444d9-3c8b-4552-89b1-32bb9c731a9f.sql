
-- Add region_key to brands and destinations, backfill with mapping to 6 canonical regions
ALTER TABLE public.brands ADD COLUMN IF NOT EXISTS region_key text;
ALTER TABLE public.destinations ADD COLUMN IF NOT EXISTS region_key text;

-- Validation trigger (replaces a check constraint, per project rules)
CREATE OR REPLACE FUNCTION public.validate_region_key()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.region_key IS NOT NULL AND NEW.region_key NOT IN (
    'oberbayern','chiemgau','allgaeu','franken','bayerischer-wald','garmisch-zugspitze'
  ) THEN
    RAISE EXCEPTION 'Invalid region_key: %', NEW.region_key;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS validate_brands_region_key ON public.brands;
CREATE TRIGGER validate_brands_region_key
  BEFORE INSERT OR UPDATE ON public.brands
  FOR EACH ROW EXECUTE FUNCTION public.validate_region_key();

DROP TRIGGER IF EXISTS validate_destinations_region_key ON public.destinations;
CREATE TRIGGER validate_destinations_region_key
  BEFORE INSERT OR UPDATE ON public.destinations
  FOR EACH ROW EXECUTE FUNCTION public.validate_region_key();

-- Backfill destinations
UPDATE public.destinations SET region_key = CASE slug
  WHEN 'munich' THEN 'oberbayern'
  WHEN 'nuremberg' THEN 'franken'
  WHEN 'regensburg' THEN 'bayerischer-wald'
  WHEN 'augsburg' THEN 'allgaeu'
  WHEN 'bamberg' THEN 'franken'
  WHEN 'berchtesgaden' THEN 'chiemgau'
  WHEN 'chiemsee' THEN 'chiemgau'
  WHEN 'garmisch-partenkirchen' THEN 'garmisch-zugspitze'
  WHEN 'oberstdorf' THEN 'allgaeu'
  WHEN 'rothenburg-ob-der-tauber' THEN 'franken'
  WHEN 'starnberger-see' THEN 'oberbayern'
  WHEN 'tegernsee' THEN 'oberbayern'
  WHEN 'volkach' THEN 'franken'
  WHEN 'wuerzburg' THEN 'franken'
  WHEN 'ruhpolding' THEN 'chiemgau'
  WHEN 'dinkelsbuehl' THEN 'franken'
  WHEN 'lindau' THEN 'allgaeu'
  WHEN 'mittenwald' THEN 'garmisch-zugspitze'
  WHEN 'fuessen' THEN 'allgaeu'
  WHEN 'walchensee' THEN 'oberbayern'
  WHEN 'ingolstadt' THEN 'oberbayern'
  WHEN 'passau' THEN 'bayerischer-wald'
  ELSE region_key
END;

-- Backfill brands by slug
UPDATE public.brands SET region_key = CASE slug
  WHEN 'elly-seidl' THEN 'oberbayern'
  WHEN 'lebkuchen-schmidt' THEN 'franken'
  WHEN 'haendlmaier' THEN 'bayerischer-wald'
  WHEN 'baldauf-kaese' THEN 'allgaeu'
  WHEN 'hofbraeu' THEN 'oberbayern'
  WHEN 'alpenclassics' THEN 'oberbayern'
  WHEN 'lantenhammer' THEN 'oberbayern'
  WHEN 'sigikid' THEN 'franken'
  WHEN 'pureposition' THEN 'oberbayern'
  WHEN 'maisel-and-friends' THEN 'franken'
  WHEN 'riedenburger' THEN 'bayerischer-wald'
  WHEN 'herrmannsdorfer-landwerkstaetten' THEN 'oberbayern'
  WHEN 'camba-bavaria' THEN 'chiemgau'
  WHEN 'imkerei-schad' THEN 'allgaeu'
  WHEN 'gewuerze-lodner' THEN 'allgaeu'
  WHEN 'bayerwaldhofladen' THEN 'bayerischer-wald'
  WHEN 'lowa' THEN 'oberbayern'
  ELSE region_key
END;

-- Update brands_public view if it exists
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_views WHERE schemaname='public' AND viewname='brands_public') THEN
    EXECUTE 'DROP VIEW public.brands_public';
  END IF;
END$$;

CREATE VIEW public.brands_public AS
SELECT id, slug, name, description_en, description_de, story_en, story_de,
       website, region, region_key, logo_url, cover_image_url, is_featured, is_active,
       subscription_tier, created_at, updated_at
FROM public.brands
WHERE is_active = true;

GRANT SELECT ON public.brands_public TO anon, authenticated;
