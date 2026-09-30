import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface JournalCategory {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  description_en: string | null;
  description_de: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  slug_en: string | null;
  slug_de: string | null;
  category_id: string | null;
  title_en: string;
  title_de: string;
  content_en: string;
  content_de: string;
  excerpt_en: string | null;
  excerpt_de: string | null;
  seo_title_en: string | null;
  seo_title_de: string | null;
  seo_description_en: string | null;
  seo_description_de: string | null;
  series_slug: string | null;
  is_partner_feature: boolean;
  image_url: string | null;
  author: string | null;
  published_at: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  category?: JournalCategory;
}

export function localizedSlug(article: Pick<JournalArticle, 'slug' | 'slug_en' | 'slug_de'>, language: 'en' | 'de') {
  return (language === 'de' ? article.slug_de : article.slug_en) || article.slug;
}

export function useJournalCategories() {
  return useQuery({
    queryKey: ['journal-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('journal_categories')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data as JournalCategory[];
    },
  });
}

export function useJournalArticles(categorySlug?: string, seriesSlug?: string) {
  return useQuery({
    queryKey: ['journal-articles', categorySlug, seriesSlug],
    queryFn: async () => {
      let query = supabase
        .from('journal_articles')
        .select(`
          *,
          category:journal_categories(*)
        `)
        .eq('is_published', true)
        .order('published_at', { ascending: false });

      if (categorySlug) {
        // First get the category ID
        const { data: category } = await supabase
          .from('journal_categories')
          .select('id')
          .eq('slug', categorySlug)
          .single();
        
        if (category) {
          query = query.eq('category_id', category.id);
        }
      }

      if (seriesSlug) {
        query = query.eq('series_slug', seriesSlug);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data as JournalArticle[];
    },
  });
}

export function useJournalArticle(slug: string) {
  return useQuery({
    queryKey: ['journal-article', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('journal_articles')
        .select(`
          *,
          category:journal_categories(*)
        `)
        .or(`slug.eq.${slug},slug_en.eq.${slug},slug_de.eq.${slug}`)
        .eq('is_published', true)
        .maybeSingle();

      if (error) throw error;
      return data as JournalArticle | null;
    },
    enabled: !!slug,
  });
}
