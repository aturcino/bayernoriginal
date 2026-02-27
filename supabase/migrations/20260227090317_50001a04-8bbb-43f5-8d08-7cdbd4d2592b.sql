
-- Destination categories (Alpine Towns, Historic Cities, etc.)
CREATE TABLE public.destination_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_de TEXT NOT NULL,
  description_en TEXT,
  description_de TEXT,
  icon TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.destination_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view destination categories"
  ON public.destination_categories FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage destination categories"
  ON public.destination_categories FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Destinations (cities/towns)
CREATE TABLE public.destinations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES public.destination_categories(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_de TEXT NOT NULL,
  teaser_en TEXT,
  teaser_de TEXT,
  content_en TEXT,
  content_de TEXT,
  region TEXT,
  image_url TEXT,
  latitude NUMERIC,
  longitude NUMERIC,
  population INTEGER,
  highlights_en TEXT[],
  highlights_de TEXT[],
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published destinations"
  ON public.destinations FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can view all destinations"
  ON public.destinations FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage destinations"
  ON public.destinations FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Triggers for updated_at
CREATE TRIGGER update_destination_categories_updated_at
  BEFORE UPDATE ON public.destination_categories
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_destinations_updated_at
  BEFORE UPDATE ON public.destinations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
