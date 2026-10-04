import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const hideSearch = location.pathname === '/products' || location.pathname === '/makers';

  const navLinks = [
    { href: '/makers', label: t('nav.makers') },
    { href: '/products', label: t('nav.productsLink') },
    { href: '/destinations', label: t('nav.places') },
    { href: '/blog', label: t('nav.journal') },
  ];

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  useEffect(() => {
    setIsSearchOpen(false);
  }, [location.pathname, location.search]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query.length < 2) {
      searchInputRef.current?.focus();
      return;
    }
    navigate(`/search?q=${encodeURIComponent(query)}`, { state: { trackSearchSubmit: true } });
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    setIsSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="font-display text-xl md:text-2xl font-semibold tracking-tight">
              Bayern<span className="text-primary italic">Original</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7 ml-10 mr-auto">
            {navLinks.map((link) => {
              const active = location.pathname === link.href || location.pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'text-sm font-medium tracking-wide transition-colors',
                    active ? 'text-primary' : 'text-foreground/80 hover:text-primary',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {!hideSearch && (
              <Button
                ref={searchButtonRef}
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-expanded={isSearchOpen}
                aria-controls="site-search-panel"
                className="text-foreground/70 hover:text-primary"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">{t('nav.search')}</span>
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'Sprache auf Deutsch ändern' : 'Change language to English'}
              className="text-sm font-medium text-foreground/70 hover:text-primary min-w-[40px]"
            >
              {language === 'en' ? 'DE' : 'EN'}
            </Button>

            {/* For Brands CTA */}
            <Link
              to="/for-business"
              className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium border border-primary text-primary rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {t('nav.forBrands')}
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={isMenuOpen ? (language === 'de' ? 'Navigation schließen' : 'Close navigation') : (language === 'de' ? 'Navigation öffnen' : 'Open navigation')}
              className="md:hidden text-foreground/70"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          id="site-search-panel"
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            isSearchOpen ? 'max-h-16 pb-4' : 'max-h-0'
          )}
        >
          <form className="relative" role="search" onSubmit={submitSearch}>
            <label htmlFor="site-search" className="sr-only">{t('nav.search')}</label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              ref={searchInputRef}
              id="site-search"
              name="q"
              type="search"
              minLength={2}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={t('nav.search') + '...'}
              className="w-full pl-10 pr-24 py-2 bg-muted rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <Button type="submit" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
              {language === 'de' ? 'Suchen' : 'Search'}
            </Button>
          </form>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navigation"
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-border',
            isMenuOpen ? 'max-h-[500px]' : 'max-h-0 border-t-0'
          )}
        >
          <nav className="flex flex-col py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-2 py-3 text-base font-medium text-foreground/80 hover:text-primary hover:bg-muted rounded-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/for-business"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 px-3 py-3 text-base font-medium border border-primary text-primary rounded-sm text-center"
            >
              {t('nav.forBrands')}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
