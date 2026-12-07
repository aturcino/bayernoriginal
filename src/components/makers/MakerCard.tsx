import { ArrowUpRight, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizePlace } from '@/components/Place';
import { adminRegionLabel } from '@/lib/adminRegions';
import { getMakerInitials, hasMakerLogo } from '@/lib/makerCard';
import { trackEvent } from '@/lib/analytics';
import type { BrandWithCategories } from '@/hooks/useBrands';

type CardMaker = BrandWithCategories & {
  town?: string | null;
  admin_region?: string | null;
  instagram_url?: string | null;
};

export function MakerCard({ maker, position }: { maker: BrandWithCategories; position?: number }) {
  const { language } = useLanguage();
  const m = maker as CardMaker;
  const description = language === 'de' ? maker.description_de || maker.description_en : maker.description_en || maker.description_de;
  const place = [localizePlace(m.town || '', language), adminRegionLabel(m.admin_region, language)].filter(Boolean).join(' · ');
  const hasLogo = hasMakerLogo(maker.logo_url);

  return (
    <article className="maker-card group flex h-full min-w-0 flex-col border bg-background p-4 transition-colors hover:border-primary/60 sm:p-5">
      <div className="flex items-start gap-3.5">
        <div className="maker-logo flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md">
          {hasLogo && maker.logo_url ? (
            <img
              src={maker.logo_url}
              alt={`${maker.name} Logo`}
              loading="lazy"
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <span className="font-display text-sm font-semibold" aria-hidden="true">
              {getMakerInitials(maker.name)}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 title={maker.name} className="maker-name font-display text-lg font-semibold leading-snug tracking-normal line-clamp-2 [@media(hover:hover)]:line-clamp-1 sm:text-xl">{maker.name}</h3>
          <address className="maker-location mt-0.5 truncate not-italic text-[11px] uppercase leading-4 tracking-normal">{place}</address>
        </div>
      </div>
      <p className="maker-description mt-2.5 text-sm leading-relaxed line-clamp-3">{description}</p>

      <div className="mt-3 flex items-center justify-between gap-3 border-t pt-2.5">
        {maker.website && (
          <a
            href={maker.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
            aria-label={`${maker.name} – ${language === 'de' ? 'Website öffnen (neuer Tab)' : 'open website (new tab)'}`}
            onClick={() => trackEvent({ name: 'maker_website_click', params: { maker_id: maker.id, maker_name: maker.name, position } })}
          >
            Website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        {m.instagram_url && (
          <a
            href={m.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            aria-label={`${maker.name} – Instagram (${language === 'de' ? 'neuer Tab' : 'new tab'})`}
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Instagram
          </a>
        )}
      </div>
    </article>
  );
}
