import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, ExternalLink, ArrowRight, Loader2, Package, Store } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { NextSteps, type NextStepItem } from '@/components/NextSteps';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ExternalShopDisclosure } from '@/components/ExternalShopDisclosure';
import { trackEvent } from '@/lib/analytics';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrand, useBrands } from '@/hooks/useBrands';
import { useProducts } from '@/hooks/useProducts';
import { useJournalArticles } from '@/hooks/useJournal';
import { withMakerUtm } from '@/lib/utm';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';

const BrandDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  const { data: brand, isLoading: brandLoading } = useBrand(id || '');
  const { data: brandProducts } = useProducts({ brandSlug: id });
  const { data: allBrands } = useBrands();
  const { data: articles } = useJournalArticles();

  if (brandLoading) {
    return (
      <Layout>
        <div className="container-wide py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (!brand) {
    return (
      <Layout>
        <div className="container-wide py-16 text-center">
          <h1 className="font-display text-2xl font-semibold mb-4">
            {language === 'de' ? 'Macher nicht gefunden' : 'Maker not found'}
          </h1>
          <Button asChild>
            <Link to="/makers">{language === 'de' ? 'Zurück zu Machern' : 'Back to makers'}</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const description = language === 'de' ? brand.description_de : brand.description_en;
  const story = language === 'de' ? brand.story_de : brand.story_en;
  const brandCategories = brand.brand_categories?.map((bc) => bc.categories).filter(Boolean) || [];
  const primaryCategory = brandCategories[0];
  const primaryCategoryName = primaryCategory
    ? language === 'de' ? primaryCategory.name_de : primaryCategory.name_en
    : null;

  // Pull quote: first sentence of story, ~ first 180 chars
  const pullQuote = story ? story.split(/(?<=\.)\s+/).slice(0, 1).join(' ').slice(0, 220) : null;

  // Other makers from same region (excluding current)
  const regionKey = (brand as any).region_key;
  const nearbyMakers = (allBrands || [])
    .filter((b) => b.id !== brand.id && (b as any).region_key && (b as any).region_key === regionKey)
    .slice(0, 3);

  // Journal — show 2 latest as "stories" (no maker-tag relation yet)
  const journalItems = (articles || []).slice(0, 2);

  const externalUrl = withMakerUtm(brand.website);

  const seoTitle = `${brand.name} — ${language === 'de' ? 'Bayerischer Macher' : 'Bavarian Maker'}`;
  const seoDescription =
    description ||
    (language === 'de'
      ? `${brand.name}: ein bayerischer Macher${brand.region ? ` aus ${brand.region}` : ''}. Entdecken Sie die Geschichte auf BayernOriginal.`
      : `${brand.name}: a Bavarian maker${brand.region ? ` from ${brand.region}` : ''}. Discover their story on BayernOriginal.`);

  const brandUrl = `https://www.bayernoriginal.de/brands/${brand.slug}`;
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    description: description || seoDescription,
    url: brandUrl,
    logo: brand.logo_url || undefined,
    image: brand.cover_image_url || undefined,
    sameAs: brand.website ? [brand.website] : undefined,
    address: brand.region
      ? { '@type': 'PostalAddress', addressRegion: brand.region, addressCountry: 'DE' }
      : undefined,
  };
  const nextSteps: NextStepItem[] = [];
  if (brandProducts && brandProducts.length > 0) {
    nextSteps.push({
      title: language === 'de' ? `Produkte von ${brand.name}` : `Products by ${brand.name}`,
      description:
        language === 'de'
          ? 'Weitere Stücke dieses Machers im BayernOriginal-Katalog ansehen.'
          : 'Browse more pieces from this maker in the BayernOriginal catalog.',
      href: `/products?brand=${brand.slug}`,
      icon: Package,
      contentType: 'product',
      contentId: brand.slug,
    });
  }
  if (primaryCategory) {
    nextSteps.push({
      title: language === 'de' ? `${primaryCategoryName} entdecken` : `Explore ${primaryCategoryName}`,
      description:
        language === 'de'
          ? 'Weitere bayerische Macher und Produkte aus dieser Kategorie finden.'
          : 'Find more Bavarian makers and products in this category.',
      href: `/products?category=${primaryCategory.slug}`,
      icon: Store,
      contentType: 'category',
      contentId: primaryCategory.slug,
    });
  }
  if (regionKey) {
    nextSteps.push({
      title: language === 'de' ? `Mehr aus ${brand.region || 'der Region'}` : `More from ${brand.region || 'this region'}`,
      description:
        language === 'de'
          ? 'Weitere unabhängige Macher aus derselben Region kennenlernen.'
          : 'Meet other independent makers from the same region.',
      href: `/makers?region=${regionKey}`,
      icon: MapPin,
      contentType: 'maker',
      contentId: regionKey,
    });
  }

  return (
    <Layout>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={brand.cover_image_url || undefined}
        url={`/brands/${brand.slug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      </Helmet>
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Macher' : 'Makers', path: '/makers' },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ]}
      />


      {/* A) HERO BANNER */}
      <section className="relative h-[360px] w-full overflow-hidden bg-charcoal">
        {brand.cover_image_url && (
          <img
            src={brand.cover_image_url}
            alt={brand.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0" style={{ background: 'hsl(30 18% 10% / 0.45)' }} />
        <div className="absolute inset-0 flex items-end">
          <div className="container-wide pb-10">
            <h1 className="font-display text-white text-4xl md:text-5xl font-semibold leading-tight mb-4 drop-shadow-sm">
              {brand.name}
            </h1>
            <div className="flex flex-wrap gap-2 mb-6">
              {brand.region && (
                <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                  <MapPin className="h-3 w-3" />
                  {brand.region}
                </span>
              )}
              {primaryCategoryName && (
                <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-accent text-accent-foreground">
                  {primaryCategoryName}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* B) IDENTITY CARD */}
      <section className="container-wide -mt-10 relative z-10">
        <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-[60px] h-[60px] rounded-md overflow-hidden bg-background border border-border flex-shrink-0">
                {brand.logo_url && (
                  <img src={brand.logo_url} alt={`${brand.name} logo`} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-[22px] font-semibold leading-tight truncate">{brand.name}</h2>
                {brand.region && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="truncate">{brand.region}</span>
                  </div>
                )}
              </div>
            </div>

            {externalUrl && (
              <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    onClick={() => trackEvent({ name: 'maker_shop_select', params: { maker_slug: brand.slug, maker_name: brand.name, surface: 'maker_header' } })}
                    data-analytics-event="maker_shop_select"
                    data-analytics-maker={brand.slug}
                  >
                    {language === 'de' ? `${brand.name}-Shop besuchen` : `Visit ${brand.name} shop`}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <ExternalShopDisclosure />
              </div>
            )}
          </div>

          {description && (
            <p className="mt-4 italic font-display text-base md:text-lg text-foreground/80 leading-snug">
              {description}
            </p>
          )}
        </div>
      </section>

      {/* C) THE STORY */}
      {story && (
        <section className="bg-secondary py-14 md:py-20 mt-12">
          <div className="container-wide max-w-3xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de' ? `Über ${brand.name}` : `About ${brand.name}`}
            </h2>
            <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed whitespace-pre-line">
              {story}
            </div>

            {pullQuote && (
              <blockquote className="mt-10 pl-6 border-l-[3px] border-accent">
                <p className="font-display italic text-xl md:text-2xl text-foreground/90 leading-snug">
                  "{pullQuote}"
                </p>
              </blockquote>
            )}
          </div>
        </section>
      )}

      {/* D) WHAT THEY MAKE */}
      {brandProducts && brandProducts.length > 0 && (
        <section className="bg-background py-14 md:py-20">
          <div className="container-wide">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de' ? 'Aus der Werkstatt' : 'From the workshop'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {brandProducts.slice(0, 6).map((product) => {
                const name = language === 'de' ? product.name_de : product.name_en;
                const desc = language === 'de' ? product.description_de : product.description_en;
                return (
                  <article key={product.id} className="group">
                    <div className="aspect-[4/5] bg-muted overflow-hidden rounded-md mb-4 border border-border">
                      {product.image_url && (
                        <img
                          src={product.image_url}
                          alt={name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-1.5 leading-tight">{name}</h3>
                    {desc && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{desc}</p>
                    )}
                    {externalUrl && (
                      <div className="space-y-2">
                        <a
                          href={externalUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          onClick={() => trackEvent({ name: 'maker_shop_select', params: { maker_slug: brand.slug, maker_name: brand.name, surface: 'maker_product' } })}
                          data-analytics-event="maker_shop_select"
                          data-analytics-maker={brand.slug}
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          {language === 'de' ? `${brand.name}-Shop besuchen` : `Visit ${brand.name} shop`}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                        <ExternalShopDisclosure />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* E) FROM THE JOURNAL */}
      {journalItems.length > 0 && (
        <section className="bg-secondary py-14 md:py-20">
          <div className="container-wide">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de' ? 'Aus dem Journal' : 'From the Journal'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {journalItems.map((article) => {
                const title = language === 'de' ? article.title_de : article.title_en;
                const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;
                const date = article.published_at
                  ? format(new Date(article.published_at), 'd MMM yyyy', {
                      locale: language === 'de' ? de : enUS,
                    })
                  : null;
                return (
                  <Link key={article.id} to={`/blog/${language === 'de' ? article.slug_de || article.slug : article.slug_en || article.slug}`} className="group block">
                    <div className="aspect-[16/10] bg-muted overflow-hidden border border-border mb-4">
                      {article.image_url && (
                        <img
                          src={article.image_url}
                          alt={title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-semibold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {title}
                    </h3>
                    {excerpt && (
                      <p className="text-muted-foreground line-clamp-2 mb-2">{excerpt}</p>
                    )}
                    {date && (
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{date}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* F) MORE MAKERS NEARBY */}
      {nearbyMakers.length > 0 && (
        <section className="bg-background py-14 md:py-20">
          <div className="container-wide">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de'
                ? `Weitere Macher aus ${brand.region || 'Bayern'}`
                : `Other makers from ${brand.region || 'Bavaria'}`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyMakers.map((m) => {
                const mDesc = language === 'de' ? m.description_de : m.description_en;
                return (
                  <Link
                    key={m.id}
                    to={`/brands/${m.slug}`}
                    className="group block bg-card border border-border rounded-md overflow-hidden card-hover"
                  >
                    <div className="aspect-[4/3] bg-muted overflow-hidden">
                      {m.cover_image_url && (
                        <img
                          src={m.cover_image_url}
                          alt={m.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                        {m.name}
                      </h3>
                      {m.region && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                          <MapPin className="h-3 w-3" />
                          {m.region}
                        </div>
                      )}
                      {mDesc && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{mDesc}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <NextSteps items={nextSteps.slice(0, 3)} sourceType="maker" sourceId={brand.slug} className="bg-secondary" />

      {/* G) CTA STRIP */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container-wide flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="font-display text-2xl md:text-3xl leading-tight">
            {language === 'de'
              ? 'Sind Sie ein bayerischer Macher? Werden Sie Teil von BayernOriginal →'
              : 'Are you a Bavarian maker? Join BayernOriginal →'}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shrink-0"
          >
            <Link to="/for-business">
              {language === 'de' ? 'Marke eintragen' : 'List your brand'}
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default BrandDetail;
