import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { products } from '@/data/mockData';
import { ProductCard } from '@/components/products/ProductCard';

export function FeaturedProducts() {
  const { t } = useLanguage();
  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">
              {t('featured.title')}
            </h2>
            <p className="text-muted-foreground">
              {t('featured.subtitle')}
            </p>
          </div>
          <Button asChild variant="ghost" className="gap-2 self-start md:self-auto">
            <Link to="/products">
              {t('featured.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredProducts.map((product, index) => (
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
