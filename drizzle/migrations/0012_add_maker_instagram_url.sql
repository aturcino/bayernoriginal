ALTER TABLE public.brands
  ADD COLUMN instagram_url text;

COMMENT ON COLUMN public.brands.instagram_url IS 'Optional public Instagram profile URL shown on maker cards.';

CREATE OR REPLACE VIEW public.brands_public AS
SELECT
  id,
  slug,
  name,
  description_en,
  description_de,
  story_en,
  story_de,
  website,
  region,
  region_key,
  logo_url,
  cover_image_url,
  is_featured,
  is_active,
  subscription_tier,
  created_at,
  updated_at,
  shop_url,
  partner_plan,
  badges,
  town,
  destination_id,
  is_editors_pick,
  availability,
  CASE
    WHEN origin_note IS NOT NULL AND origin_note <> ''::text THEN origin_label
    ELSE NULL::text
  END AS origin_label,
  CASE
    WHEN editorial_selected THEN why_selected_en
    ELSE NULL::text
  END AS why_selected_en,
  CASE
    WHEN editorial_selected THEN why_selected_de
    ELSE NULL::text
  END AS why_selected_de,
  editorial_selected,
  has_webshop,
  admin_region,
  featured_rank,
  instagram_url
FROM public.brands
WHERE is_active = true;