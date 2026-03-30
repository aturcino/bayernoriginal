import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProductWithRelations } from '@/hooks/useProducts';

interface ProductCardProps {
  product: ProductWithRelations;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useLanguage();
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
          className="block relative aspect-[4/5] md:aspect-square overflow-hidden rounded-lg md:rounded-xl bg-card mb-2 md:mb-4"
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
        <div className="block relative aspect-[4/5] md:aspect-square overflow-hidden rounded-lg md:rounded-xl bg-card mb-2 md:mb-4">
          {product.image_url && (
            <img
              src={product.image_url}
              alt={name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}

      <div className="space-y-1 md:space-y-2">
        {brand && (
          <Link 
            to={`/brands/${brand.slug}`}
            className="text-[10px] md:text-xs font-medium text-primary hover:underline"
          >
            {brand.name}
          </Link>
        )}
        
        <h3 className="font-display font-medium text-sm md:text-base leading-tight">
          {hasLink ? (
            <a 
              href={product.affiliate_url!} 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {name}
            </a>
          ) : (
            <span>{name}</span>
          )}
        </h3>
        
        {description && (
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 hidden md:block">
            {description}
          </p>
        )}

        <div className="pt-1 md:pt-2">
          <span className="font-display font-semibold text-sm md:text-lg">
            €{product.price}
          </span>
        </div>
      </div>
    </article>
  );
}
