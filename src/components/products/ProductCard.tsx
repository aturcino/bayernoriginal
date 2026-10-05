import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProductWithRelations } from '@/hooks/useProducts';
import { goPath } from '@/lib/outbound';
import { isUsableUrl } from '@/lib/links';
import { trackEvent } from '@/lib/analytics';
import { ExternalShopDisclosure } from '@/components/ExternalShopDisclosure';

type ClickEventName = 'product_click' | 'related_product_click' | 'destination_product_click' | 'journal_product_click';

interface ProductCardProps {
  product: ProductWithRelations;
  /** Where the card is shown, used for outbound click attribution. */
  source?: string;
  showShopCta?: boolean;
  position?: number;
  clickEvent?: ClickEventName;
  sourceType?: string;
  collectionId?: string;
  destinationId?: string;
  eager?: boolean;
}

const BADGE_LABELS: Record<string, { en: string; de: string }> = {
  'made-in-bavaria': { en: 'Made in Bavaria', de: 'Made in Bayern' },
  handmade: { en: 'Handmade', de: 'Handgemacht' },
  premium: { en: 'Premium', de: 'Premium' },
  independent: { en: 'Independent Maker', de: 'Unabhängiger Macher' },
  'bavarian-brand': { en: 'Bavarian Brand', de: 'Bayerische Marke' },
  heritage: { en: 'Bavarian Heritage', de: 'Bayerische Tradition' },
  sustainable: { en: 'Sustainable', de: 'Nachhaltig' },
  'family-business': { en: 'Family Business', de: 'Familienbetrieb' },
};

export function badgeLabel(key: string, language: 'en' | 'de') {
  return BADGE_LABELS[key]?.[language];
}

export function formatPrice(price: number | null | undefined, currency = 'EUR', language: 'en' | 'de') {
  if (!price || price <= 0) return null;
  return new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency }).format(price);
}

/** Destination of the product's shop CTA, or null when no valid link exists. */
export function productShopUrl(product: ProductWithRelations) {
  const brand = product.brands_public;
  if (!brand) return null;
  if (isUsableUrl(product.affiliate_url, product.link_status)) return product.affiliate_url!;
  if (isUsableUrl(brand.shop_url) ) return brand.shop_url!;
  if (isUsableUrl(brand.website)) return brand.website!;
  return null;
}

export function DisclosureNote({ kind }: { kind?: string }) {
  const { language } = useLanguage();
  if (kind === 'partner') return <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{language === 'de' ? 'Partner-Link' : 'Partner link'}</span>;
  if (kind === 'ad') return <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{language === 'de' ? 'Werbung / Anzeige' : 'Advertisement'}</span>;
  return null;
}

export function EditorsPick() {
  const { language } = useLanguage();
  return <span className="inline-block bg-background/95 text-primary text-[11px] font-semibold uppercase tracking-wider px-2 py-1 border border-primary/30">{language === 'de' ? 'BayernOriginal-Tipp' : 'BayernOriginal Pick'}</span>;
}

export function ProductCard({ product, source, showShopCta = true, position, clickEvent = 'product_click', sourceType = 'grid', collectionId, destinationId, eager }: ProductCardProps) {
  const { language } = useLanguage();
  const brand = product.brands_public;
  const name = language === 'de' ? product.name_de : product.name_en;
  const price = formatPrice(product.price, product.currency, language);
  const badges = (product.badges || []).map((b) => badgeLabel(b, language)).filter(Boolean).slice(0, 2);
  const shopUrl = productShopUrl(product);
  const href = `/products/${product.slug}`;
  const src = source || (typeof window !== 'undefined' ? window.location.pathname : '/');

  const onClick = () =>
    trackEvent({
      name: clickEvent,
      params: {
        product_id: product.id, maker_id: brand?.id || '', source_page: src, source_type: sourceType,
        ...(position != null ? { position } : {}), ...(collectionId ? { collection_id: collectionId } : {}), ...(destinationId ? { destination_id: destinationId } : {}),
      },
    });

  return (
    <article className="group flex flex-col">
      <Link to={href} onClick={onClick} className="block relative aspect-[4/5] md:aspect-square overflow-hidden bg-muted mb-3 md:mb-4 border border-border">
        {product.image_url && (
          <img
            src={product.image_url}
            alt={name}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.is_editors_pick && <span className="absolute left-2 top-2"><EditorsPick /></span>}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5">
        <h3 className="font-display text-base md:text-lg font-semibold leading-tight line-clamp-2">
          <Link to={href} onClick={onClick} className="hover:text-primary transition-colors">{name}</Link>
        </h3>
        {brand && (
          <Link to={`/brands/${brand.slug}`} className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline">
            {brand.name}
          </Link>
        )}
        {price && <p className="text-sm text-foreground/80">{price}</p>}
        {badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">{badges.map((b) => <span key={b} className="badge-region">{b}</span>)}</div>
        )}

        {showShopCta && brand && (
          <div className="mt-auto pt-2 space-y-1">
            {shopUrl ? (
              <>
                <a href={goPath(brand.slug, product.slug, src)} target="_blank" rel="noopener nofollow" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                  {language === 'de' ? 'Beim Macher kaufen →' : 'Shop at Maker →'}
                </a>
                <DisclosureNote kind={product.commercial_disclosure} />
                <ExternalShopDisclosure />
              </>
            ) : (
              <Link to={`/brands/${brand.slug}`} className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                {language === 'de' ? 'Macher entdecken →' : 'Discover Maker →'}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
