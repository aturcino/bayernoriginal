import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticle } from '@/hooks/useJournal';
import { Loader2, ArrowLeft, Heart, Hammer, Sparkles, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { JournalSeriesLabel } from '@/components/journal/JournalSeries';
import { PartnerFeatureDisclosure } from '@/components/PartnerFeatureDisclosure';
import { trackEvent } from '@/lib/analytics';

const iconMap: { [key: string]: React.ElementType } = {
  Heart,
  Hammer,
  Sparkles,
  Calendar,
};

// Per-article OG images (1216x640, optimized for social previews).
// Keyed by canonical slug; matched against slug, slug_en, and slug_de.
const OG_IMAGES: Record<string, string> = {
  'last-family-lederhosen-tailor-garmisch': '/og/journal-lederhosen-tailor.jpg',
  'chiemgau-finest-dairy': '/og/journal-chiemgau-dairy.jpg',
  'handmade-in-bavaria-2026': '/og/journal-handmade-bavaria-2026.jpg',
};

const JournalArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { data: article, isLoading, error } = useJournalArticle(slug || '');
  const trackedPartnerArticle = useRef<string | null>(null);

  useEffect(() => {
    if (!article?.is_partner_feature || trackedPartnerArticle.current === article.id) return;
    trackedPartnerArticle.current = article.id;
    trackEvent({
      name: 'partner_content_view',
      params: {
        content_type: 'article',
        content_id: article.slug,
        series_slug: article.series_slug || 'none',
      },
    });
  }, [article]);

  if (isLoading) {
    return (
      <Layout>
        <div className="container-wide py-20 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (error || !article) {
    return (
      <Layout>
        <SEO 
          title={language === 'de' ? 'Artikel nicht gefunden' : 'Article Not Found'}
          noIndex
        />
        <div className="container-wide py-20 text-center">
          <h1 className="font-display text-3xl font-semibold mb-4">
            {language === 'de' ? 'Artikel nicht gefunden' : 'Article Not Found'}
          </h1>
          <p className="text-muted-foreground mb-8">
            {language === 'de' 
              ? 'Der gewünschte Artikel existiert nicht oder wurde entfernt.'
              : 'The article you are looking for does not exist or has been removed.'}
          </p>
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === 'de' ? 'Zurück zum Journal' : 'Back to Journal'}
          </Link>
        </div>
      </Layout>
    );
  }

  const title = language === 'de' ? article.title_de : article.title_en;
  const content = language === 'de' ? article.content_de : article.content_en;
  const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;
  const seoTitle = (language === 'de' ? article.seo_title_de : article.seo_title_en) || title;
  const seoDescription = (language === 'de' ? article.seo_description_de : article.seo_description_en) || excerpt || undefined;
  const localizedSlugValue = (language === 'de' ? article.slug_de : article.slug_en) || article.slug;
  const CategoryIcon = article.category?.icon 
    ? iconMap[article.category.icon] || Heart 
    : Heart;

  // Convert newlines to paragraphs
  const paragraphs = content.split('\n\n').filter(p => p.trim());

  const articleUrl = `https://www.bayernoriginal.de/blog/${localizedSlugValue}`;
  const ogPath =
    OG_IMAGES[article.slug] ||
    (article.slug_en && OG_IMAGES[article.slug_en]) ||
    (article.slug_de && OG_IMAGES[article.slug_de]);
  const ogImage = ogPath ? `https://www.bayernoriginal.de${ogPath}` : article.image_url || undefined;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: excerpt || seoDescription,
    image: article.image_url ? [article.image_url] : undefined,
    datePublished: article.published_at || undefined,
    dateModified: article.published_at || undefined,
    author: article.author ? { '@type': 'Person', name: article.author } : { '@type': 'Organization', name: 'BayernOriginal' },
    publisher: {
      '@type': 'Organization',
      name: 'BayernOriginal',
      logo: { '@type': 'ImageObject', url: 'https://www.bayernoriginal.de/og-image.jpg' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    inLanguage: language === 'de' ? 'de-DE' : 'en-US',
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bayernoriginal.de/' },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: 'https://www.bayernoriginal.de/blog' },
      { '@type': 'ListItem', position: 3, name: title, item: articleUrl },
    ],
  };

  return (
    <Layout>
      <SEO 
        title={seoTitle}
        description={seoDescription}
        url={`/blog/${localizedSlugValue}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
        type="article"
        image={ogImage}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      </Helmet>


      <article className="container-wide py-12 md:py-20">
        {/* Back Link */}
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          {language === 'de' ? 'Zurück zum Journal' : 'Back to Journal'}
        </Link>

        {/* Article Header */}
        <header className="max-w-3xl mx-auto text-center mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
            {article.series_slug && <JournalSeriesLabel slug={article.series_slug} language={language} linked />}
            {article.is_partner_feature && <PartnerFeatureDisclosure compact />}
          </div>
          {article.category && (
            <Link 
              to={`/blog?category=${article.category.slug}`}
              className="inline-flex items-center gap-2 text-primary hover:underline mb-4"
            >
              <CategoryIcon className="h-4 w-4" />
              <span className="text-sm font-medium">
                {language === 'de' ? article.category.name_de : article.category.name_en}
              </span>
            </Link>
          )}
          
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 leading-tight">
            {title}
          </h1>

          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            {article.author && (
              <span>{article.author}</span>
            )}
            {article.published_at && (
              <>
                <span>•</span>
                <time dateTime={article.published_at}>
                  {format(
                    new Date(article.published_at), 
                    'MMMM d, yyyy',
                    { locale: language === 'de' ? de : enUS }
                  )}
                </time>
              </>
            )}
          </div>
        </header>

        {/* Featured Image */}
        {article.image_url && (
          <div className="max-w-4xl mx-auto mb-12">
            <img 
              src={article.image_url} 
              alt={title}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        )}

        {/* Article Content */}
        <div className="max-w-3xl mx-auto">
          {article.is_partner_feature && (
            <div className="mb-10">
              <PartnerFeatureDisclosure />
            </div>
          )}
          {paragraphs.map((paragraph, index) => {
            const trimmed = paragraph.trim();
            
            // Detect section headers (ALL CAPS lines)
            if (/^[A-ZÄÖÜ0-9\s&/''.–-]+$/.test(trimmed) && trimmed.length > 3 && trimmed.length < 80) {
              return (
                <h2 key={index} className="font-display text-xl md:text-2xl font-semibold mt-12 mb-6 text-foreground tracking-wide">
                  {trimmed}
                </h2>
              );
            }

            // Detect venue entries (Name — Address pattern)
            const venueMatch = trimmed.match(/^(.+?)\s—\s(.+)$/);
            if (venueMatch) {
              return (
                <p key={index} className="text-foreground/90 leading-relaxed mb-4 pl-4 border-l-2 border-primary/20">
                  <span className="font-semibold text-foreground">{venueMatch[1]}</span>
                  <span className="text-muted-foreground"> — {venueMatch[2]}</span>
                </p>
              );
            }

            return (
              <p key={index} className="text-foreground/90 leading-relaxed mb-6 text-lg">
                {trimmed}
              </p>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="max-w-3xl mx-auto mt-16 pt-8 border-t">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === 'de' ? 'Weitere Artikel entdecken' : 'Discover more articles'}
          </Link>
        </footer>
      </article>
    </Layout>
  );
};

export default JournalArticle;
