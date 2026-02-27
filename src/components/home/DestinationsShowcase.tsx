import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import catAlpineTowns from '@/assets/destinations/cat-alpine-towns.jpg';
import catHistoricCities from '@/assets/destinations/cat-historic-cities.jpg';
import catLakeDestinations from '@/assets/destinations/cat-lake-destinations.jpg';
import catFranconianWine from '@/assets/destinations/cat-franconian-wine.jpg';
import catBavarianForest from '@/assets/destinations/cat-bavarian-forest.jpg';
import catMajorCities from '@/assets/destinations/cat-major-cities.jpg';

interface DestinationTile {
  slug: string;
  titleEn: string;
  titleDe: string;
  teaserEn: string;
  teaserDe: string;
  ctaEn: string;
  ctaDe: string;
  image: string;
  altEn: string;
  altDe: string;
}

const tiles: DestinationTile[] = [
  {
    slug: 'alpine-towns',
    titleEn: 'Alpine Towns',
    titleDe: 'Alpenstädte',
    teaserEn: 'Charming mountain villages surrounded by dramatic peaks and lush green meadows.',
    teaserDe: 'Charmante Bergdörfer umgeben von dramatischen Gipfeln und saftig grünen Wiesen.',
    ctaEn: 'Explore Alpine Towns',
    ctaDe: 'Alpenstädte entdecken',
    image: catAlpineTowns,
    altEn: 'Alpine town in the Bavarian Alps near Garmisch-Partenkirchen',
    altDe: 'Alpenstadt in den Bayerischen Alpen bei Garmisch-Partenkirchen',
  },
  {
    slug: 'historic-cities',
    titleEn: 'Historic Cities',
    titleDe: 'Historische Städte',
    teaserEn: 'Medieval architecture, cobblestone streets, and centuries of Bavarian heritage.',
    teaserDe: 'Mittelalterliche Architektur, Kopfsteinpflaster und Jahrhunderte bayerischer Geschichte.',
    ctaEn: 'Explore Historic Cities',
    ctaDe: 'Historische Städte entdecken',
    image: catHistoricCities,
    altEn: 'Historic Bavarian city with baroque architecture and church spires',
    altDe: 'Historische bayerische Stadt mit barocker Architektur und Kirchtürmen',
  },
  {
    slug: 'lake-destinations',
    titleEn: 'Lake Destinations',
    titleDe: 'Seenziele',
    teaserEn: 'Crystal-clear Alpine lakes framed by mountains, perfect for relaxation and water sports.',
    teaserDe: 'Kristallklare Alpenseen eingerahmt von Bergen, ideal zum Entspannen und für Wassersport.',
    ctaEn: 'Explore Lake Destinations',
    ctaDe: 'Seenziele entdecken',
    image: catLakeDestinations,
    altEn: 'Bavarian Alpine lake with crystal clear water and mountain backdrop',
    altDe: 'Bayerischer Alpensee mit kristallklarem Wasser und Bergkulisse',
  },
  {
    slug: 'franconian-wine-towns',
    titleEn: 'Franconian Wine Towns',
    titleDe: 'Fränkische Weinstädte',
    teaserEn: 'Rolling vineyards, riverside charm, and world-class Franconian wines to discover.',
    teaserDe: 'Sanfte Weinberge, Flussidylle und erstklassige fränkische Weine zum Entdecken.',
    ctaEn: 'Explore Wine Towns',
    ctaDe: 'Weinstädte entdecken',
    image: catFranconianWine,
    altEn: 'Franconian wine town with terraced vineyards along the Main river',
    altDe: 'Fränkische Weinstadt mit Terrassenweingärten am Main',
  },
  {
    slug: 'bavarian-forest',
    titleEn: 'Bavarian Forest',
    titleDe: 'Bayerischer Wald',
    teaserEn: 'Ancient woodland, misty trails, and untouched nature in Germany\'s oldest national park.',
    teaserDe: 'Urwald, neblige Pfade und unberührte Natur in Deutschlands ältestem Nationalpark.',
    ctaEn: 'Explore the Forest',
    ctaDe: 'Den Wald entdecken',
    image: catBavarianForest,
    altEn: 'Misty hiking trail through the ancient Bavarian Forest national park',
    altDe: 'Nebliger Wanderweg durch den Nationalpark Bayerischer Wald',
  },
  {
    slug: 'major-cities',
    titleEn: 'Major Cities',
    titleDe: 'Großstädte',
    teaserEn: 'Vibrant urban culture, world-class museums, and iconic Bavarian landmarks.',
    teaserDe: 'Lebendige Stadtkultur, Weltklasse-Museen und ikonische bayerische Wahrzeichen.',
    ctaEn: 'Explore Major Cities',
    ctaDe: 'Großstädte entdecken',
    image: catMajorCities,
    altEn: 'Munich cityscape with historic cathedral and vibrant urban life',
    altDe: 'Münchner Stadtbild mit historischem Dom und lebendigem Stadtleben',
  },
];

export function DestinationsShowcase() {
  const { language } = useLanguage();

  const sectionTitle = language === 'de'
    ? 'Entdecke Bayerns schönste Reiseziele'
    : "Discover Bavaria's Most Beautiful Destinations";

  const introText = language === 'de'
    ? 'Von den schneebedeckten Gipfeln der Alpen über glitzernde Seen und historische Altstädte bis hin zu fränkischen Weinbergen und den mystischen Wäldern des Bayerischen Waldes — Bayern bietet eine unvergleichliche Vielfalt an Reisezielen für jeden Geschmack.'
    : 'From the snow-capped peaks of the Alps and shimmering lakes to medieval old towns, Franconian vineyards, and the mystical depths of the Bavarian Forest — Bavaria offers an unparalleled diversity of travel destinations for every taste.';

  return (
    <section className="py-12 md:py-24">
      <div className="container-wide">
        <div className="text-center mb-8 md:mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl md:text-4xl font-semibold mb-3 md:mb-5 text-foreground">
            {sectionTitle}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            {introText}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {tiles.map((tile, index) => {
            const title = language === 'de' ? tile.titleDe : tile.titleEn;
            const teaser = language === 'de' ? tile.teaserDe : tile.teaserEn;
            const cta = language === 'de' ? tile.ctaDe : tile.ctaEn;
            const alt = language === 'de' ? tile.altDe : tile.altEn;

            return (
              <Link
                key={tile.slug}
                to={`/destinations#${tile.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl animate-fade-in-up block"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <img
                  src={tile.image}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent transition-opacity duration-500 group-hover:from-charcoal/95" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                  <h3 className="font-display text-lg md:text-xl font-semibold text-cream mb-1.5">
                    {title}
                  </h3>
                  <p className="text-cream/80 text-sm leading-relaxed mb-3 line-clamp-2">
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
