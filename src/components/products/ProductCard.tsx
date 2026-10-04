import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProductWithRelations } from '@/hooks/useProducts';
import { goPath } from '@/lib/outbound';
import { ExternalShopDisclosure } from '@/components/ExternalShopDisclosure';

interface ProductCardProps {
  product: ProductWithRelations;
  /** Where the card is shown, used for outbound click attribution. */
  source?: string;
  showShopCta?: boolean;
}

const BADGE_LABELS: Record<string, { en: string; de: string }> = {
  'made-in-bavaria': { en: 'Made in Bavaria', de: 'Made in Bayern' },
  handmade: { en: 'Handmade', de: 'Handgemacht' },
  premium: { en: 'Premium', de: 'Premium' },
  independent: { en: 'Independent Maker', de: 'Unabhängiger Macher' },
  heritage: { en: 'Bavarian Heritage', de: 'Bayerische Tradition' },
};

export function badgeLabel(key: string, language: 'en' | 'de') {
  return BADGE_LABELS[key]?.[language];
}

export function formatPrice(price: number | null | undefined, currency = 'EUR', language: 'en' | 'de') {
  if (!price || price <= 0) return null;
  return new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency }).format(price);
}

export function ProductCard({ product, source, showShopCta = true }: ProductCardProps) {
  const { language } = useLanguage();
  const brand = product.brands_public;
  const name = language === 'de' ? product.name_de : product.name_en;
  const price = formatPrice(product.price, product.currency, language);
  const badges = ((product as { badges?: string[] }).badges || [])
    .map((b) => badgeLabel(b, language))
    .filter(Boolean)
    .slice(0, 2);
  const canShop = showShopCta && brand && (product.affiliate_url || (brand as { website?: string | null }).website);

  const image = (
    <>
      {product.image_url && (
        <img
          src={product.image_url}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </>
  );
  const imageClass = 'block relative aspect-[4/5] md:aspect-square overflow-hidden bg-muted mb-3 md:mb-4 border border-border';

  return (
    <article className="group flex flex-col">
      {brand ? <Link to={`/brands/${brand.slug}`} className={imageClass}>{image}</Link> : <div className={imageClass}>{image}</div>}

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap gap-1.5">
          {product.categories && (
            <span className="badge-category">{language === 'de' ? product.categories.name_de : product.categories.name_en}</span>
          )}
          {badges.map((b) => <span key={b} className="badge-region">{b}</span>)}
        </div>

        {brand && (
          <Link to={`/brands/${brand.slug}`} className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline">
            {brand.name}
          </Link>
        )}
        <h3 className="font-display text-base md:text-lg font-semibold leading-tight">
          {brand ? <Link to={`/brands/${brand.slug}`} className="hover:text-primary transition-colors">{name}</Link> : name}
        </h3>
        {price && <p className="text-sm text-foreground/80">{price}</p>}

        {canShop && (
          <div className="mt-auto pt-2 space-y-1">
            <a
              href={goPath(brand!.slug, product.slug, source)}
              target="_blank"
              rel="noopener nofollow"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              {language === 'de' ? 'Beim Macher kaufen →' : 'Shop at Maker →'}
            </a>
            <ExternalShopDisclosure />
          </div>
        )}
      </div>
    </article>
  );
}
