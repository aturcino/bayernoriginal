import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizePlace } from '@/components/Place';
import { categoryLabel, MAIN_CATEGORY_SLUGS } from '@/lib/makerCategories';
import type { BrandWithCategories } from '@/hooks/useBrands';

export function MakerCard({ maker }: { maker: BrandWithCategories }) {
  const { language } = useLanguage();
  const m = maker as BrandWithCategories & { town?: string | null };
  const cat = maker.brand_categories?.map((bc) => bc.categories?.slug).find((s) => (MAIN_CATEGORY_SLUGS as readonly string[]).includes(s));
  const description = language === 'de' ? maker.description_de || maker.description_en : maker.description_en || maker.description_de;
  return (
    <Link to={`/brands/${maker.slug}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-muted relative">
        {maker.cover_image_url ? (
          <img src={maker.cover_image_url} alt={maker.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : maker.logo_url ? (
          <img src={maker.logo_url} alt={maker.name} loading="lazy" className="w-full h-full object-contain p-10 bg-background" />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-display text-3xl text-primary">B+O</div>
        )}
      </div>
      <div className="pt-3">
        {cat && <p className="text-xs uppercase tracking-wider text-primary mb-1">{categoryLabel(cat, language)}</p>}
        <h3 className="font-display text-lg font-semibold leading-tight group-hover:text-primary transition-colors">{maker.name}</h3>
        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
          <MapPin className="h-3.5 w-3.5" />{localizePlace(m.town || maker.region, language)}
        </p>
        {description && <p className="hidden md:block text-sm text-muted-foreground mt-2 line-clamp-2">{description}</p>}
      </div>
    </Link>
  );
}
