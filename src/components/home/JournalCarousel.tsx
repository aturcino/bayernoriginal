import * as React from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, CalendarDays, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useJournalArticles } from '@/hooks/useJournal';
import { cn } from '@/lib/utils';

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
  const [selectedSnap, setSelectedSnap] = React.useState(0);
  const [snapCount, setSnapCount] = React.useState(0);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedSnap(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Keyboard navigation
  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); scrollPrev(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollNext(); }
    },
    [scrollPrev, scrollNext],
  );

  if (isLoading) {
    return (
      <section className="py-10 md:py-20 bg-background">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (!articles || articles.length === 0) return null;

  return (
    <section className="py-10 md:py-20 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="flex items-end justify-between mb-6 md:mb-12 gap-2">
          <div>
            <h2 className="font-display text-2xl md:text-4xl font-semibold mb-1 md:mb-2">
              {language === 'de' ? 'Aus dem Journal' : 'From the Journal'}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              {language === 'de'
                ? 'Geschichten, Guides & Einblicke aus Bayern'
                : 'Stories, guides & insights from Bavaria'}
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-4 shrink-0">
            <Link to="/blog">
              <span className="hidden sm:inline">{language === 'de' ? 'Alle Artikel' : 'All articles'}</span>
              <span className="sm:hidden">All</span>
              <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
            </Link>
          </Button>
        </div>

        {/* Carousel */}
        <div
          className="relative group"
          role="region"
          aria-roledescription="carousel"
          aria-label={language === 'de' ? 'Journal Artikel' : 'Journal Articles'}
          onKeyDownCapture={handleKeyDown}
          tabIndex={0}
        >
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-4">
              {articles.map((article, idx) => {
                const title = language === 'de' ? article.title_de : article.title_en;
                const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;
                const date = article.published_at
                  ? format(new Date(article.published_at), 'd. MMM yyyy', {
                      locale: language === 'de' ? de : enUS,
                    })
                  : null;

                return (
                  <div
                    key={article.id}
                    className="min-w-0 shrink-0 grow-0 pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} / ${articles.length}`}
                  >
                    <Link
                      to={`/blog/${article.slug}`}
                      className="block rounded-2xl overflow-hidden bg-card card-hover h-full"
                    >
                      {/* Image */}
                      <div className="relative aspect-video overflow-hidden bg-muted">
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
                        {date && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground rounded-md">
                            {date}
                          </span>
                        )}
                      </div>

                      {/* Text content */}
                      <div className="p-5">
                        <h3 className="font-display text-lg font-semibold leading-snug line-clamp-2 mb-2 group-hover/card:text-primary transition-colors">
                          {title}
                        </h3>
                        {excerpt && (
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {excerpt}
                          </p>
                        )}
                        <span className="inline-block mt-3 text-sm font-medium text-primary">
                          {language === 'de' ? 'Weiterlesen →' : 'Read more →'}
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation arrows */}
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/90 backdrop-blur-sm shadow-medium z-10 transition-opacity',
              !canScrollPrev && 'opacity-0 pointer-events-none',
            )}
            onClick={scrollPrev}
            aria-label={language === 'de' ? 'Vorheriger Artikel' : 'Previous article'}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/90 backdrop-blur-sm shadow-medium z-10 transition-opacity',
              !canScrollNext && 'opacity-0 pointer-events-none',
            )}
            onClick={scrollNext}
            aria-label={language === 'de' ? 'Nächster Artikel' : 'Next article'}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>

          {/* Slide counter */}
          {snapCount > 1 && (
            <div className="flex justify-center mt-4 text-xs text-muted-foreground" aria-live="polite">
              {selectedSnap + 1} / {snapCount}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
