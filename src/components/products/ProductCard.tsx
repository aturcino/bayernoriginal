import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProductWithRelations } from '@/hooks/useProducts';

interface ProductCardProps {
  product: ProductWithRelations;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const brand = product.brands;
  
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

        <div className="flex items-center justify-between pt-1 md:pt-2">
          <span className="font-display font-semibold text-sm md:text-lg">
            €{product.price}
          </span>
          
          {product.affiliate_url && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="gap-1 md:gap-1.5 text-[10px] md:text-xs h-7 md:h-8 px-2 md:px-3"
            >
              <a 
                href={product.affiliate_url} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <span className="hidden sm:inline">{t('product.buyOn')} {brand?.name.split(' ')[0]}</span>
                <span className="sm:hidden">Buy</span>
                <ExternalLink className="h-2.5 w-2.5 md:h-3 md:w-3" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
