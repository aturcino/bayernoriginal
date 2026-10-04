import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { CollectionTile } from '@/components/discovery';
import { useCollections, collectionProducts, MIN_COLLECTION_PRODUCTS } from '@/hooks/useCollections';
import { useProducts } from '@/hooks/useProducts';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { recordView } from '@/lib/views';
import NotFound from './NotFound';

const CollectionPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const de = language === 'de';
  const { data: collections, isLoading: lc } = useCollections();
  const { data: products, isLoading: lp } = useProducts();

  const all = useMemo(() => (products || []).filter((p) => p.gift_eligible !== false), [products]);
  const collection = collections?.find((c) => c.slug === slug);
  const items = collection ? collectionProducts(collection, all) : [];
  const viable = items.length >= MIN_COLLECTION_PRODUCTS;

  useEffect(() => {
    if (!collection || !viable) return;
    recordView('collection', collection.id);
    trackEvent({ name: 'collection_view', params: { collection_id: collection.slug, source_page: `/collections/${collection.slug}` } });
  }, [collection, viable]);

  if (lc || lp) return <Layout><div className="container-wide py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div></Layout>;
  if (!collection || !viable) return <NotFound />;

  const name = de ? collection.name_de : collection.name_en;
  const intro = de ? collection.intro_de : collection.intro_en;
  const path = `/collections/${collection.slug}`;
  const others = (collections || [])
    .filter((c) => c.id !== collection.id)
    .map((c) => ({ c, items: collectionProducts(c, all) }))
    .filter((x) => x.items.length >= MIN_COLLECTION_PRODUCTS)
    .slice(0, 3);

  return (
    <Layout>
      <SEO
        title={(de ? collection.seo_title_de : collection.seo_title_en) || name}
        description={((de ? collection.seo_description_de : collection.seo_description_en) || intro || '').slice(0, 160)}
        url={path}
        image={collection.hero_image_url || items[0]?.image_url || undefined}
        locale={de ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: de ? 'Geschenke' : 'Gifts', path: '/gifts' }, { name, path }]} />
      <section className="bg-secondary border-b border-border">
        <div className="container-wide py-10 md:py-16 max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-4">
            <Link to="/" className="hover:text-primary">{de ? 'Startseite' : 'Home'}</Link> / <Link to="/gifts" className="hover:text-primary">{de ? 'Geschenke' : 'Gifts'}</Link> / <span className="text-foreground">{name}</span>
          </nav>
          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight mb-4">{name}</h1>
          {intro && <p className="text-lg text-muted-foreground">{intro}</p>}
        </div>
      </section>
      <section className="container-wide py-10 md:py-14">
        <p className="text-sm text-muted-foreground mb-6">{items.length} {de ? 'Produkte' : 'products'}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {items.map((p, i) => <ProductCard key={p.id} product={p} source={path} position={i + 1} sourceType="collection" collectionId={collection.slug} eager={i < 4} />)}
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">{de ? 'Weitere Kollektionen' : 'More collections'}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {others.map(({ c, items: it }) => <CollectionTile key={c.id} collection={c} image={it[0]?.image_url} count={it.length} />)}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default CollectionPage;
