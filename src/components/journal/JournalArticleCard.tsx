import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { localizedSlug, type JournalArticle } from '@/hooks/useJournal';
import { JournalSeriesLabel } from '@/components/journal/JournalSeries';
import { PartnerFeatureDisclosure } from '@/components/PartnerFeatureDisclosure';

export function JournalArticleCard({ article }: { article: JournalArticle }) {
  const { language } = useLanguage();
  const title = language === 'de' ? article.title_de : article.title_en;
  const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;

  return (
    <article className="group">
      <Link to={`/blog/${localizedSlug(article, language)}`} className="block">
        <div className="mb-4 aspect-video overflow-hidden border border-border bg-muted">
          {article.image_url ? (
            <img
              src={article.image_url}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <CalendarDays className="h-9 w-9" />
            </div>
          )}
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {article.series_slug && <JournalSeriesLabel slug={article.series_slug} language={language} />}
          {article.is_partner_feature && <PartnerFeatureDisclosure compact />}
        </div>
        <h3 className="mb-2 font-display text-xl font-semibold leading-tight transition-colors group-hover:text-primary">
          {title}
        </h3>
        {excerpt && <p className="mb-3 line-clamp-3 text-sm text-muted-foreground">{excerpt}</p>}
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          {language === 'de' ? 'Geschichte lesen' : 'Read story'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </article>
  );
}