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

  return (
    <article className="group">
      <Link 
        to={`/products/${product.slug}`}
        className="block relative aspect-square overflow-hidden rounded-xl bg-card mb-4"
      >
        {product.image_url && (
          <img
            src={product.image_url}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.is_featured && (
          <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-md">
            Featured
          </span>
        )}
      </Link>

      <div className="space-y-2">
        {brand && (
          <Link 
            to={`/brands/${brand.slug}`}
            className="text-xs font-medium text-primary hover:underline"
          >
            {brand.name}
          </Link>
        )}
        
        <h3 className="font-display font-medium text-base leading-tight">
          <Link to={`/products/${product.slug}`} className="hover:text-primary transition-colors">
            {name}
          </Link>
        </h3>
        
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between pt-2">
          <span className="font-display font-semibold text-lg">
            €{product.price}
          </span>
          
          {product.affiliate_url && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs"
            >
              <a 
                href={product.affiliate_url} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {t('product.buyOn')} {brand?.name.split(' ')[0]}
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
