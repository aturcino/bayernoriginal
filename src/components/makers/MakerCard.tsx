import { ArrowUpRight, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizePlace } from '@/components/Place';
import { adminRegionLabel } from '@/lib/adminRegions';
import { getMakerInitials } from '@/lib/makerCard';
import { trackEvent } from '@/lib/analytics';
import type { BrandWithCategories } from '@/hooks/useBrands';

const realLogo = (url: string | null) => !!url && !url.includes('bo-placeholder');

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
  const hasLogo = realLogo(maker.logo_url);

  return (
    <article className="group flex h-[360px] flex-col border border-border bg-background p-5 transition-colors hover:border-primary/60 md:p-6">
      <div className="mb-5 flex h-20 shrink-0 items-center rounded-sm bg-secondary/40 px-4">
        {hasLogo ? (
          <img
            src={maker.logo_url!}
            alt={`${maker.name} Logo`}
            loading="lazy"
            className="max-h-12 w-auto max-w-full object-contain"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background font-display text-lg font-semibold tracking-wide text-primary" aria-hidden="true">
            {getMakerInitials(maker.name)}
          </div>
        )}
      </div>

      <h3 className="h-14 font-display text-xl font-semibold leading-7 text-primary line-clamp-2">{maker.name}</h3>
      <p className="mt-1 h-4 truncate text-[11px] uppercase leading-4 tracking-wider text-muted-foreground">{place}</p>
      <p className="mt-3 h-[4.5rem] text-sm leading-6 text-muted-foreground line-clamp-3">{description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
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
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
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
