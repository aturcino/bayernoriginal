import { Place, localizePlace } from '@/components/Place';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, ExternalLink, ArrowRight, Loader2, Package, Store } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { RelatedMakers } from '@/components/discovery';
import { useDestinations } from '@/hooks/useDestinations';
import { NextSteps, type NextStepItem } from '@/components/NextSteps';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ExternalShopDisclosure } from '@/components/ExternalShopDisclosure';
import { trackEvent } from '@/lib/analytics';
import { ORIGIN_LABELS, type OriginLabel } from '@/lib/makerScoring';
import { RecommendMaker } from '@/components/RecommendMaker';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrand, useBrands } from '@/hooks/useBrands';
import { useProducts } from '@/hooks/useProducts';
import { useJournalArticles } from '@/hooks/useJournal';
import { goPath } from '@/lib/outbound';
import { recordView } from '@/lib/views';
import { ProductCard, formatPrice, badgeLabel } from '@/components/products/ProductCard';
import { useEffect } from 'react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';

const BrandDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  const { data: brand, isLoading: brandLoading } = useBrand(id || '');
  const { data: brandProducts } = useProducts({ brandSlug: id });
  const { data: allBrands } = useBrands();
  const { data: articles } = useJournalArticles();
  const { data: destinations } = useDestinations();

  useEffect(() => {
    if (brand?.id) recordView('maker', brand.id);
    if (brand?.id) trackEvent({ name: 'maker_view', params: { maker_id: brand.id, maker_name: brand.name, source_page: window.location.pathname } });
  }, [brand?.id, brand?.name]);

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

  const b = brand as typeof brand & { shop_url?: string | null; badges?: string[]; town?: string | null; has_webshop?: boolean };
  const hasExternal = Boolean(b.shop_url || brand.website);
  const firstShoppable = (brandProducts || []).find((p) => p.affiliate_url);
  // Makers without an online shop are linked as "Visit maker", not "Shop at Maker".
  const canShop = b.has_webshop !== false && (Boolean(b.shop_url) || (brandProducts || []).length > 0);
  const externalUrl = hasExternal || firstShoppable ? goPath(brand.slug, null, `/brands/${brand.slug}`) : undefined;
  const prices = (brandProducts || []).map((p) => p.price).filter((p): p is number => !!p && p > 0);
  const priceRange = prices.length
    ? prices.length > 1 && Math.min(...prices) !== Math.max(...prices)
      ? `${formatPrice(Math.min(...prices), 'EUR', language)} – ${formatPrice(Math.max(...prices), 'EUR', language)}`
      : formatPrice(prices[0], 'EUR', language)
    : null;
  const linkedDestination = (destinations || []).find((d) => d.id === (brand as { destination_id?: string | null }).destination_id);
  const sameCategoryMakers = primaryCategory
    ? (allBrands || []).filter((m) => m.id !== brand.id && m.brand_categories?.some((bc) => bc.categories?.slug === primaryCategory.slug) && !nearbyMakers.some((n) => n.id === m.id)).slice(0, 4)
    : [];
  const REASONS: Record<string, [string, string]> = {
    'made-in-bavaria': ['Made in Bavaria', 'Hergestellt in Bayern'],
    independent: ['Independent maker', 'Unabhängiger Macher'],
    'bavarian-brand': ['Bavarian Brand', 'Bayerische Marke'],
    handmade: ['Handmade products', 'Handgefertigte Produkte'],
    heritage: ['Bavarian heritage and tradition', 'Bayerische Tradition'],
    sustainable: ['Sustainable materials and production', 'Nachhaltige Materialien und Herstellung'],
    'family-business': ['Family-run business', 'Familienbetrieb'],
  };
  const selectionReasons = [
    ...(b.badges || []).filter((k) => REASONS[k]).map((k) => REASONS[k][language === 'de' ? 1 : 0]),
    ...((brand as { is_editors_pick?: boolean }).is_editors_pick ? [language === 'de' ? 'Ein BayernOriginal-Tipp der Redaktion' : 'A BayernOriginal editorial pick'] : []),
  ].slice(0, 4);
  const cur = brand as typeof brand & { origin_label?: string | null; origin_note?: string | null; editorial_selected?: boolean; why_selected_en?: string | null; why_selected_de?: string | null };
  // Origin shows only when a verification note exists (the public view enforces this too).
  const origin = cur.origin_label && cur.origin_label in ORIGIN_LABELS && (cur.origin_note === undefined || !!cur.origin_note?.trim())
    ? ORIGIN_LABELS[cur.origin_label as OriginLabel] : null;
  const whySelected = cur.editorial_selected ? (language === 'de' ? cur.why_selected_de || cur.why_selected_en : cur.why_selected_en || cur.why_selected_de) : null;
  const infoRow = [localizePlace(brand.region, language), primaryCategoryName, priceRange].filter(Boolean);
  const makerBadges = (b.badges || []).map((k) => badgeLabel(k, language)).filter(Boolean);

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
      title: language === 'de' ? `Mehr aus ${localizePlace(brand.region, language) || 'der Region'}` : `More from ${brand.region || 'this region'}`,
      description:
        language === 'de'
          ? 'Weitere Macher und Marken aus derselben Region kennenlernen.'
          : 'Meet other makers and brands from the same region.',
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
                  <Place>{brand.region}</Place>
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
              <div className="w-[60px] h-[60px] rounded-md overflow-hidden bg-background border border-border flex-shrink-0 flex items-center justify-center">
                {brand.logo_url ? (
                  <img src={brand.logo_url} alt={`${brand.name} logo`} className="w-full h-full object-contain p-1" />
                ) : (
                  <span aria-hidden="true" className="font-display text-lg font-semibold text-primary">B+O</span>
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-[22px] font-semibold leading-tight truncate">{brand.name}</h2>
                {brand.region && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="truncate"><Place>{brand.region}</Place></span>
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
                    rel="noopener nofollow"
                  >
                    {canShop
                      ? (language === 'de' ? 'Beim Macher kaufen' : 'Shop at Maker')
                      : (language === 'de' ? 'Macher besuchen' : 'Visit maker')}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <ExternalShopDisclosure kind={canShop ? 'shop' : 'website'} />
              </div>
            )}
          </div>

          {(infoRow.length > 0 || makerBadges.length > 0) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              {infoRow.length > 0 && <span>{infoRow.join(' · ')}</span>}
              {makerBadges.map((badge) => <span key={badge} className="badge-region">{badge}</span>)}
            </div>
          )}

          {description && (
            <p className="mt-4 italic font-display text-base md:text-lg text-foreground/80 leading-snug">
              {description}
            </p>
          )}
        </div>
      </section>

      {/* B2) WHY WE SELECTED THEM — only data-backed statements */}
      {(selectionReasons.length > 0 || whySelected) && (
        <section className="container-wide mt-12">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-5">{language === 'de' ? 'Warum wir sie ausgewählt haben' : 'Why we selected them'}</h2>
          {whySelected && <p className="max-w-3xl text-foreground/85 leading-relaxed whitespace-pre-line mb-5">{whySelected}</p>}
          {selectionReasons.length > 0 && (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectionReasons.map((r) => <li key={r} className="border-l-2 border-primary pl-3 text-sm">{r}</li>)}
            </ul>
          )}
        </section>
      )}

      {origin && (
        <section className="container-wide mt-10">
          <h2 className="font-display text-xl md:text-2xl font-semibold mb-3">{language === 'de' ? 'Herkunft' : 'Origin'}</h2>
          <div className="border-l-2 border-primary pl-4">
            <p className="font-semibold">{language === 'de' ? origin.de : origin.en}</p>
            <p className="text-sm text-muted-foreground">{language === 'de' ? origin.noteDe : origin.noteEn}</p>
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
              {brandProducts.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} source={`/brands/${brand.slug}`} sourceType="maker_products" />
              ))}
            </div>
          </div>
        </section>
      )}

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

      {/* LOCATION */}
      {(brand.region || b.town) && (
        <section className="container-wide py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">{language === 'de' ? 'Standort' : 'Location'}</h2>
          <p className="flex items-center gap-2 text-foreground/85"><MapPin className="h-4 w-4 text-primary" />{[...new Set([b.town, ...(brand.region || "").split(", ")].filter(Boolean).map((p) => localizePlace(p, language)))].join(", ")}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            {regionKey && <Link to={`/makers?region=${regionKey}`} className="text-primary hover:underline">{language === 'de' ? `Macher aus ${localizePlace(brand.region, language)}` : `Makers from ${brand.region}`} →</Link>}
            {linkedDestination && <Link to={`/destinations/${linkedDestination.slug}`} className="text-primary hover:underline">{language === 'de' ? `${linkedDestination.name_de} entdecken` : `Explore ${linkedDestination.name_en}`} →</Link>}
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
                ? `Weitere Macher aus ${localizePlace(brand.region, language) || 'Bayern'}`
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
                          <Place>{m.region}</Place>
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

      {sameCategoryMakers.length > 0 && (
        <RelatedMakers
          title={language === 'de' ? `Mehr aus ${primaryCategoryName}` : `More in ${primaryCategoryName}`}
          makers={sameCategoryMakers}
          source={`/brands/${brand.slug}`}
          sourceType="maker_same_category"
          href={primaryCategory ? `/products?category=${primaryCategory.slug}` : undefined}
          linkLabel={language === 'de' ? 'Produkte ansehen' : 'View products'}
        />
      )}

      <NextSteps items={nextSteps.slice(0, 3)} sourceType="maker" sourceId={brand.slug} className="bg-secondary" />
      <RecommendMaker />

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
