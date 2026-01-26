import { Link } from 'react-router-dom';
import { UtensilsCrossed, Home, Shirt, Baby, Gift, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { categories } from '@/data/mockData';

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

  return (
    <section className="py-16 md:py-20">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            {t('categories.title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Gift;
            return (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group relative aspect-square overflow-hidden rounded-xl bg-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name[language]}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="w-12 h-12 rounded-full bg-cream/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:bg-cream/30 transition-colors">
                    <Icon className="h-5 w-5 text-cream" />
                  </div>
                  <h3 className="font-display text-sm md:text-base font-medium text-cream text-center">
                    {category.name[language]}
                  </h3>
                  <span className="text-xs text-cream/70 mt-1">
                    {category.productCount} {t('common.products').toLowerCase()}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
