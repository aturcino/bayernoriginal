import munich from '@/assets/destinations/munich.jpg';
import nuremberg from '@/assets/destinations/nuremberg.jpg';
import augsburg from '@/assets/destinations/augsburg.jpg';
import garmisch from '@/assets/destinations/garmisch.jpg';
import berchtesgaden from '@/assets/destinations/berchtesgaden.jpg';
import oberstdorf from '@/assets/destinations/oberstdorf.jpg';
import bamberg from '@/assets/destinations/bamberg.jpg';
import regensburg from '@/assets/destinations/regensburg.jpg';
import rothenburg from '@/assets/destinations/rothenburg.jpg';
import tegernsee from '@/assets/destinations/tegernsee.jpg';
import chiemsee from '@/assets/destinations/chiemsee.jpg';
import starnbergersee from '@/assets/destinations/starnbergersee.jpg';
import wuerzburg from '@/assets/destinations/wuerzburg.jpg';
import volkach from '@/assets/destinations/volkach.jpg';
import bavarianForest from '@/assets/destinations/bavarian-forest.jpg';
import zwiesel from '@/assets/destinations/zwiesel.jpg';
import fuessen from '@/assets/destinations/fuessen.jpg';
import walchensee from '@/assets/destinations/walchensee.jpg';
import lindau from '@/assets/destinations/lindau.jpg';
import ruhpolding from '@/assets/destinations/ruhpolding.jpg';
import dinkelsbuehl from '@/assets/destinations/dinkelsbuehl.jpg';
import mittenwald from '@/assets/destinations/mittenwald.jpg';
import ingolstadt from '@/assets/destinations/ingolstadt.jpg';
import passau from '@/assets/destinations/passau.jpg';

export const destinationImages: Record<string, string> = {
  munich,
  nuremberg,
  augsburg,
  'garmisch-partenkirchen': garmisch,
  berchtesgaden,
  oberstdorf,
  bamberg,
  regensburg,
  'rothenburg-ob-der-tauber': rothenburg,
  tegernsee,
  chiemsee,
  'starnberger-see': starnbergersee,
  wuerzburg,
  volkach,
  bodenmais: bavarianForest,
  zwiesel,
  fuessen,
  walchensee,
  lindau,
  ruhpolding,
  dinkelsbuehl,
  mittenwald,
  ingolstadt,
  passau,
};

export function getDestinationImage(slug: string): string | undefined {
  return destinationImages[slug];
}
