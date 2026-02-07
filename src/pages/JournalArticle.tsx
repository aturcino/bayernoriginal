import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticle } from '@/hooks/useJournal';
import { Loader2, ArrowLeft, Heart, Hammer, Sparkles, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';

const iconMap: { [key: string]: React.ElementType } = {
  Heart,
  Hammer,
  Sparkles,
  Calendar,
};

const JournalArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { data: article, isLoading, error } = useJournalArticle(slug || '');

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
  const CategoryIcon = article.category?.icon 
    ? iconMap[article.category.icon] || Heart 
    : Heart;

  // Convert newlines to paragraphs
  const paragraphs = content.split('\n\n').filter(p => p.trim());

  return (
    <Layout>
      <SEO 
        title={title}
        description={excerpt || undefined}
        url={`/blog/${article.slug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
        type="article"
        image={article.image_url || undefined}
      />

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
        <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-foreground/90 leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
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
