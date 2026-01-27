import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFeaturedProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/products/ProductCard';

export function FeaturedProducts() {
  const { t } = useLanguage();
  const { data: products, isLoading } = useFeaturedProducts(6);

  if (isLoading) {
    return (
      <section className="py-16 md:py-20 bg-card">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-10 md:py-20 bg-card">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-6 md:mb-12 gap-2">
          <div>
            <h2 className="font-display text-2xl md:text-4xl font-semibold mb-1 md:mb-2">
              {t('featured.title')}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              {t('featured.subtitle')}
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-4 shrink-0">
            <Link to="/products">
              <span className="hidden sm:inline">{t('featured.viewAll')}</span>
              <span className="sm:hidden">All</span>
              <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
