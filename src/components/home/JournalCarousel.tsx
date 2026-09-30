import * as React from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, CalendarDays, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticles, localizedSlug } from '@/hooks/useJournal';
import { cn } from '@/lib/utils';
import { JournalSeriesLabel } from '@/components/journal/JournalSeries';
import { PartnerFeatureDisclosure } from '@/components/PartnerFeatureDisclosure';
import { trackEvent } from '@/lib/analytics';

export function JournalCarousel() {
  const { t, language } = useLanguage();
  const { data: articles, isLoading } = useJournalArticles();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
    loop: false,
  });

  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (isLoading) {
    return (
      <section className="py-10 md:py-20 bg-background">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  const homepageArticles = articles?.slice(0, 3);
  if (!homepageArticles || homepageArticles.length === 0) return null;

  return (
    <section className="py-12 md:py-24 bg-background border-t border-border">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-2 md:mb-3 tracking-tight">
              {t('journal.title')}
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              {t('journal.subtitle')}
            </p>
          </div>
          <Link
            to="/blog"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded-sm shrink-0"
          >
            {t('journal.allArticles')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative group">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-6">
              {homepageArticles.map((article) => {
                const title = language === 'de' ? article.title_de : article.title_en;
                const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;
                const date = article.published_at
                  ? format(new Date(article.published_at), 'd MMM yyyy', {
                      locale: language === 'de' ? de : enUS,
                    })
                  : null;
                const category = (article as any).category;
                const categoryName = category
                  ? (language === 'de' ? category.name_de : category.name_en)
                  : null;

                return (
                  <div key={article.id} className="min-w-0 shrink-0 grow-0 pl-6 basis-[90%] sm:basis-1/2 lg:basis-[40%]">
                    <Link
                      to={`/blog/${localizedSlug(article, language)}`}
                      className="block group/card"
                      onClick={() => trackEvent({
                        name: 'journal_story_select',
                        params: {
                          article_slug: localizedSlug(article, language),
                          series_slug: article.series_slug || 'none',
                          surface: 'homepage',
                          destination_path: `/blog/${localizedSlug(article, language)}`,
                        },
                      })}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted border border-border mb-5">
                        {article.image_url ? (
                          <img
                            src={article.image_url}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <CalendarDays className="h-10 w-10" />
                          </div>
                        )}
                        {categoryName && (
                          <span className="absolute top-3 left-3 badge-category bg-background/90">
                            {categoryName}
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          {article.series_slug && <JournalSeriesLabel slug={article.series_slug} language={language} />}
                          {article.is_partner_feature && <PartnerFeatureDisclosure compact />}
                        </div>
                        <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight line-clamp-2 mb-3 group-hover/card:text-primary transition-colors tracking-tight">
                          {title}
                        </h3>
                        {excerpt && (
                          <p className="text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                            {excerpt}
                          </p>
                        )}
                        <div className="flex items-center gap-3 text-xs text-muted-foreground uppercase tracking-wider">
                          {date && <span>{date}</span>}
                          <span>·</span>
                          <span>4 min read</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute -left-3 md:-left-5 top-1/3 -translate-y-1/2 h-10 w-10 rounded-full bg-background border-border z-10 transition-opacity',
              !canScrollPrev && 'opacity-0 pointer-events-none',
            )}
            onClick={scrollPrev}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute -right-3 md:-right-5 top-1/3 -translate-y-1/2 h-10 w-10 rounded-full bg-background border-border z-10 transition-opacity',
              !canScrollNext && 'opacity-0 pointer-events-none',
            )}
            onClick={scrollNext}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
