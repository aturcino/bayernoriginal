ALTER TABLE public.brands ADD COLUMN admin_region text CHECK (admin_region IN ('oberbayern','niederbayern','oberpfalz','oberfranken','mittelfranken','unterfranken','schwaben'));
UPDATE public.brands SET admin_region = CASE
 WHEN slug IN ('herrmannsdorfer-landwerkstaetten','lowa','hofbraeu','lantenhammer','alpenhain','ayinger','klosterbrauerei-andechs','slyrs','porzellan-manufaktur-nymphenburg','hofpfisterei','meindl','kloster-ettal') THEN 'oberbayern'
 WHEN slug IN ('joska-glas','poschinger-glasmanufaktur','eisch-glas','theresienthal','riedenburger','schneider-weisse') THEN 'niederbayern'
 WHEN slug IN ('schlenkerla','fleischmann-blaue-maus','maisel-and-friends') THEN 'oberfranken'
 WHEN slug IN ('ortlieb') THEN 'mittelfranken'
 WHEN slug IN ('weingut-juliusspital','weingut-buergerspital','weingut-rudolf-fuerst','weingut-hans-wirsching') THEN 'unterfranken'
 WHEN slug IN ('haendlmaier','seltmann-weiden','neumarkter-lammsbraeu') THEN 'oberpfalz'
 WHEN slug IN ('riegele','imkerei-schad','baldauf-kaese') THEN 'schwaben'
END;
CREATE OR REPLACE VIEW public.brands_public AS SELECT id, slug, name, description_en, description_de, story_en, story_de, website, region, region_key, logo_url, cover_image_url, is_featured, is_active, subscription_tier, created_at, updated_at, shop_url, partner_plan, badges, town, destination_id, is_editors_pick, availability,
 CASE WHEN origin_note IS NOT NULL AND origin_note <> '' THEN origin_label ELSE NULL END AS origin_label,
 CASE WHEN editorial_selected THEN why_selected_en ELSE NULL END AS why_selected_en,
 CASE WHEN editorial_selected THEN why_selected_de ELSE NULL END AS why_selected_de,
 editorial_selected, has_webshop, admin_region
FROM public.brands WHERE is_active = true;