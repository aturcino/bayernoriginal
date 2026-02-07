-- Create journal_categories table
CREATE TABLE public.journal_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_de TEXT NOT NULL,
  description_en TEXT,
  description_de TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create journal_articles table
CREATE TABLE public.journal_articles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  category_id UUID REFERENCES public.journal_categories(id) ON DELETE SET NULL,
  title_en TEXT NOT NULL,
  title_de TEXT NOT NULL,
  content_en TEXT NOT NULL,
  content_de TEXT NOT NULL,
  excerpt_en TEXT,
  excerpt_de TEXT,
  image_url TEXT,
  author TEXT,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.journal_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_articles ENABLE ROW LEVEL SECURITY;

-- RLS policies for journal_categories (public read, admin write)
CREATE POLICY "Anyone can view journal categories"
  ON public.journal_categories FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage journal categories"
  ON public.journal_categories FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policies for journal_articles (public read published, admin write)
CREATE POLICY "Anyone can view published articles"
  ON public.journal_articles FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can view all articles"
  ON public.journal_articles FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage articles"
  ON public.journal_articles FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_journal_categories_updated_at
  BEFORE UPDATE ON public.journal_categories
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_journal_articles_updated_at
  BEFORE UPDATE ON public.journal_articles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert the 4 journal categories
INSERT INTO public.journal_categories (slug, name_en, name_de, description_en, description_de, icon, sort_order) VALUES
('bavarian-culture-identity', 'Bavarian Culture & Identity', 'Bayerische Kultur & Identität', 'Exploring what Bavaria stands for culturally and emotionally—identity, values, Heimat, and the Bavarian mindset.', 'Was Bayern kulturell und emotional ausmacht—Identität, Werte, Heimat und die bayerische Denkweise.', 'Heart', 1),
('tradition-craft', 'Tradition & Craft', 'Tradition & Handwerk', 'Highlighting authenticity, heritage, and quality—traditional clothing, craftsmanship, and regional production.', 'Authentizität, Erbe und Qualität—traditionelle Kleidung, Handwerkskunst und regionale Produktion.', 'Hammer', 2),
('modern-bavarian-lifestyle', 'Modern Bavarian Lifestyle', 'Moderner Bayerischer Lebensstil', 'Showing that Bavaria is contemporary, relevant, and evolving—modern fashion, young generations, and urban life.', 'Bayern ist zeitgemäß, relevant und entwickelt sich weiter—moderne Mode, junge Generationen und urbanes Leben.', 'Sparkles', 3),
('seasonal-festive', 'Seasonal & Festive Bavaria', 'Saisonales & Festliches Bayern', 'Capturing recurring moments throughout the year—Volksfeste, Oktoberfest, Christmas traditions, and seasonal customs.', 'Die besonderen Momente des Jahres—Volksfeste, Oktoberfest, Weihnachtstraditionen und saisonale Bräuche.', 'Calendar', 4);

-- Insert the first article
INSERT INTO public.journal_articles (slug, category_id, title_en, title_de, content_en, content_de, excerpt_en, excerpt_de, author, is_published, published_at)
SELECT 
  'is-bavaria-a-lifestyle',
  id,
  'Is Bavaria a Lifestyle? Between Tradition, Pride, and Modern Life',
  'Ist Bayern ein Lebensstil? Zwischen Tradition, Stolz und modernem Leben',
  E'Bavaria is often associated with clear images: alpine landscapes, traditional clothing, hearty food, and strong customs. But for many people who live here—or feel connected to the region—Bavaria is more than a place or a collection of traditions. It is a lifestyle shaped by values, attitudes, and a distinct way of balancing past and present.\n\nAt the heart of Bavarian life lies a deep respect for tradition. Customs are not treated as relics, but as living practices. From local festivals and regional cuisine to craftsmanship and dialects, tradition provides continuity and identity. It creates a sense of belonging that connects generations. Importantly, these traditions are often lived quietly and naturally, not as staged folklore but as part of everyday life.\n\nClosely linked to this is a strong sense of pride. Bavarian pride is less about exclusion and more about confidence in one''s roots. It shows in the care for regional products, the preference for local quality, and the willingness to stand by established values such as reliability, craftsmanship, and community. This pride does not require loud declarations; it is expressed through actions, habits, and choices.\n\nAt the same time, modern Bavaria is far from traditionalist in a narrow sense. Cities like Munich, Regensburg, or Nuremberg are hubs of innovation, technology, and international exchange. Young generations reinterpret heritage in their own way—mixing traditional elements with contemporary fashion, design, and lifestyles. Wearing Tracht at a festival one day and modern streetwear the next is no contradiction. It reflects a flexible identity that adapts without losing its core.\n\nThis balance is what makes Bavaria feel like a lifestyle rather than a static concept. It values quality over speed, substance over trends, and authenticity over imitation. Whether in food, clothing, or work, there is an emphasis on things that last. This mindset resonates increasingly beyond regional borders, especially in a time when many people seek meaning, reliability, and a sense of place.\n\nUltimately, Bavaria as a lifestyle is not about fitting a stereotype. It is about combining respect for tradition with openness to change, grounded pride with modern thinking. For those who live it—or choose it—it offers a way of life that feels both rooted and relevant in today''s world.',
  E'Bayern wird oft mit klaren Bildern assoziiert: Alpenlandschaften, traditionelle Kleidung, herzhaftes Essen und starke Bräuche. Aber für viele Menschen, die hier leben—oder sich der Region verbunden fühlen—ist Bayern mehr als ein Ort oder eine Sammlung von Traditionen. Es ist ein Lebensstil, geprägt von Werten, Einstellungen und einer besonderen Art, Vergangenheit und Gegenwart in Balance zu halten.\n\nIm Herzen des bayerischen Lebens liegt ein tiefer Respekt vor der Tradition. Bräuche werden nicht als Relikte behandelt, sondern als lebendige Praktiken. Von lokalen Festen und regionaler Küche bis hin zu Handwerkskunst und Dialekten bietet Tradition Kontinuität und Identität. Sie schafft ein Zugehörigkeitsgefühl, das Generationen verbindet. Wichtig ist, dass diese Traditionen oft still und natürlich gelebt werden, nicht als inszenierte Folklore, sondern als Teil des Alltags.\n\nEng damit verbunden ist ein starkes Gefühl des Stolzes. Bayerischer Stolz bedeutet weniger Ausgrenzung als vielmehr Selbstvertrauen in die eigenen Wurzeln. Er zeigt sich in der Sorgfalt für regionale Produkte, der Vorliebe für lokale Qualität und der Bereitschaft, zu etablierten Werten wie Zuverlässigkeit, Handwerkskunst und Gemeinschaft zu stehen. Dieser Stolz braucht keine lauten Bekundungen; er drückt sich durch Handlungen, Gewohnheiten und Entscheidungen aus.\n\nGleichzeitig ist das moderne Bayern alles andere als traditionalistisch im engen Sinne. Städte wie München, Regensburg oder Nürnberg sind Zentren für Innovation, Technologie und internationalen Austausch. Junge Generationen interpretieren das Erbe auf ihre eigene Weise neu—sie mischen traditionelle Elemente mit zeitgenössischer Mode, Design und Lebensstilen. An einem Tag Tracht auf einem Fest zu tragen und am nächsten moderne Streetwear ist kein Widerspruch. Es spiegelt eine flexible Identität wider, die sich anpasst, ohne ihren Kern zu verlieren.\n\nDiese Balance macht Bayern eher zu einem Lebensstil als zu einem statischen Konzept. Es schätzt Qualität über Geschwindigkeit, Substanz über Trends und Authentizität über Imitation. Ob bei Essen, Kleidung oder Arbeit—es liegt ein Schwerpunkt auf Dingen, die Bestand haben. Diese Denkweise findet zunehmend Anklang über regionale Grenzen hinaus, besonders in einer Zeit, in der viele Menschen nach Sinn, Zuverlässigkeit und einem Gefühl von Zugehörigkeit suchen.\n\nLetztendlich geht es beim bayerischen Lebensstil nicht darum, einem Stereotyp zu entsprechen. Es geht darum, Respekt vor der Tradition mit Offenheit für Veränderung zu verbinden, verwurzelten Stolz mit modernem Denken. Für diejenigen, die ihn leben—oder sich dafür entscheiden—bietet er eine Lebensweise, die sich sowohl verwurzelt als auch relevant in der heutigen Welt anfühlt.',
  'Bavaria is more than a place—it is a lifestyle shaped by values, attitudes, and a distinct way of balancing past and present.',
  'Bayern ist mehr als ein Ort—es ist ein Lebensstil, geprägt von Werten, Einstellungen und einer besonderen Art, Vergangenheit und Gegenwart in Balance zu halten.',
  'BayernOriginal',
  true,
  now()
FROM public.journal_categories
WHERE slug = 'bavarian-culture-identity';