import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { brands, products, categories, regions } from '@/data/mockData';
import { cn } from '@/lib/utils';

const Brands = () => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [activeRegion, setActiveRegion] = useState('');

  const filteredBrands = useMemo(() => {
    return brands.filter(brand => {
      const matchesSearch = searchQuery === '' || 
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description[language].toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === '' || brand.categories.includes(activeCategory);
      const matchesRegion = activeRegion === '' || brand.region === activeRegion;

      return matchesSearch && matchesCategory && matchesRegion;
    });
  }, [searchQuery, activeCategory, activeRegion, language]);

  const getBrandProductCount = (brandId: string) => {
    return products.filter(p => p.brandId === brandId).length;
  };

  return (
    <Layout>
      <div className="container-wide py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2">
            {t('nav.brands')}
          </h1>
          <p className="text-muted-foreground">
            {t('brands.subtitle')}
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={`${t('nav.search')} brands...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory('')}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full transition-colors',
                activeCategory === ''
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              All
            </button>
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(activeCategory === cat.id ? '' : cat.id)}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-full transition-colors',
                  activeCategory === cat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {cat.name[language]}
              </button>
            ))}
          </div>
        </div>

        {/* Brands Grid */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBrands.map((brand, index) => (
              <Link
                key={brand.id}
                to={`/brands/${brand.id}`}
                className="group relative overflow-hidden rounded-2xl bg-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={brand.coverImage}
                    alt={brand.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  
                  {brand.featured && (
                    <span className="absolute top-3 right-3 px-2 py-1 text-xs font-medium bg-gold text-charcoal rounded-md">
                      Featured
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="relative p-6 -mt-12">
                  {/* Logo */}
                  <div className="w-16 h-16 rounded-xl bg-background shadow-elevated overflow-hidden mb-4">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                    {brand.name}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <MapPin className="h-3.5 w-3.5" />
                    {brand.region}
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {brand.description[language]}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {getBrandProductCount(brand.id)} {t('common.products').toLowerCase()}
                    </span>
                    <span className="text-primary font-medium group-hover:underline">
                      {t('common.learnMore')} →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No brands found matching your criteria.</p>
            <Button 
              variant="outline" 
              onClick={() => { setSearchQuery(''); setActiveCategory(''); setActiveRegion(''); }} 
              className="mt-4"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Brands;
