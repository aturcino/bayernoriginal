import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { JournalArticleCard } from '@/components/journal/JournalArticleCard';
import { SeasonalGuideToolbar, type GuideContentType } from '@/components/seasonal/SeasonalGuideToolbar';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticles } from '@/hooks/useJournal';
import { useProducts } from '@/hooks/useProducts';
import { getSeasonalGuide } from '@/data/seasonalGuides';
import { trackEvent } from '@/lib/analytics';
import { GuideEnquiry } from '@/components/seasonal/GuideEnquiry';

const BASE_URL = 'https://www.bayernoriginal.de';

const SeasonalGuide = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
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
  const curatedProducts = [...guide.productSlugs, ...(guide.productGroups?.flatMap((g) => g.slugs) ?? [])]
    .map((productSlug) => products?.find((product) => product.slug === productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const isLoading = articlesLoading || productsLoading;

  const categoryOptions = (() => {
    const options = new Map<string, { value: string; label: string }>();
    curatedArticles.forEach((article) => {
      if (article.category) options.set(article.category.slug, {
        value: article.category.slug,
        label: language === 'de' ? article.category.name_de : article.category.name_en,
      });
    });
    curatedProducts.forEach((product) => {
      if (product.categories) options.set(product.categories.slug, {
        value: product.categories.slug,
        label: language === 'de' ? product.categories.name_de : product.categories.name_en,
      });
    });
    return [...options.values()].sort((a, b) => a.label.localeCompare(b.label, language));
  })();

  const regionOptions = [...new Set(curatedProducts
    .map((product) => product.region)
    .filter((region): region is string => Boolean(region)))]
    .sort((a, b) => a.localeCompare(b, language))
    .map((region) => ({ value: region, label: region }));

  const requestedType = searchParams.get('type');
  const contentType: GuideContentType = requestedType === 'stories' || requestedType === 'products' ? requestedType : 'all';
  const requestedCategory = searchParams.get('category') || '';
  const activeCategory = categoryOptions.some((option) => option.value === requestedCategory) ? requestedCategory : '';
  const requestedRegion = searchParams.get('region') || '';
  const activeRegion = regionOptions.some((option) => option.value === requestedRegion) ? requestedRegion : '';
  const hasActiveFilters = contentType !== 'all' || Boolean(activeCategory) || Boolean(activeRegion);

  const visibleArticles = contentType === 'products' || activeRegion
    ? []
    : curatedArticles.filter((article) => !activeCategory || article.category?.slug === activeCategory);
  const visibleProducts = contentType === 'stories'
    ? []
    : curatedProducts.filter((product) =>
      (!activeCategory || product.categories?.slug === activeCategory) &&
      (!activeRegion || product.region === activeRegion)
    );
  const hasVisibleContent = visibleArticles.length > 0 || visibleProducts.length > 0;
  const shareUrl = `${BASE_URL}${location.pathname}${location.search}`;
  const emailSubject = guide.title[language];
  const emailBody = language === 'de'
    ? `Diesen BayernOriginal Guide ansehen: ${shareUrl}`
    : `Explore this BayernOriginal guide: ${shareUrl}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const updateFilter = (filter: 'type' | 'category' | 'region', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || (filter === 'type' && value === 'all')) next.delete(filter);
    else next.set(filter, value);
    setSearchParams(next, { replace: true });
    trackEvent({ name: 'seasonal_guide_filter', params: { guide_slug: guide.slug, filter_name: filter, filter_value: value || 'all' } });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
    trackEvent({ name: 'seasonal_guide_filter', params: { guide_slug: guide.slug, filter_name: 'reset', filter_value: 'all' } });
  };

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success(language === 'de' ? 'Link kopiert' : 'Link copied');
      trackEvent({ name: 'seasonal_guide_share', params: { guide_slug: guide.slug, method: 'copy', filtered: hasActiveFilters } });
    } catch {
      toast.error(language === 'de' ? 'Link konnte nicht kopiert werden' : 'Could not copy link');
    }
  };

  return (
    <Layout>
      <SEO
        title={guide.title[language]}
        description={guide.description[language]}
        url={`/guides/${guide.slug}`}
        image={`${BASE_URL}${guide.shareImage}`}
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
            <div>
              <p className="max-w-3xl font-display text-2xl leading-relaxed md:text-3xl">{guide.introduction[language]}</p>
              {guide.enquiry && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="outline"><Link to="/products">{language === 'de' ? 'Alle Produkte entdecken' : 'Browse all products'}</Link></Button>
                  <Button asChild variant="ghost"><a href="#guide-enquiry">{language === 'de' ? 'Kurz anfragen' : 'Send a short enquiry'}</a></Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {!isLoading && (
          <SeasonalGuideToolbar
            language={language}
            contentType={contentType}
            category={activeCategory}
            region={activeRegion}
            categories={categoryOptions}
            regions={regionOptions}
            hasActiveFilters={hasActiveFilters}
            onFilterChange={updateFilter}
            onReset={resetFilters}
            onCopy={copyShareLink}
            emailHref={emailHref}
            onEmail={() => trackEvent({ name: 'seasonal_guide_share', params: { guide_slug: guide.slug, method: 'email', filtered: hasActiveFilters } })}
          />
        )}

        {isLoading ? (
          <div className="flex min-h-[35vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {visibleArticles.length > 0 && (
              <section className="py-12 md:py-20">
                <div className="container-wide">
                  <div className="mb-8 flex items-end justify-between gap-4">
                    <h2>{guide.journalHeading[language]}</h2>
                    <Link to="/blog" className="hidden items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
                      {language === 'de' ? 'Alle Geschichten' : 'All stories'} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid gap-8 md:grid-cols-2">
                    {visibleArticles.map((article) => <JournalArticleCard key={article.id} article={article} />)}
                  </div>
                </div>
              </section>
            )}

            {visibleProducts.length > 0 && (
              <section className="section-alt py-12 md:py-20">
                <div className="container-wide">
                  <div className="mb-8 flex items-end justify-between gap-4">
                    <h2>{guide.productsHeading[language]}</h2>
                    <Link to="/products" className="hidden items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
                      {language === 'de' ? 'Zum Katalog' : 'Browse catalog'} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  {guide.productGroups ? (
                    <div className="space-y-12">
                      {guide.productGroups.map((group) => {
                        const items = group.slugs
                          .map((s) => visibleProducts.find((p) => p.slug === s))
                          .filter((p): p is NonNullable<typeof p> => Boolean(p));
                        if (!items.length) return null;
                        return (
                          <div key={group.title.en}>
                            <h3 className="mb-5 text-xl md:text-2xl">{group.title[language]}</h3>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
                              {items.map((product) => <ProductCard key={product.id} product={product} />)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
                      {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                    </div>
                  )}
                  <div className="mt-10 text-center">
                    <Button asChild size="lg"><Link to="/products">{language === 'de' ? 'Alle Produkte entdecken' : 'Browse all products'} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
                  </div>
                </div>
              </section>
            )}

            {!hasVisibleContent && (
              <section className="py-16 text-center md:py-24" aria-live="polite">
                <div className="container-wide">
                  <h2 className="mb-3">{language === 'de' ? 'Keine passenden Inhalte' : 'No matching content'}</h2>
                  <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
                    {language === 'de'
                      ? 'Für diese Filterkombination gibt es in diesem Guide noch keine Auswahl.'
                      : 'This guide does not yet have a selection matching these filters.'}
                  </p>
                  <Button variant="outline" onClick={resetFilters}>
                    {language === 'de' ? 'Alle Inhalte anzeigen' : 'Show all content'}
                  </Button>
                </div>
              </section>
            )}
          </>
        )}

        {guide.enquiry && <GuideEnquiry guideSlug={guide.slug} />}

        <section className="border-t border-border py-12 text-center md:py-16">
          <div className="container-wide">
            <h2 className="mb-3">{language === 'de' ? 'Bayern weiter entdecken' : 'Keep exploring Bavaria'}</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              {language === 'de' ? 'Finden Sie Reiseziele, Macher und Marken in allen Regionen.' : 'Find destinations, makers and brands across every region.'}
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