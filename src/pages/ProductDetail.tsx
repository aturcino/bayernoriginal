import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { ExternalShopDisclosure } from '@/components/ExternalShopDisclosure';
import { ProductCard, DisclosureNote, EditorsPick, badgeLabel, formatPrice, productShopUrl } from '@/components/products/ProductCard';
import { RelatedProducts, ExploreTheRegion } from '@/components/discovery';
import { useProduct, useProducts } from '@/hooks/useProducts';
import { useDestinations } from '@/hooks/useDestinations';
import { useLanguage } from '@/contexts/LanguageContext';
import { goPath } from '@/lib/outbound';
import { trackEvent } from '@/lib/analytics';
import { recordView } from '@/lib/views';

const BASE_URL = 'https://www.bayernoriginal.de';

const ProductDetail = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const de = language === 'de';
  const { data: product, isLoading } = useProduct(slug);
  const { data: all } = useProducts();
  const { data: destinations } = useDestinations();

  useEffect(() => {
    if (!product) return;
    recordView('product', product.id);
    trackEvent({ name: 'product_view', params: { product_id: product.id, product_name: product.name_en, maker_id: product.brand_id || '', source_page: `/products/${product.slug}` } });
  }, [product]);

  if (isLoading) return <Layout><div className="container-wide py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div></Layout>;
  if (!product) {
    return (
      <Layout>
        <div className="container-wide py-20 text-center">
          <h1 className="font-display text-2xl font-semibold mb-4">{de ? 'Produkt nicht gefunden' : 'Product not found'}</h1>
          <Button asChild><Link to="/gifts">{de ? 'Alle Geschenke' : 'All gifts'}</Link></Button>
        </div>
      </Layout>
    );
  }

  const brand = product.brands_public;
  const name = de ? product.name_de : product.name_en;
  const description = de ? product.description_de : product.description_en;
  const short = (de ? product.short_description_de : product.short_description_en) || description;
  const why = de ? product.why_we_like_de : product.why_we_like_en;
  const price = formatPrice(product.price, product.currency, language);
  const badges = (product.badges || []).map((b) => badgeLabel(b, language)).filter(Boolean);
  const category = product.categories ? (de ? product.categories.name_de : product.categories.name_en) : null;
  const shopUrl = productShopUrl(product);
  const path = `/products/${product.slug}`;
  const makerDesc = brand ? (de ? brand.description_de : brand.description_en) : null;

  const fromMaker = (all || []).filter((p) => p.id !== product.id && p.brand_id === product.brand_id);
  const related = (all || []).filter((p) => p.id !== product.id && p.brand_id !== product.brand_id && p.category_id === product.category_id);
  const regionDestinations = (destinations || []).filter((d) =>
    product.destination_id ? d.id === product.destination_id : brand?.region_key && d.region_key === brand.region_key,
  );

  const seoDesc = (short || `${name}${brand ? ` — ${brand.name}` : ''}`).slice(0, 155);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: short || undefined,
    image: product.image_url || undefined,
    category: category || undefined,
    url: `${BASE_URL}${path}`,
    brand: brand ? { '@type': 'Brand', name: brand.name, url: `${BASE_URL}/brands/${brand.slug}` } : undefined,
  };

  const cta = shopUrl && brand ? (
    <Button asChild size="lg" className="rounded-sm gap-2 w-full sm:w-auto">
      <a href={goPath(brand.slug, product.slug, path)} target="_blank" rel="noopener nofollow">{de ? 'Beim Macher kaufen' : 'Shop at Maker'} <ArrowRight className="h-4 w-4" /></a>
    </Button>
  ) : brand ? (
    <Button asChild size="lg" variant="outline" className="rounded-sm w-full sm:w-auto"><Link to={`/brands/${brand.slug}`}>{de ? 'Macher entdecken' : 'Discover Maker'}</Link></Button>
  ) : null;

  return (
    <Layout>
      <SEO title={`${name}${brand ? ` — ${brand.name}` : ''}`} description={seoDesc} url={path} image={product.image_url || undefined} type="product" locale={de ? 'de_DE' : 'en_US'} />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
      <BreadcrumbJsonLd items={[
        { name: de ? 'Startseite' : 'Home', path: '/' },
        { name: de ? 'Geschenke' : 'Gifts', path: '/gifts' },
        ...(brand ? [{ name: brand.name, path: `/brands/${brand.slug}` }] : []),
        { name, path },
      ]} />

      <nav aria-label="Breadcrumb" className="container-wide pt-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">{de ? 'Startseite' : 'Home'}</Link> / <Link to="/gifts" className="hover:text-primary">{de ? 'Geschenke' : 'Gifts'}</Link>
        {brand && <> / <Link to={`/brands/${brand.slug}`} className="hover:text-primary">{brand.name}</Link></>} / <span className="text-foreground">{name}</span>
      </nav>

      <section className="container-wide py-8 md:py-12 grid md:grid-cols-2 gap-8 md:gap-14 items-start">
        <div className="relative aspect-square overflow-hidden border border-border bg-muted">
          {product.image_url && <img src={product.image_url} alt={name} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />}
          {product.is_editors_pick && <span className="absolute left-3 top-3"><EditorsPick /></span>}
        </div>
        <div>
          {brand && <Link to={`/brands/${brand.slug}`} className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline">{brand.name}</Link>}
          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight mt-2 mb-3">{name}</h1>
          <div className="flex flex-wrap items-center gap-3 mb-5 text-sm text-muted-foreground">
            {price && <span className="text-lg text-foreground">{price}</span>}
            {category && <span>{category}</span>}
            {brand?.region && <span>{brand.region}</span>}
          </div>
          {badges.length > 0 && <div className="flex flex-wrap gap-1.5 mb-5">{badges.map((b) => <span key={b} className="badge-region">{b}</span>)}</div>}
          {short && <p className="text-foreground/85 leading-relaxed mb-6">{short}</p>}
          <div className="hidden sm:block space-y-2">{cta}<DisclosureNote kind={product.commercial_disclosure} />{shopUrl && <ExternalShopDisclosure />}</div>

          {why && (
            <div className="mt-10 border-l-[3px] border-primary pl-5">
              <h2 className="font-display text-xl font-semibold mb-2">{de ? 'Warum wir es mögen' : 'Why we like it'}</h2>
              <p className="text-foreground/85 leading-relaxed">{why}</p>
            </div>
          )}

          {brand && (
            <div className="mt-10 border-t border-border pt-6">
              <h2 className="font-display text-xl font-semibold mb-2">{de ? 'Über den Macher' : 'About the maker'}</h2>
              {makerDesc && <p className="text-sm text-muted-foreground mb-3">{makerDesc}</p>}
              <Link to={`/brands/${brand.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">{de ? 'Macher entdecken' : 'Discover the maker'} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          )}
        </div>
      </section>

      {/* Sticky CTA on phones */}
      {cta && <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur p-3">{cta}</div>}

      <RelatedProducts title={brand ? (de ? `Mehr von ${brand.name}` : `More from ${brand.name}`) : (de ? 'Mehr vom Macher' : 'More from this maker')} products={fromMaker} source={path} sourceType="product_more_from_maker" className="bg-secondary" href={brand ? `/brands/${brand.slug}` : undefined} linkLabel={de ? 'Macher entdecken' : 'Discover Maker'} />
      <RelatedProducts title={de ? 'Das könnte Ihnen auch gefallen' : 'You might also like'} products={related} source={path} sourceType="product_related" />
      <ExploreTheRegion title={brand?.region ? (de ? `${brand.region} entdecken` : `Discover ${brand.region}`) : undefined} destinations={regionDestinations} className="bg-secondary pb-28 sm:pb-16" />
      {/* Keep ProductCard tree-shaken import used for type parity */}
      <span hidden>{ProductCard.name}</span>
    </Layout>
  );
};

export default ProductDetail;
