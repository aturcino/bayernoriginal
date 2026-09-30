import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export const JOURNAL_SERIES = [
  {
    slug: 'maker-of-the-week',
    en: 'Maker of the Week',
    de: 'Macher der Woche',
  },
  {
    slug: 'bavaria-at-home',
    en: 'Bavaria at Home',
    de: 'Bayern für Zuhause',
  },
  {
    slug: 'made-for-the-mountains',
    en: 'Made for the Mountains',
    de: 'Für die Berge gemacht',
  },
  {
    slug: 'bavarian-gift-guide',
    en: 'A Bavarian Gift Guide',
    de: 'Bayerischer Geschenkführer',
  },
] as const;

export type JournalSeriesSlug = (typeof JOURNAL_SERIES)[number]['slug'];

export function getJournalSeries(slug: string | null | undefined) {
  return JOURNAL_SERIES.find((series) => series.slug === slug);
}

interface JournalSeriesLabelProps {
  slug: string;
  language: 'en' | 'de';
  linked?: boolean;
  className?: string;
}

export function JournalSeriesLabel({ slug, language, linked = false, className }: JournalSeriesLabelProps) {
  const series = getJournalSeries(slug);
  if (!series) return null;

  const content = (
    <span className={cn('text-xs font-semibold uppercase tracking-wider text-primary', className)}>
      {series[language]}
    </span>
  );

  return linked ? <Link to={`/blog?series=${series.slug}`}>{content}</Link> : content;
}