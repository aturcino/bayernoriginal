import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories } from '@/hooks/useCategories';
import { cn } from '@/lib/utils';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  
  const { data: categories } = useCategories();

  // Hide header search on pages that have their own search
  const hideSearch = location.pathname === '/products' || location.pathname === '/brands';

  const navLinks = [
    { href: '/products', label: t('nav.products'), hasSubmenu: true },
    { href: '/brands', label: t('nav.brands'), hasSubmenu: false },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-xl md:text-2xl font-semibold tracking-tight">
              Bayern<span className="text-primary">Original</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors link-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search - hidden on Products/Brands pages */}
            {!hideSearch && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">{t('nav.search')}</span>
              </Button>
            )}

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-sm font-medium text-muted-foreground hover:text-foreground min-w-[40px]"
            >
              {language === 'en' ? 'DE' : 'EN'}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-muted-foreground hover:text-foreground"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            isSearchOpen ? 'max-h-16 pb-4' : 'max-h-0'
          )}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t('nav.search') + '...'}
              className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-border',
            isMenuOpen ? 'max-h-[500px]' : 'max-h-0 border-t-0'
          )}
        >
          <nav className="flex flex-col py-4 gap-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                {link.hasSubmenu ? (
                  <>
                    <div className="flex items-center">
                      <Link
                        to={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1 px-2 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                      >
                        {link.label}
                      </Link>
                      <button
                        onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                        className="p-3 text-muted-foreground hover:text-foreground"
                      >
                        <ChevronDown className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isCategoriesOpen && "rotate-180"
                        )} />
                      </button>
                    </div>
                    <div
                      className={cn(
                        'overflow-hidden transition-all duration-200 ease-in-out',
                        isCategoriesOpen ? 'max-h-96' : 'max-h-0'
                      )}
                    >
                      <div className="pl-4 pb-2 space-y-1">
                        {categories?.map((category) => {
                          const categoryName = language === 'de' ? category.name_de : category.name_en;
                          return (
                            <Link
                              key={category.id}
                              to={`/products?category=${category.slug}`}
                              onClick={() => {
                                setIsMenuOpen(false);
                                setIsCategoriesOpen(false);
                              }}
                              className="block px-2 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                            >
                              {categoryName}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-2 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
