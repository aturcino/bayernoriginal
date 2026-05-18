
-- New categories
INSERT INTO public.journal_categories (slug, name_en, name_de, sort_order)
VALUES
  ('makers', 'Makers', 'Macher', 1),
  ('food-drink', 'Food & Drink', 'Essen & Trinken', 2)
ON CONFLICT (slug) DO NOTHING;

-- Get category ids and update articles
WITH cats AS (
  SELECT slug, id FROM public.journal_categories WHERE slug IN ('makers','food-drink','tradition-craft')
)
UPDATE public.journal_articles SET
  slug = 'last-family-lederhosen-tailor-garmisch',
  title_en = 'The last family Lederhosen tailor in Garmisch',
  title_de = 'Der letzte Familien-Lederhosenschneider in Garmisch',
  excerpt_en = 'Three generations, one workshop, and a waiting list that stretches six months. We visit the Rothbucher family in the Chiemgau.',
  excerpt_de = 'Drei Generationen, eine Werkstatt und eine Warteliste von sechs Monaten. Wir besuchen die Familie Rothbucher im Chiemgau.',
  category_id = (SELECT id FROM cats WHERE slug = 'makers'),
  published_at = now()
WHERE id = '7b32e09c-48b4-4d30-9bd6-b1f788f1657d';

WITH cats AS (
  SELECT slug, id FROM public.journal_categories WHERE slug IN ('makers','food-drink','tradition-craft')
)
UPDATE public.journal_articles SET
  slug = 'chiemgau-finest-dairy',
  title_en = 'Why Chiemgau produces Bavaria''s finest dairy',
  title_de = 'Warum der Chiemgau Bayerns beste Milchprodukte hervorbringt',
  excerpt_en = 'From alpine pastures to farmhouse cheese — the geography, the traditions, and the makers keeping it alive.',
  excerpt_de = 'Von der Alm bis zum Hofkäse — die Geografie, die Traditionen und die Macher, die sie am Leben halten.',
  category_id = (SELECT id FROM cats WHERE slug = 'food-drink'),
  published_at = now() - interval '1 day'
WHERE id = 'cb040b94-e495-4099-ba80-ea4be3a9284f';

WITH cats AS (
  SELECT slug, id FROM public.journal_categories WHERE slug IN ('makers','food-drink','tradition-craft')
)
UPDATE public.journal_articles SET
  slug = 'handmade-in-bavaria-2026',
  title_en = 'Handmade in Bavaria: what that actually means in 2026',
  title_de = 'Handgemacht in Bayern: Was das 2026 wirklich bedeutet',
  excerpt_en = 'Most ''Bavarian'' products are made abroad. We explain how to tell the difference — and who''s still doing it the right way.',
  excerpt_de = 'Die meisten „bayerischen“ Produkte werden im Ausland hergestellt. Wir erklären, wie man den Unterschied erkennt — und wer es noch richtig macht.',
  category_id = (SELECT id FROM cats WHERE slug = 'tradition-craft'),
  published_at = now() - interval '2 days'
WHERE id = 'c3af4558-1f2f-4e64-920e-a8d6ea56ed4c';

-- Brand descriptions
UPDATE public.brands SET
  description_en = 'Family spice makers from Regensburg, crafting bold Bavarian flavours for over 40 years.',
  description_de = 'Familien-Gewürzmacher aus Regensburg, die seit über 40 Jahren kräftige bayerische Aromen kreieren.'
WHERE slug = 'gewuerze-lodner';

UPDATE public.brands SET
  description_en = 'Independent craft brewery from the Chiemgau, making unfiltered Bavarian ales with local ingredients.',
  description_de = 'Unabhängige Craft-Brauerei aus dem Chiemgau, die ungefilterte bayerische Ales mit regionalen Zutaten braut.'
WHERE slug = 'camba-bavaria';

UPDATE public.brands SET
  description_en = 'Family-run bio apiary deep in the Bavarian Forest, producing raw organic honey the traditional way.',
  description_de = 'Familiengeführte Bio-Imkerei tief im Bayerischen Wald, die rohen Bio-Honig auf traditionelle Weise produziert.'
WHERE slug = 'bayerwaldhofladen';
