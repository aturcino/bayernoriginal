ALTER TABLE public.journal_articles
  ADD COLUMN IF NOT EXISTS seo_title_en TEXT,
  ADD COLUMN IF NOT EXISTS seo_title_de TEXT,
  ADD COLUMN IF NOT EXISTS seo_description_en TEXT,
  ADD COLUMN IF NOT EXISTS seo_description_de TEXT,
  ADD COLUMN IF NOT EXISTS slug_en TEXT,
  ADD COLUMN IF NOT EXISTS slug_de TEXT;

UPDATE public.journal_articles SET slug_en = COALESCE(slug_en, slug), slug_de = COALESCE(slug_de, slug);

CREATE UNIQUE INDEX IF NOT EXISTS journal_articles_slug_en_key ON public.journal_articles (slug_en);
CREATE UNIQUE INDEX IF NOT EXISTS journal_articles_slug_de_key ON public.journal_articles (slug_de);