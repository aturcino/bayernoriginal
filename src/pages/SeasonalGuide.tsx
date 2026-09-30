import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { JournalArticleCard } from '@/components/journal/JournalArticleCard';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticles } from '@/hooks/useJournal';
import { useProducts } from '@/hooks/useProducts';
import { getSeasonalGuide } from '@/data/seasonalGuides';

const SeasonalGuide = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const guide = getSeasonalGuide(slug);
  const { data: articles, isLoading: articlesLoading } = useJournalArticles();
  const { data: products, isLoading: productsLoading } = useProducts();

  if (!guide) {
    return (
      <Layout>
        <SEO title={language === 'de' ? 'Guide nicht gefunden' : 'Guide not found'} noIndex />
        <div className="container-wide flex min-h-[55vh] flex-col items-center justify-center text-center">
          <h1 className="mb-4">{language === 'de' ? 'Guide nicht gefunden' : 'Guide not found'}</h1>
          <Button asChild variant="outline">
            <Link to="/blog">{language === 'de' ? 'Zum Journal' : 'Go to Journal'}</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const curatedArticles = guide.articleSlugs
    .map((articleSlug) => articles?.find((article) =>
      [article.slug, article.slug_en, article.slug_de].includes(articleSlug)
    ))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  const curatedProducts = guide.productSlugs
    .map((productSlug) => products?.find((product) => product.slug === productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const isLoading = articlesLoading || productsLoading;

  return (
    <Layout>
      <SEO
        title={guide.title[language]}
        description={guide.description[language]}
        url={`/guides/${guide.slug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: 'Journal', path: '/blog' },
          { name: guide.title[language], path: `/guides/${guide.slug}` },
        ]}
      />

      <header className="relative min-h-[68vh] overflow-hidden bg-muted">
        <img src={guide.image} alt={guide.imageAlt[language]} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/45 to-transparent" />
        <div className="container-wide relative flex min-h-[68vh] flex-col justify-between py-8 text-primary-foreground md:py-12">
          <Link to="/blog" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground">
            <ArrowLeft className="h-4 w-4" />
            {language === 'de' ? 'Zurück zum Journal' : 'Back to Journal'}
          </Link>
          <div className="max-w-3xl pb-4 md:pb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">{guide.eyebrow[language]}</p>
            <h1 className="mb-5 text-4xl text-primary-foreground md:text-6xl lg:text-7xl">{guide.title[language]}</h1>
            <p className="max-w-2xl text-base text-primary-foreground/90 md:text-xl">{guide.description[language]}</p>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-border py-12 md:py-16">
          <div className="container-wide grid gap-8 md:grid-cols-[1fr_2fr] md:items-start">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">BayernOriginal</p>
            <p className="max-w-3xl font-display text-2xl leading-relaxed md:text-3xl">{guide.introduction[language]}</p>
          </div>
        </section>

        {isLoading ? (
          <div className="flex min-h-[35vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {curatedArticles.length > 0 && (
              <section className="py-12 md:py-20">
                <div className="container-wide">
                  <div className="mb-8 flex items-end justify-between gap-4">
                    <h2>{guide.journalHeading[language]}</h2>
                    <Link to="/blog" className="hidden items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
                      {language === 'de' ? 'Alle Geschichten' : 'All stories'} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid gap-8 md:grid-cols-2">
                    {curatedArticles.map((article) => <JournalArticleCard key={article.id} article={article} />)}
                  </div>
                </div>
              </section>
            )}

            {curatedProducts.length > 0 && (
              <section className="section-alt py-12 md:py-20">
                <div className="container-wide">
                  <div className="mb-8 flex items-end justify-between gap-4">
                    <h2>{guide.productsHeading[language]}</h2>
                    <Link to="/products" className="hidden items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
                      {language === 'de' ? 'Zum Katalog' : 'Browse catalog'} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
                    {curatedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        <section className="border-t border-border py-12 text-center md:py-16">
          <div className="container-wide">
            <h2 className="mb-3">{language === 'de' ? 'Bayern weiter entdecken' : 'Keep exploring Bavaria'}</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              {language === 'de' ? 'Finden Sie Reiseziele und unabhängige Macher in allen Regionen.' : 'Find destinations and independent makers across every region.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild><Link to="/destinations">{language === 'de' ? 'Reiseziele' : 'Destinations'}</Link></Button>
              <Button asChild variant="outline"><Link to="/makers">{language === 'de' ? 'Macher' : 'Makers'}</Link></Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default SeasonalGuide;