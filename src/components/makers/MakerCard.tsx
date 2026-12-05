import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizePlace } from '@/components/Place';
import { adminRegionLabel } from '@/lib/adminRegions';
import { trackEvent } from '@/lib/analytics';
import type { BrandWithCategories } from '@/hooks/useBrands';

const realLogo = (u: string | null) => !!u && !u.includes('bo-placeholder');

export function MakerCard({ maker, position }: { maker: BrandWithCategories; position?: number }) {
  const { language } = useLanguage();
  const m = maker as BrandWithCategories & { town?: string | null; admin_region?: string | null };
  const description = language === 'de' ? maker.description_de || maker.description_en : maker.description_en || maker.description_de;
  const place = [localizePlace(m.town || '', language), adminRegionLabel(m.admin_region, language)].filter(Boolean).join(' · ');

  const body = (
    <>
      {realLogo(maker.logo_url) && (
        <div className="h-20 mb-5 flex items-center">
          <img src={maker.logo_url!} alt={`${maker.name} Logo`} loading="lazy" className="max-h-16 max-w-[160px] object-contain" />
        </div>
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className={`font-display font-semibold leading-tight group-hover:text-primary transition-colors ${realLogo(maker.logo_url) ? 'text-lg' : 'text-2xl text-primary'}`}>{maker.name}</h3>
        {maker.website && <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden />}
      </div>
      {place && <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{place}</p>}
      {description && <p className="text-sm text-muted-foreground mt-3 line-clamp-3">{description}</p>}
    </>
  );

  const cls = 'group block h-full border border-border bg-background p-5 md:p-6 transition-colors';
  if (!maker.website) return <div className={cls}>{body}</div>;
  return (
    <a href={maker.website} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-primary`}
      aria-label={`${maker.name} – ${language === 'de' ? 'Website öffnen (neuer Tab)' : 'open website (new tab)'}`}
      onClick={() => trackEvent({ name: 'maker_website_click', params: { maker_id: maker.id, maker_name: maker.name, position } })}>
      {body}
    </a>
  );
}
