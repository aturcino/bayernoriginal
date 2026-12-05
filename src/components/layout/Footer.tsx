import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { openCookieSettings } from '@/components/consent/CookieBanner';

export function Footer() {
  const { t, language } = useLanguage();
  const de = language === 'de';
  return (
    <footer className="bg-[hsl(30_25%_12%)] text-cream">
      <div className="container-wide py-12 flex flex-col md:flex-row justify-between gap-8">
        <div>
          <Link to="/" className="font-display text-2xl font-semibold text-cream">Bayern<span className="text-honey-light italic">Original</span></Link>
          <p className="text-cream/70 text-sm mt-3 max-w-sm">{de ? 'Macher und Marken aus Bayern.' : 'Makers and brands from Bavaria.'}</p>
          <a href="https://www.instagram.com/bayern.original/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-block mt-4 text-cream/60 hover:text-honey-light"><Instagram className="h-5 w-5" /></a>
        </div>
        <div className="flex flex-col gap-2 text-sm text-cream/65">
          <Link to="/makers" className="hover:text-honey-light">{de ? 'Alle Macher' : 'All makers'}</Link>
          <a href="mailto:contact@bayernoriginal.de" className="hover:text-honey-light">contact@bayernoriginal.de</a>
        </div>
      </div>
      <div className="container-wide py-6 border-t border-cream/15 flex flex-col md:flex-row justify-between gap-4 text-sm text-cream/55">
        <p>© BayernOriginal. {t('footer.rights')}.</p>
        <div className="flex flex-wrap gap-6">
          <Link to="/imprint" className="hover:text-honey-light">{t('footer.imprint')}</Link>
          <Link to="/privacy" className="hover:text-honey-light">{t('footer.privacy')}</Link>
          <Link to="/terms" className="hover:text-honey-light">{t('footer.terms')}</Link>
          <button type="button" onClick={openCookieSettings} className="hover:text-honey-light">{de ? 'Cookie-Einstellungen' : 'Cookie settings'}</button>
        </div>
      </div>
    </footer>
  );
}
