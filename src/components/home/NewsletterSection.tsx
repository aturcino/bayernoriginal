import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';

export function NewsletterSection() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      trackEvent({ name: 'newsletter_signup', params: { surface: 'homepage' } });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container-wide">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-5 tracking-tight">
            {t('news.title')}
          </h2>
          <p className="text-primary-foreground/85 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
            {t('news.subtitle')}
          </p>

          {submitted ? (
            <p className="font-display text-xl text-honey-light" role="status" aria-live="polite">Danke! ✓</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">{t('footer.email')}</label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('news.placeholder')}
                className="flex-1 px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 rounded-sm focus:outline-none focus:border-honey focus:bg-primary-foreground/15"
              />
              <button
                type="submit"
                data-analytics-event="newsletter_signup"
                className="px-6 py-3 bg-accent hover:bg-honey-dark text-accent-foreground font-medium rounded-sm transition-colors"
              >
                {t('news.button')}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
