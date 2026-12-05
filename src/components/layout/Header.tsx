import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const de = language === 'de';
  const onHome = location.pathname === '/';
  const q = onHome ? params.get('q') || '' : '';

  const onSearch = (value: string) => {
    if (onHome) {
      const next = new URLSearchParams(params);
      if (value) next.set('q', value); else next.delete('q');
      setParams(next, { replace: true });
    } else {
      navigate(value ? `/?q=${encodeURIComponent(value)}` : '/');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide flex items-center justify-between gap-2 h-16 sm:gap-4 md:h-20">
        <Link to="/" onClick={(event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }} className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-normal shrink-0">
          Bayern<span className="text-primary italic">Original</span>
        </Link>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-2">
          <label className="relative flex min-w-0 flex-1 items-center sm:flex-none">
            <span className="sr-only">{de ? 'Macher suchen' : 'Search makers'}</span>
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden />
            <input type="search" value={q} onChange={(e) => onSearch(e.target.value)}
              placeholder={de ? 'Suchen…' : 'Search…'}
              className="w-full min-w-0 sm:w-56 md:w-72 border border-border bg-background pl-9 pr-2 py-2 text-sm focus:outline-none focus:border-primary" />
          </label>
          <Button variant="ghost" size="sm" onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Sprache auf Deutsch ändern' : 'Change language to English'}
            className="shrink-0 px-2 text-sm font-medium text-foreground/70 hover:text-primary min-w-[36px]">
            {language === 'en' ? 'DE' : 'EN'}
          </Button>
        </div>
      </div>
    </header>
  );
}
