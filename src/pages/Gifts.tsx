import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { useProducts, type ProductWithRelations } from '@/hooks/useProducts';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type Filter = { key: string; en: string; de: string; match: (p: ProductWithRelations) => boolean };

const price = (p: ProductWithRelations) => (p.price && p.price > 0 ? p.price : null);
const badges = (p: ProductWithRelations) => ((p as { badges?: string[] }).badges || []);
const cat = (slug: string) => (p: ProductWithRelations) => p.categories?.slug === slug;

const FILTERS: Filter[] = [
  { key: 'all', en: 'All Gifts', de: 'Alle Geschenke', match: () => true },
  { key: 'under-25', en: 'Under €25', de: 'Unter 25 €', match: (p) => price(p) !== null && price(p)! < 25 },
  { key: '25-50', en: '€25–50', de: '25–50 €', match: (p) => price(p) !== null && price(p)! >= 25 && price(p)! < 50 },
  { key: '50-100', en: '€50–100', de: '50–100 €', match: (p) => price(p) !== null && price(p)! >= 50 && price(p)! < 100 },
  { key: '100-plus', en: '€100+', de: '100 €+', match: (p) => price(p) !== null && price(p)! >= 100 },
  { key: 'food-drink', en: 'Food & Drink', de: 'Essen & Trinken', match: cat('food') },
  { key: 'home-design', en: 'Home & Design', de: 'Wohnen & Design', match: cat('home') },
  { key: 'fashion', en: 'Fashion & Accessories', de: 'Mode & Accessoires', match: cat('fashion') },
  { key: 'kids', en: 'Kids', de: 'Kinder', match: cat('kids') },
  { key: 'handmade', en: 'Handmade', de: 'Handgemacht', match: (p) => badges(p).includes('handmade') },
  { key: 'premium', en: 'Premium', de: 'Premium', match: (p) => badges(p).includes('premium') },
];

const Gifts = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [params, setParams] = useSearchParams();
  const active = FILTERS.find((f) => f.key === params.get('collection')) || FILTERS[0];
  const { data: products, isLoading } = useProducts();

  const gifts = useMemo(
    () => (products || []).filter((p) => (p as { gift_eligible?: boolean }).gift_eligible !== false).filter(active.match),
    [products, active],
  );

  useEffect(() => {
    trackEvent({ name: 'gift_collection_view', params: { collection: active.key, source_page: '/gifts' } });
  }, [active.key]);

  const select = (key: string) => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('collection'); else next.set('collection', key);
    setParams(next, { replace: true });
  };

  return (
    <Layout>
      <SEO
        title={de ? 'Bayerische Geschenke — Authentische Produkte aus Bayern' : 'Bavarian Gifts — Authentic Products from Bavaria'}
        description={de
          ? 'Authentische bayerische Geschenke von unabhängigen Machern. Kuratierte Spezialitäten, Handwerk und Design — direkt beim Hersteller kaufen.'
          : 'Discover authentic Bavarian gifts from independent makers. Curated food, craft and design — bought directly from the people who make them.'}
        url="/gifts"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: de ? 'Geschenke' : 'Gifts', path: '/gifts' }]} />

      <section className="bg-secondary border-b border-border">
        <div className="container-wide py-12 md:py-20 max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight mb-4">
            {de ? 'Bayerische Geschenke, die man gern mitbringt.' : 'Bavarian gifts worth bringing home.'}
          </h1>
          <p className="text-lg text-muted-foreground">
            {de
              ? 'Vergessen Sie den Souvenirladen. Entdecken Sie authentische Produkte unabhängiger bayerischer Macher.'
              : 'Forget the souvenir shop. Discover authentic products from independent Bavarian makers.'}
          </p>
        </div>
      </section>

      <section className="container-wide py-8 md:py-12">
        <nav aria-label={de ? 'Geschenkkategorien' : 'Gift collections'} className="-mx-4 px-4 overflow-x-auto md:mx-0 md:px-0">
          <ul className="flex gap-2 md:flex-wrap pb-2">
            {FILTERS.map((f) => (
              <li key={f.key} className="shrink-0">
                <button
                  type="button"
                  onClick={() => select(f.key)}
                  aria-pressed={active.key === f.key}
                  className={cn(
                    'px-3.5 py-2 text-sm rounded-sm border transition-colors whitespace-nowrap',
                    active.key === f.key ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border hover:border-primary',
                  )}
                >
                  {de ? f.de : f.en}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8" aria-live="polite">
          {isLoading ? (
            <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : gifts.length === 0 ? (
            <div className="py-16 text-center max-w-md mx-auto">
              <p className="font-display text-xl mb-2">{de ? 'Hier gibt es noch keine Geschenke.' : 'No gifts in this collection yet.'}</p>
              <p className="text-sm text-muted-foreground mb-6">
                {de ? 'Wir kuratieren laufend neue Produkte. Entdecken Sie inzwischen alle Geschenke oder unsere Macher.' : 'We are curating new products. Meanwhile, browse all gifts or meet our makers.'}
              </p>
              <div className="flex justify-center gap-4 text-sm">
                <button type="button" onClick={() => select('all')} className="text-primary underline">{de ? 'Alle Geschenke' : 'All gifts'}</button>
                <Link to="/makers" className="text-primary underline">{de ? 'Macher entdecken' : 'Explore makers'}</Link>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                {gifts.length} {de ? (gifts.length === 1 ? 'Produkt' : 'Produkte') : (gifts.length === 1 ? 'product' : 'products')}
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {gifts.map((p) => <ProductCard key={p.id} product={p} source="/gifts" />)}
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Gifts;
