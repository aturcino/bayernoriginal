import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { CollectionTile } from '@/components/discovery';
import { useCollections, collectionProducts, MIN_COLLECTION_PRODUCTS } from '@/hooks/useCollections';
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
  const { data: collections } = useCollections();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const sort = (['featured', 'newest', 'az'] as const).find((k) => k === params.get('sort')) || 'featured';

  const eligible = useMemo(() => (products || []).filter((p) => p.gift_eligible !== false), [products]);
  const gifts = useMemo(() => {
    const list = eligible.filter(active.match);
    if (sort === 'az') return [...list].sort((a, b) => (de ? a.name_de : a.name_en).localeCompare(de ? b.name_de : b.name_en));
    if (sort === 'newest') return [...list].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    return [...list].sort((a, b) => Number(!!b.is_editors_pick) - Number(!!a.is_editors_pick) || Number(b.is_featured) - Number(a.is_featured));
  }, [eligible, active, sort, de]);
  const tiles = (collections || [])
    .map((c) => ({ c, items: collectionProducts(c, eligible) }))
    .filter((x) => x.items.length >= MIN_COLLECTION_PRODUCTS);

  useEffect(() => {
    trackEvent({ name: 'gift_collection_view', params: { collection: active.key, source_page: '/gifts' } });
  }, [active.key]);

  const select = (key: string) => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('collection'); else next.set('collection', key);
    setParams(next, { replace: true });
    setDrawerOpen(false);
  };
  const setSort = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'featured') next.delete('sort'); else next.set('sort', value);
    setParams(next, { replace: true });
  };
  const pills = (vertical = false) => (
    <ul className={cn('flex gap-2', vertical ? 'flex-col' : 'flex-wrap')}>
      {FILTERS.map((f) => (
        <li key={f.key}>
          <button
            type="button"
            onClick={() => select(f.key)}
            aria-pressed={active.key === f.key}
            className={cn(
              'px-3.5 py-2 text-sm rounded-sm border transition-colors whitespace-nowrap',
              vertical && 'w-full text-left',
              active.key === f.key ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border hover:border-primary',
            )}
          >
            {de ? f.de : f.en}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <Layout>
      <SEO
        title={de ? 'Bayerische Geschenke — Authentische Produkte aus Bayern' : 'Bavarian Gifts — Authentic Products from Bavaria'}
        description={de
          ? 'Authentische bayerische Geschenke von bayerischen Machern, Produzenten und Marken. Kuratierte Spezialitäten, Handwerk und Design — direkt beim Hersteller kaufen.'
          : 'Discover authentic Bavarian gifts from Bavarian makers, producers and brands. Curated food, craft and design — bought directly from the businesses behind them.'}
        url="/gifts"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: de ? 'Geschenke' : 'Gifts', path: '/gifts' }]} />

      <section className="bg-secondary border-b border-border">
        <div className="container-wide py-12 md:py-20 max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight mb-4">
            {de ? 'Bayerische Produkte, die man gern mitbringt.' : 'Bavarian products worth bringing home.'}
          </h1>
          <p className="text-lg text-muted-foreground">
            {de
              ? 'Entdecken Sie authentische Produkte bayerischer Macher, Produzenten und Marken — ausgewählt von BayernOriginal.'
              : 'Discover authentic products from makers, producers and brands across Bavaria — selected by BayernOriginal.'}
          </p>
        </div>
      </section>

      <section className="container-wide py-8 md:py-12">
        <div className="flex items-center justify-between gap-3">
          <nav aria-label={de ? 'Geschenkkategorien' : 'Gift collections'} className="hidden md:block">{pills()}</nav>
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button type="button" className="md:hidden inline-flex items-center gap-2 border border-border rounded-sm px-3.5 py-2 text-sm">
                <SlidersHorizontal className="h-4 w-4" />{de ? 'Filter' : 'Filter'}: {de ? active.de : active.en}
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[80vh] overflow-y-auto">
              <SheetHeader><SheetTitle>{de ? 'Geschenke filtern' : 'Filter gifts'}</SheetTitle></SheetHeader>
              <nav aria-label={de ? 'Geschenkkategorien' : 'Gift collections'} className="mt-4">{pills(true)}</nav>
            </SheetContent>
          </Sheet>
          <label className="sr-only" htmlFor="gift-sort">{de ? 'Sortieren' : 'Sort'}</label>
          <select id="gift-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="shrink-0 border border-border rounded-sm bg-background px-2 py-2 text-sm">
            <option value="featured">{de ? 'Empfohlen' : 'Featured'}</option>
            <option value="newest">{de ? 'Neueste' : 'Newest'}</option>
            <option value="az">A–Z</option>
          </select>
        </div>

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
                {gifts.map((p, i) => <ProductCard key={p.id} product={p} source="/gifts" position={i + 1} sourceType="gifts" eager={i < 4} />)}
              </div>
            </>
          )}
        </div>
      </section>

      {tiles.length > 0 && (
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">{de ? 'Kuratierte Kollektionen' : 'Curated collections'}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {tiles.map(({ c, items }) => <CollectionTile key={c.id} collection={c} image={items[0]?.image_url} count={items.length} />)}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Gifts;
