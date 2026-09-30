import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';

export interface NextStepItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  contentType: string;
  contentId: string;
}

interface NextStepsProps {
  items: NextStepItem[];
  title?: string;
  className?: string;
  sourceType: 'maker' | 'destination';
  sourceId: string;
}

export function NextSteps({ items, title, className = 'bg-secondary', sourceType, sourceId }: NextStepsProps) {
  const { language } = useLanguage();
  if (items.length === 0) return null;

  return (
    <section className={`${className} py-12 md:py-16`} aria-labelledby="next-steps-title">
      <div className="container-wide">
        <h2 id="next-steps-title" className="mb-7 font-display text-2xl font-semibold md:text-3xl">
          {title || (language === 'de' ? 'Weiter entdecken' : 'Keep exploring')}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={`${item.href}-${item.title}`}
                to={item.href}
                onClick={() => trackEvent({ name: 'next_step_select', params: { source_type: sourceType, source_id: sourceId, content_type: item.contentType, content_id: item.contentId, destination_path: item.href } })}
                data-analytics-event="next_step_select"
                data-analytics-content-type={item.contentType}
                className="group flex min-h-40 flex-col border border-border bg-card p-5 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:p-6"
              >
                <Icon className="mb-5 h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold group-hover:text-primary">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{item.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {language === 'de' ? 'Öffnen' : 'Explore'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}