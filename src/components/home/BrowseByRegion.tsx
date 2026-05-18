import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

interface RegionTile {
  slug: string;
  name: string;
  descEn: string;
  descDe: string;
  makerCount: number;
}

const regions: RegionTile[] = [
  { slug: 'oberbayern', name: 'Oberbayern', descEn: 'The classic Bavarian heartland.', descDe: 'Das klassische bayerische Herzland.', makerCount: 14 },
  { slug: 'chiemgau', name: 'Chiemgau', descEn: 'Lakes, peaks, dairy and cured meats.', descDe: 'Seen, Gipfel, Milchwirtschaft und Geräuchertes.', makerCount: 7 },
  { slug: 'allgaeu', name: 'Allgäu', descEn: 'Cheesemakers and alpine textile crafts.', descDe: 'Käser und alpines Textilhandwerk.', makerCount: 9 },
  { slug: 'franken', name: 'Franken', descEn: 'Wine country, brewing, and gingerbread.', descDe: 'Weinland, Brauwesen und Lebkuchen.', makerCount: 12 },
  { slug: 'bayerischer-wald', name: 'Bayerischer Wald', descEn: 'Glassblowers and woodworkers of the eastern forests.', descDe: 'Glasbläser und Holzhandwerker der östlichen Wälder.', makerCount: 5 },
  { slug: 'garmisch-zugspitze', name: 'Garmisch & Zugspitze', descEn: 'High-alpine craft beneath Germany’s tallest peak.', descDe: 'Hochalpines Handwerk unterhalb von Deutschlands höchstem Gipfel.', makerCount: 6 },
];

export function BrowseByRegion() {
  const { t, language } = useLanguage();

  return (
    <section className="py-12 md:py-24 section-alt border-t border-border">
      <div className="container-wide">
        <div className="max-w-3xl mb-10 md:mb-14">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-3 md:mb-4 tracking-tight">
            {t('region.title')}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            {t('region.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {regions.map((region, index) => (
            <Link
              key={region.slug}
              to={`/brands?region=${encodeURIComponent(region.name)}`}
              className="group block bg-card border border-border p-6 md:p-8 hover:border-primary hover:bg-primary/5 transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-3 mb-2 md:mb-3">
                <h3 className="font-display text-xl md:text-2xl font-semibold leading-tight group-hover:text-primary transition-colors">
                  {region.name}
                </h3>
                <span className="text-[10px] md:text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-sm shrink-0">
                  {region.makerCount} {t('region.makers')}
                </span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {language === 'de' ? region.descDe : region.descEn}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
