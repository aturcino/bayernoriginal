import { useParams, Link } from 'react-router-dom';
import { MapPin, ExternalLink, ArrowLeft } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { brands, products, categories } from '@/data/mockData';

const BrandDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  
  const brand = brands.find(b => b.id === id);
  const brandProducts = products.filter(p => p.brandId === id);

  if (!brand) {
    return (
      <Layout>
        <div className="container-wide py-16 text-center">
          <h1 className="font-display text-2xl font-semibold mb-4">Brand not found</h1>
          <Button asChild>
            <Link to="/brands">Back to Brands</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const brandCategories = categories.filter(c => brand.categories.includes(c.id));

  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={brand.coverImage}
          alt={brand.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="container-wide -mt-24 relative z-10 pb-12">
        {/* Back Link */}
        <Link 
          to="/brands"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          All Brands
        </Link>

        {/* Brand Header */}
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-elevated mb-8">
          <div className="flex flex-col md:flex-row gap-6 md:items-start">
            {/* Logo */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden shadow-medium bg-background flex-shrink-0">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                <h1 className="font-display text-2xl md:text-3xl font-semibold">
                  {brand.name}
                </h1>
                {brand.featured && (
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-gold/20 text-gold-dark rounded-md w-fit">
                    Featured Brand
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-muted-foreground mb-4">
                <MapPin className="h-4 w-4" />
                {brand.region}
              </div>

              <p className="text-muted-foreground mb-4 max-w-2xl">
                {brand.description[language]}
              </p>

              {brand.story && (
                <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
                  {brand.story[language]}
                </p>
              )}

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-4">
                {brandCategories.map((cat) => (
                  <span
                    key={cat.id}
                    className="px-3 py-1 text-xs bg-muted rounded-full text-muted-foreground"
                  >
                    {cat.name[language]}
                  </span>
                ))}
              </div>

              <Button asChild className="gap-2">
                <a href={brand.website} target="_blank" rel="noopener noreferrer">
                  {t('brands.visit')}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Products */}
        <div>
          <h2 className="font-display text-2xl font-semibold mb-6">
            {t('common.products')} ({brandProducts.length})
          </h2>

          {brandProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {brandProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No products available yet.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default BrandDetail;
