import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Instagram, Linkedin } from 'lucide-react';
import { openCookieSettings } from '@/components/consent/CookieBanner';

export function Footer() {
  const { t, language } = useLanguage();

  const de = language === 'de';
  const discoverLinks = [
    { href: '/makers', label: t('nav.makers') },
    { href: '/products', label: t('nav.productsLink') },
    { href: '/gifts', label: de ? 'Geschenke' : 'Gifts' },
    { href: '/destinations', label: t('nav.places') },
    { href: '/blog', label: t('nav.journal') },
    { href: '/guides/munich-christmas-gifts', label: de ? 'Weihnachtsgeschenke München' : 'Munich Christmas gifts' },
    { href: '/guides/advent-gifting', label: de ? 'Adventsgeschenke' : 'Advent gifts' },
    { href: '/guides/autumn-hiking', label: de ? 'Herbstwandern' : 'Autumn hiking' },
  ];

  const brandLinks = [
    { href: '/apply', label: de ? 'Macher werden' : 'Become a Maker' },
    { href: '/for-business', label: de ? 'Partner werden' : 'Partner with BayernOriginal' },
    { href: '/for-business/contact?interest=campaign', label: de ? 'Kampagnen' : 'Campaigns' },
    { href: '/firmenpraesente', label: de ? 'Firmengeschenke / B2B' : 'Corporate / B2B' },
  ];

  const companyLinks = [
    { href: '/about', label: de ? 'Über BayernOriginal' : 'About BayernOriginal' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: de ? 'Kontakt' : 'Contact' },
    { href: '/imprint', label: t('footer.imprint') },
  ];

  return (
    <footer className="bg-[hsl(30_25%_12%)] text-cream border-t border-border">
      <div className="container-wide py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <span className="font-display text-2xl font-semibold tracking-tight text-cream">
                Bayern<span className="text-honey-light italic">Original</span>
              </span>
            </Link>
            <p className="text-cream/70 text-sm mb-6 max-w-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/bayern.original/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-honey-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-honey-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-cream uppercase tracking-wider">
              {t('footer.discover')}
            </h4>
            <ul className="space-y-3">
              {discoverLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-cream/65 hover:text-honey-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-cream uppercase tracking-wider">
              {de ? 'Für Unternehmen' : 'For Business'}
            </h4>
            <ul className="space-y-3">
              {brandLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('mailto') ? (
                    <a href={link.href} className="text-sm text-cream/65 hover:text-honey-light transition-colors break-all">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-sm text-cream/65 hover:text-honey-light transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-cream uppercase tracking-wider">
              {de ? 'Über uns' : 'About'}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-cream/65 hover:text-honey-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/15 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/55">
          <p>© BayernOriginal. {t('footer.rights')}.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-honey-light transition-colors">{t('footer.privacy')}</Link>
            <Link to="/terms" className="hover:text-honey-light transition-colors">{t('footer.terms')}</Link>
            <Link to="/imprint" className="hover:text-honey-light transition-colors">{t('footer.imprint')}</Link>
            <button type="button" onClick={openCookieSettings} className="hover:text-honey-light transition-colors">
              {t('consent.manage')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
