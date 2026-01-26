import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Product, brands } from '@/data/mockData';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const brand = brands.find(b => b.id === product.brandId);

  return (
    <article className="group">
      <Link 
        to={`/products/${product.id}`}
        className="block relative aspect-square overflow-hidden rounded-xl bg-card mb-4"
      >
        <img
          src={product.image}
          alt={product.name[language]}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-md">
            Featured
          </span>
        )}
      </Link>

      <div className="space-y-2">
        {brand && (
          <Link 
            to={`/brands/${brand.id}`}
            className="text-xs font-medium text-primary hover:underline"
          >
            {brand.name}
          </Link>
        )}
        
        <h3 className="font-display font-medium text-base leading-tight">
          <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name[language]}
          </Link>
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description[language]}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="font-display font-semibold text-lg">
            €{product.price}
          </span>
          
          <Button
            asChild
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
          >
            <a 
              href={product.affiliateUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {t('product.buyOn')} {brand?.name.split(' ')[0]}
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
