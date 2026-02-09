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

  const productLink = product.affiliate_url || `/products/${product.slug}`;
  const isExternal = !!product.affiliate_url;

  return (
    <article className="group">
      {isExternal ? (
        <a 
          href={productLink}
          target="_blank"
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
          {product.is_featured && (
            <span className="absolute top-2 left-2 md:top-3 md:left-3 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium bg-primary text-primary-foreground rounded-md">
              Featured
            </span>
          )}
        </a>
      ) : (
        <Link 
          to={productLink}
          className="block relative aspect-[4/5] md:aspect-square overflow-hidden rounded-lg md:rounded-xl bg-card mb-2 md:mb-4"
        >
          {product.image_url && (
            <img
              src={product.image_url}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          {product.is_featured && (
            <span className="absolute top-2 left-2 md:top-3 md:left-3 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium bg-primary text-primary-foreground rounded-md">
              Featured
            </span>
          )}
        </Link>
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
          {isExternal ? (
            <a 
              href={productLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {name}
            </a>
          ) : (
            <Link to={productLink} className="hover:text-primary transition-colors">
              {name}
            </Link>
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
