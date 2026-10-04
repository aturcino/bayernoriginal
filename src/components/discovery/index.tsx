import { localizePlace } from '@/components/Place';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ProductCard } from '@/components/products/ProductCard';
import type { ProductWithRelations } from '@/hooks/useProducts';
import type { Collection } from '@/hooks/useCollections';
import { trackEvent } from '@/lib/analytics';
import { getDestinationImage } from '@/data/destinationImages';

type ProductEvent = 'product_click' | 'related_product_click' | 'destination_product_click' | 'journal_product_click';

/** Section heading + optional "see all" link, shared by every discovery module. */
function ModuleHeader({ title, intro, href, linkLabel }: { title: string; intro?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 md:mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-2xl md:text-3xl font-semibold">{title}</h2>
        {intro && <p className="mt-2 text-muted-foreground max-w-2xl">{intro}</p>}
      </div>
      {href && linkLabel && (
        <Link to={href} className="shrink-0 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          {linkLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export function RelatedProducts({
  title, intro, products, source, clickEvent = 'related_product_click', sourceType, href, linkLabel, max = 6, className = 'bg-background', destinationId,
}: {
  title: string; intro?: string; products: ProductWithRelations[]; source: string; clickEvent?: ProductEvent; sourceType: string;
  href?: string; linkLabel?: string; max?: number; className?: string; destinationId?: string;
}) {
  if (products.length === 0) return null;
  return (
    <section className={`${className} py-12 md:py-16`}>
      <div className="container-wide">
        <ModuleHeader title={title} intro={intro} href={href} linkLabel={linkLabel} />
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, max).map((p, i) => (
            <ProductCard key={p.id} product={p} source={source} position={i + 1} clickEvent={clickEvent} sourceType={sourceType} destinationId={destinationId} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Alias used on Journal pages: products explicitly linked to the story. */
export function ShopTheStory(props: { products: ProductWithRelations[]; source: string }) {
  const { language } = useLanguage();
  return (
    <RelatedProducts
      title={language === 'de' ? 'Shop the Story' : 'Shop the Story'}
      intro={language === 'de' ? 'Produkte aus dieser Geschichte.' : 'Products featured in this story.'}
      products={props.products}
      source={props.source}
      clickEvent="journal_product_click"
      sourceType="journal"
      className="bg-secondary"
    />
  );
}

export interface MakerLite {
  id: string; slug: string; name: string; region?: string | null; town?: string | null;
  cover_image_url?: string | null; logo_url?: string | null; description_en?: string | null; description_de?: string | null;
}

export function MakerRecommendation({ maker, source, sourceType, position, event = 'related_maker_click' }: {
  maker: MakerLite; source: string; sourceType: string; position?: number; event?: 'related_maker_click' | 'journal_maker_click';
}) {
  const { language } = useLanguage();
  const desc = language === 'de' ? maker.description_de : maker.description_en;
  const image = maker.cover_image_url || maker.logo_url;
  const place = [...new Set([maker.town, ...(maker.region || "").split(", ")].filter(Boolean).map((p) => localizePlace(p, language)))].join(", ");
  return (
    <Link
      to={`/brands/${maker.slug}`}
      onClick={() => trackEvent({ name: event, params: { maker_id: maker.id, source_page: source, source_type: sourceType, ...(position ? { position } : {}) } })}
      className="group block border border-border bg-card"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        {image && <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold leading-tight">{maker.name}</h3>
        {place && <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{place}</p>}
        {desc && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{desc}</p>}
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
          {language === 'de' ? 'Macher entdecken' : 'Discover Maker'} <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function RelatedMakers({ title, intro, makers, source, sourceType, event, href, linkLabel, className = 'bg-background', max = 4 }: {
  title: string; intro?: string; makers: MakerLite[]; source: string; sourceType: string; event?: 'related_maker_click' | 'journal_maker_click';
  href?: string; linkLabel?: string; className?: string; max?: number;
}) {
  if (makers.length === 0) return null;
  return (
    <section className={`${className} py-12 md:py-16`}>
      <div className="container-wide">
        <ModuleHeader title={title} intro={intro} href={href} linkLabel={linkLabel} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {makers.slice(0, max).map((m, i) => <MakerRecommendation key={m.id} maker={m} source={source} sourceType={sourceType} position={i + 1} event={event} />)}
        </div>
      </div>
    </section>
  );
}

export interface DestinationLite { id: string; slug: string; name_en: string; name_de: string; region?: string | null; image_url?: string | null; teaser_en?: string | null; teaser_de?: string | null }

export function ExploreTheRegion({ title, destinations, className = 'bg-background' }: { title?: string; destinations: DestinationLite[]; className?: string }) {
  const { language } = useLanguage();
  if (destinations.length === 0) return null;
  return (
    <section className={`${className} py-12 md:py-16`}>
      <div className="container-wide">
        <ModuleHeader title={title || (language === 'de' ? 'Die Region entdecken' : 'Explore the Region')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {destinations.slice(0, 3).map((d) => {
            const img = d.image_url || getDestinationImage(d.slug);
            const name = language === 'de' ? d.name_de : d.name_en;
            return (
              <Link key={d.id} to={`/destinations/${d.slug}`} className="group relative block aspect-[16/10] overflow-hidden border border-border bg-muted">
                {img && <img src={img} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 to-charcoal/10" />
                <div className="absolute bottom-0 p-5 text-primary-foreground">
                  <h3 className="font-display text-xl font-semibold">{name}</h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm">{language === 'de' ? 'Ort entdecken' : 'Explore Destination'} <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CollectionTile({ collection, image, count }: { collection: Collection; image?: string | null; count: number }) {
  const { language } = useLanguage();
  const name = language === 'de' ? collection.name_de : collection.name_en;
  const desc = language === 'de' ? collection.description_de : collection.description_en;
  const img = collection.hero_image_url || image;
  return (
    <Link to={`/collections/${collection.slug}`} className="group relative block min-h-56 overflow-hidden border border-border bg-muted">
      {img && <img src={img} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/10" />
      <div className="relative flex min-h-56 flex-col justify-end p-5 text-primary-foreground">
        <h3 className="font-display text-xl md:text-2xl font-semibold">{name}</h3>
        {desc && <p className="mt-1 text-sm text-primary-foreground/85">{desc}</p>}
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">
          {language === 'de' ? 'Kollektion entdecken' : 'Explore Collection'} <ArrowRight className="h-4 w-4" />
          <span className="ml-2 font-normal text-primary-foreground/70">({count})</span>
        </span>
      </div>
    </Link>
  );
}
