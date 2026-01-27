import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  const discoverLinks = [
    { href: '/products', label: t('nav.products') },
    { href: '/brands', label: t('nav.brands') },
    { href: '/products?category=food', label: t('categories.food') },
    { href: '/products?category=home', label: t('categories.home') },
  ];

  const brandLinks = [
    { href: '/for-brands', label: 'List Your Brand' },
    { href: '/for-brands#pricing', label: 'Pricing' },
    { href: '/for-brands#success', label: 'Success Stories' },
  ];

  const companyLinks = [
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Journal' },
  ];

  return (
    <footer className="bg-foreground text-background border-t border-border">
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-display text-xl font-semibold tracking-tight text-background">
                From<span className="text-primary-foreground opacity-80">Bayern</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm mb-6 max-w-sm">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/60 hover:text-background transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/60 hover:text-background transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-background">{t('footer.discover')}</h4>
            <ul className="space-y-3">
              {discoverLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-background">{t('footer.forBrands')}</h4>
            <ul className="space-y-3">
              {brandLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4 text-background">{t('footer.company')}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h4 className="font-display font-semibold mb-1 text-background">{t('footer.newsletter')}</h4>
              <p className="text-sm text-background/60">{t('footer.newsletterText')}</p>
            </div>
            <div className="flex gap-2 max-w-md w-full md:w-auto">
              <Input
                type="email"
                placeholder={t('footer.email')}
                className="flex-1 bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button variant="secondary">{t('footer.subscribe')}</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© 2024 FromBayern. {t('footer.rights')}.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-background transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="hover:text-background transition-colors">
              {t('footer.terms')}
            </Link>
            <Link to="/imprint" className="hover:text-background transition-colors">
              {t('footer.imprint')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
