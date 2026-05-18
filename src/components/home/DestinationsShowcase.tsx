import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import catAlpineTowns from '@/assets/destinations/cat-alpine-towns.jpg';
import catHistoricCities from '@/assets/destinations/cat-historic-cities.jpg';
import catLakeDestinations from '@/assets/destinations/cat-lake-destinations.jpg';
import catFranconianWine from '@/assets/destinations/cat-franconian-wine.jpg';
import catMajorCities from '@/assets/destinations/cat-major-cities.jpg';

interface DestinationTile {
  slug: string;
  titleEn: string;
  titleDe: string;
  teaserEn: string;
  teaserDe: string;
  ctaEn: string;
  ctaDe: string;
  makerCount: number;
  image: string;
  altEn: string;
  altDe: string;
}

const tiles: DestinationTile[] = [
  {
    slug: 'alpine-towns',
    titleEn: 'Alpine Towns',
    titleDe: 'Alpenstädte',
    teaserEn: 'Where wood-carvers and dairy farmers work in the shadow of the mountains.',
    teaserDe: 'Wo Holzschnitzer und Senner im Schatten der Berge arbeiten.',
    ctaEn: 'Explore makers',
    ctaDe: 'Macher entdecken',
    makerCount: 8,
    image: catAlpineTowns,
    altEn: 'Alpine town in the Bavarian Alps near Garmisch-Partenkirchen',
    altDe: 'Alpenstadt in den Bayerischen Alpen bei Garmisch-Partenkirchen',
  },
  {
    slug: 'historic-cities',
    titleEn: 'Historic Cities',
    titleDe: 'Historische Städte',
    teaserEn: 'Old-town workshops keeping medieval craft alive in the 21st century.',
    teaserDe: 'Altstadt-Werkstätten, die mittelalterliches Handwerk lebendig halten.',
    ctaEn: 'Explore makers',
    ctaDe: 'Macher entdecken',
    makerCount: 12,
    image: catHistoricCities,
    altEn: 'Historic Bavarian city with baroque architecture and church spires',
    altDe: 'Historische bayerische Stadt mit barocker Architektur und Kirchtürmen',
  },
  {
    slug: 'lake-destinations',
    titleEn: 'Lake Regions',
    titleDe: 'Seenregionen',
    teaserEn: 'Smokers, brewers, and ceramicists scattered along Bavaria’s alpine lakes.',
    teaserDe: 'Räucherer, Brauer und Keramiker entlang der bayerischen Alpenseen.',
    ctaEn: 'Explore makers',
    ctaDe: 'Macher entdecken',
    makerCount: 6,
    image: catLakeDestinations,
    altEn: 'Bavarian Alpine lake with crystal clear water and mountain backdrop',
    altDe: 'Bayerischer Alpensee mit kristallklarem Wasser und Bergkulisse',
  },
  {
    slug: 'franconian-wine-towns',
    titleEn: 'Franconian Wine Towns',
    titleDe: 'Fränkische Weinstädte',
    teaserEn: 'Generations of vintners crafting Silvaner from steep terraced vineyards.',
    teaserDe: 'Generationen von Winzern, die Silvaner aus steilen Terrassenlagen keltern.',
    ctaEn: 'Explore makers',
    ctaDe: 'Macher entdecken',
    makerCount: 9,
    image: catFranconianWine,
    altEn: 'Franconian wine town with terraced vineyards along the Main river',
    altDe: 'Fränkische Weinstadt mit Terrassenweingärten am Main',
  },
  {
    slug: 'major-cities',
    titleEn: 'Major Cities',
    titleDe: 'Großstädte',
    teaserEn: 'Studios and ateliers in the heart of Munich, Nuremberg, and Augsburg.',
    teaserDe: 'Studios und Ateliers im Herzen von München, Nürnberg und Augsburg.',
    ctaEn: 'Explore makers',
    ctaDe: 'Macher entdecken',
    makerCount: 14,
    image: catMajorCities,
    altEn: 'Munich cityscape with historic cathedral and vibrant urban life',
    altDe: 'Münchner Stadtbild mit historischem Dom und lebendigem Stadtleben',
  },
];

export function DestinationsShowcase() {
  const { language, t } = useLanguage();

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container-wide">
        <div className="text-center mb-8 md:mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-3 md:mb-5 text-foreground">
            {t('destinations.title')}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            {t('destinations.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {tiles.map((tile, index) => {
            const title = language === 'de' ? tile.titleDe : tile.titleEn;
            const teaser = language === 'de' ? tile.teaserDe : tile.teaserEn;
            const cta = language === 'de' ? tile.ctaDe : tile.ctaEn;
            const alt = language === 'de' ? tile.altDe : tile.altEn;

            return (
              <Link
                key={tile.slug}
                to={`/destinations#${tile.slug}`}
                className="group relative aspect-[4/3] overflow-hidden border border-border animate-fade-in-up block"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <img
                  src={tile.image}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent transition-opacity duration-500 group-hover:from-charcoal/95" />

                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-honey-light mb-2">
                    {tile.makerCount} {t('region.makers')}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-cream mb-1.5 leading-tight">
                    {title}
                  </h3>
                  <p className="text-cream/85 text-sm leading-relaxed mb-3 line-clamp-2 font-body">
                    {teaser}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cream group-hover:gap-2.5 transition-all duration-300">
                    {cta}
                    <ArrowRight className="h-4 w-4" />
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
