import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { MAIN_CATEGORY_SLUGS, categoryLabel } from '@/lib/makerCategories';
import { cn } from '@/lib/utils';

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const current = new URLSearchParams(location.search).get('category');
  const links = [
    { href: '/makers', label: language === 'de' ? 'Alle Macher' : 'All makers', active: location.pathname === '/makers' && !current },
    ...MAIN_CATEGORY_SLUGS.map((s) => ({ href: `/makers?category=${s}`, label: categoryLabel(s, language), active: current === s })),
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="font-display text-xl md:text-2xl font-semibold tracking-tight shrink-0">
          Bayern<span className="text-primary italic">Original</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 mx-8">
          {links.map((l) => (
            <Link key={l.href} to={l.href} className={cn('text-sm font-medium transition-colors', l.active ? 'text-primary' : 'text-foreground/80 hover:text-primary')}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Sprache auf Deutsch ändern' : 'Change language to English'}
            className="text-sm font-medium text-foreground/70 hover:text-primary min-w-[40px]">
            {language === 'en' ? 'DE' : 'EN'}
          </Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}
            aria-label={open ? (language === 'de' ? 'Navigation schließen' : 'Close navigation') : (language === 'de' ? 'Navigation öffnen' : 'Open navigation')}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-border container-wide py-4 flex flex-col gap-3">
          {links.map((l) => <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className={cn('text-base', l.active && 'text-primary')}>{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
