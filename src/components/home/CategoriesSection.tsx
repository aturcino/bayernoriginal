import { Link } from 'react-router-dom';
import { UtensilsCrossed, Home, Shirt, Baby, Gift, Sparkles, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories } from '@/hooks/useCategories';

const iconMap: { [key: string]: React.ElementType } = {
  UtensilsCrossed,
  Home,
  Shirt,
  Baby,
  Gift,
  Sparkles,
};

export function CategoriesSection() {
  const { t, language } = useLanguage();
  const { data: categories, isLoading } = useCategories();

  if (isLoading) {
    return (
      <section className="py-10 md:py-20">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section className="py-10 md:py-20">
      <div className="container-wide">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="font-display text-2xl md:text-4xl font-semibold mb-2 md:mb-4">
            {t('categories.title')}
          </h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon || ''] || Gift;
            const name = language === 'de' ? category.name_de : category.name_en;
            
            return (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group relative aspect-square overflow-hidden rounded-xl bg-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Background Image */}
                {category.image_url && (
                  <img
                    src={category.image_url}
                    alt={name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-2 md:p-4">
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-cream/20 backdrop-blur-sm flex items-center justify-center mb-2 md:mb-3 group-hover:bg-cream/30 transition-colors">
                    <Icon className="h-4 w-4 md:h-5 md:w-5 text-cream" />
                  </div>
                  <h3 className="font-display text-xs md:text-base font-medium text-cream text-center">
                    {name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
