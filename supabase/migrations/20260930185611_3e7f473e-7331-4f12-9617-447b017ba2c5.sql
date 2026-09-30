ALTER TABLE public.journal_articles
ADD COLUMN series_slug text,
ADD COLUMN is_partner_feature boolean NOT NULL DEFAULT false;

ALTER TABLE public.journal_articles
ADD CONSTRAINT journal_articles_series_slug_check
CHECK (
  series_slug IS NULL OR series_slug IN (
    'maker-of-the-week',
    'bavaria-at-home',
    'made-for-the-mountains',
    'bavarian-gift-guide'
  )
);