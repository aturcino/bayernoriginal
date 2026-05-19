// Single source of truth for the 6 canonical Bavarian regions.

export type RegionKey =
  | 'oberbayern'
  | 'chiemgau'
  | 'allgaeu'
  | 'franken'
  | 'bayerischer-wald'
  | 'garmisch-zugspitze'
  | 'schwaben'
  | 'oberpfalz';

export interface Region {
  key: RegionKey;
  nameEn: string;
  nameDe: string;
  teaserEn: string;
  teaserDe: string;
}

export const REGIONS: Region[] = [
  {
    key: 'oberbayern',
    nameEn: 'Oberbayern',
    nameDe: 'Oberbayern',
    teaserEn: 'Munich studios, lakeside craftspeople, and the heart of Bavaria.',
    teaserDe: 'Münchner Ateliers, Macher an den Seen und das Herz Bayerns.',
  },
  {
    key: 'chiemgau',
    nameEn: 'Chiemgau',
    nameDe: 'Chiemgau',
    teaserEn: 'Brewers, smokers, and farmers around the Chiemsee.',
    teaserDe: 'Brauer, Räucherer und Bauern rund um den Chiemsee.',
  },
  {
    key: 'allgaeu',
    nameEn: 'Allgäu',
    nameDe: 'Allgäu',
    teaserEn: 'Alpine dairies, mountain weavers, and lakeside makers.',
    teaserDe: 'Alpensennereien, Bergweber und Macher am See.',
  },
  {
    key: 'franken',
    nameEn: 'Franken',
    nameDe: 'Franken',
    teaserEn: 'Vintners, gingerbread bakers, and old-town workshops.',
    teaserDe: 'Winzer, Lebkuchenbäcker und Altstadt-Werkstätten.',
  },
  {
    key: 'bayerischer-wald',
    nameEn: 'Bayerischer Wald',
    nameDe: 'Bayerischer Wald',
    teaserEn: 'Glassblowers, beekeepers, and forest artisans in eastern Bavaria.',
    teaserDe: 'Glasbläser, Imker und Waldhandwerker im Osten Bayerns.',
  },
  {
    key: 'garmisch-zugspitze',
    nameEn: 'Garmisch & Zugspitze',
    nameDe: 'Garmisch & Zugspitze',
    teaserEn: 'Wood-carvers and craftspeople under Germany’s highest peak.',
    teaserDe: 'Holzschnitzer und Handwerker unter Deutschlands höchstem Gipfel.',
  },
  {
    key: 'schwaben',
    nameEn: 'Schwaben',
    nameDe: 'Schwaben',
    teaserEn: 'Danube spice merchants, weavers, and craftspeople of Bavarian Swabia.',
    teaserDe: 'Donau-Gewürzhändler, Weber und Handwerker im bayerischen Schwaben.',
  },
  {
    key: 'oberpfalz',
    nameEn: 'Oberpfalz',
    nameDe: 'Oberpfalz',
    teaserEn: 'Regensburg makers, glass artisans, and old-town craftspeople of the Upper Palatinate.',
    teaserDe: 'Regensburger Macher, Glaskünstler und Altstadt-Handwerker der Oberpfalz.',
  },
];

export function getRegion(key?: string | null): Region | undefined {
  if (!key) return undefined;
  return REGIONS.find((r) => r.key === key);
}

export function getRegionLabel(key: string | null | undefined, language: 'en' | 'de'): string | undefined {
  const r = getRegion(key);
  if (!r) return undefined;
  return language === 'de' ? r.nameDe : r.nameEn;
}
