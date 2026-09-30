import { Link, useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalCategories, useJournalArticles, localizedSlug } from '@/hooks/useJournal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Heart, Hammer, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';

const iconMap: { [key: string]: React.ElementType } = {
  Heart,
  Hammer,
  Sparkles,
  Calendar,
};

const Journal = () => {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const categorySlug = searchParams.get('category') || undefined;
  
  const { data: categories, isLoading: categoriesLoading } = useJournalCategories();
  const { data: articles, isLoading: articlesLoading } = useJournalArticles(categorySlug);

  const activeCategory = categories?.find(c => c.slug === categorySlug);
  const isLoading = categoriesLoading || articlesLoading;

  const pageTitle = language === 'de' ? 'Journal' : 'Journal';
  const pageDescription = language === 'de' 
    ? 'Entdecken Sie Geschichten über bayerische Kultur, Tradition und modernen Lebensstil.'
    : 'Discover stories about Bavarian culture, tradition, and modern lifestyle.';

  return (
    <Layout>
      <SEO 
        title={activeCategory 
          ? (language === 'de' ? activeCategory.name_de : activeCategory.name_en)
          : pageTitle}
        description={activeCategory
          ? (language === 'de' ? activeCategory.description_de : activeCategory.description_en) || pageDescription
          : pageDescription}
        url={categorySlug ? `/blog?category=${categorySlug}` : '/blog'}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: 'Journal', path: '/blog' },
        ]}
      />

      <div className="container-wide py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            {pageTitle}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {pageDescription}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Link to="/blog">
            <Badge 
              variant={!categorySlug ? "default" : "outline"}
              className="px-4 py-2 text-sm cursor-pointer hover:bg-primary/90 transition-colors"
            >
              {language === 'de' ? 'Alle' : 'All'}
            </Badge>
          </Link>
          {categories?.map((category) => {
            const Icon = iconMap[category.icon || ''] || Heart;
            return (
              <Link key={category.id} to={`/blog?category=${category.slug}`}>
                <Badge 
                  variant={categorySlug === category.slug ? "default" : "outline"}
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {language === 'de' ? category.name_de : category.name_en}
                </Badge>
              </Link>
            );
          })}
        </div>

        {/* Active Category Description */}
        {activeCategory && (
          <div className="text-center mb-12 p-6 bg-muted/50 rounded-xl">
            <h2 className="font-display text-2xl font-semibold mb-2">
              {language === 'de' ? activeCategory.name_de : activeCategory.name_en}
            </h2>
            <p className="text-muted-foreground">
              {language === 'de' ? activeCategory.description_de : activeCategory.description_en}
            </p>
          </div>
        )}

        {/* Articles Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : articles && articles.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => {
              const CategoryIcon = article.category?.icon 
                ? iconMap[article.category.icon] || Heart 
                : Heart;
              
              return (
                <Link 
                  key={article.id} 
                  to={`/blog/${localizedSlug(article, language)}`}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <Card className="h-full overflow-hidden card-hover">
                    {article.image_url && (
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={article.image_url} 
                          alt={language === 'de' ? article.title_de : article.title_en}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      {article.category && (
                        <div className="flex items-center gap-2 mb-3">
                          <CategoryIcon className="h-4 w-4 text-primary" />
                          <span className="text-sm text-primary font-medium">
                            {language === 'de' ? article.category.name_de : article.category.name_en}
                          </span>
                        </div>
                      )}
                      <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {language === 'de' ? article.title_de : article.title_en}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {language === 'de' ? article.excerpt_de : article.excerpt_en}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {article.published_at && format(
                            new Date(article.published_at), 
                            'MMM d, yyyy',
                            { locale: language === 'de' ? de : enUS }
                          )}
                        </span>
                        <span className="text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                          {language === 'de' ? 'Lesen' : 'Read'}
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {language === 'de' 
                ? 'Noch keine Artikel in dieser Kategorie.' 
                : 'No articles in this category yet.'}
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Journal;
