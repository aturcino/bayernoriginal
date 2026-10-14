import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { REGIONS } from '@/data/regions';

interface Props {
  basePath?: string;
}

export function MakersByRegionGrid({ basePath = '/makers' }: Props) {
  const { language } = useLanguage();
  const { data: brands } = useBrands();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      {REGIONS.map((region) => {
        const regionBrands = (brands || []).filter((b: any) => b.region_key === region.key);
        const sample = regionBrands.slice(0, 3);
        const count = regionBrands.length;
        const name = language === 'de' ? region.nameDe : region.nameEn;
        const teaser = language === 'de' ? region.teaserDe : region.teaserEn;

        return (
          <Link
            key={region.key}
            to={`${basePath}?region=${region.key}`}
            aria-label={`${name}: ${count} ${language === 'de' ? 'Macher' : count === 1 ? 'maker' : 'makers'}`}
            className="group relative border border-border bg-card p-6 md:p-7 hover:border-primary/50 transition-colors block"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary mb-3">
              <MapPin className="h-3.5 w-3.5" />
              {language === 'de' ? 'Region' : 'Region'}
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold mb-2 text-foreground">
              {name}
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
              {teaser}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {sample.length > 0 ? (
                  sample.map((b: any) => (
                    <div
                      key={b.id}
                      className="w-9 h-9 rounded-full bg-background border-2 border-card overflow-hidden flex items-center justify-center text-[10px] font-semibold text-muted-foreground"
                      title={b.name}
                    >
                      {b.logo_url ? (
                        <img src={b.logo_url} alt={b.name} className="w-full h-full object-contain p-0.5" />
                      ) : (
                        b.name.slice(0, 2).toUpperCase()
                      )}
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground italic">
                    {language === 'de' ? 'Noch keine Macher' : 'No makers yet'}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
                {count > 0
                  ? `${count} ${language === 'de' ? 'Macher' : count === 1 ? 'maker' : 'makers'}`
                  : language === 'de' ? 'Erster Macher' : 'Be the first'}
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
