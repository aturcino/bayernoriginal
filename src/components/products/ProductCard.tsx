import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProductWithRelations } from '@/hooks/useProducts';

interface ProductCardProps {
  product: ProductWithRelations;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const brand = product.brands_public;

  const name = language === 'de' ? product.name_de : product.name_en;
  const description = language === 'de' ? product.description_de : product.description_en;

  const hasLink = !!product.affiliate_url;

  return (
    <article className="group">
      {hasLink ? (
        <a
          href={product.affiliate_url!}
          rel="noopener noreferrer"
          className="block relative aspect-[4/5] md:aspect-square overflow-hidden bg-muted mb-3 md:mb-4 border border-border"
        >
          {product.image_url && (
            <img
              src={product.image_url}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </a>
      ) : (
        <div className="block relative aspect-[4/5] md:aspect-square overflow-hidden bg-muted mb-3 md:mb-4 border border-border">
          {product.image_url && (
            <img
              src={product.image_url}
              alt={name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}

      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {product.region && <span className="badge-region">{product.region}</span>}
          {product.categories && (
            <span className="badge-category">
              {language === 'de' ? product.categories.name_de : product.categories.name_en}
            </span>
          )}
        </div>

        {brand && (
          <Link
            to={`/brands/${brand.slug}`}
            className="block font-display text-base md:text-lg font-semibold leading-tight hover:text-primary transition-colors"
          >
            {brand.name}
          </Link>
        )}

        <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
          {description || name}
        </p>

        <div className="pt-1">
          {hasLink ? (
            <a
              href={product.affiliate_url!}
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-primary hover:text-alpine-green-dark transition-colors"
            >
              {t('product.visitMaker')} →
            </a>
          ) : brand ? (
            <Link
              to={`/brands/${brand.slug}`}
              className="inline-flex items-center text-sm font-medium text-primary hover:text-alpine-green-dark transition-colors"
            >
              {t('product.visitMaker')} →
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
