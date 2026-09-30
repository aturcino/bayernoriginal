import { Copy, Mail, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export type GuideContentType = 'all' | 'stories' | 'products';

interface FilterOption {
  value: string;
  label: string;
}

interface SeasonalGuideToolbarProps {
  language: 'en' | 'de';
  contentType: GuideContentType;
  category: string;
  region: string;
  categories: FilterOption[];
  regions: FilterOption[];
  hasActiveFilters: boolean;
  onFilterChange: (filter: 'type' | 'category' | 'region', value: string) => void;
  onReset: () => void;
  onCopy: () => void;
  emailHref: string;
  onEmail: () => void;
}

export function SeasonalGuideToolbar({
  language,
  contentType,
  category,
  region,
  categories,
  regions,
  hasActiveFilters,
  onFilterChange,
  onReset,
  onCopy,
  emailHref,
  onEmail,
}: SeasonalGuideToolbarProps) {
  const copy = language === 'de'
    ? {
        title: 'Guide filtern', type: 'Inhalt', category: 'Kategorie', region: 'Region',
        all: 'Alles', stories: 'Geschichten', products: 'Produkte', allCategories: 'Alle Kategorien',
        allRegions: 'Alle Regionen', reset: 'Filter zurücksetzen', share: 'Guide teilen',
        copyLink: 'Link kopieren', email: 'Per E-Mail teilen',
      }
    : {
        title: 'Filter this guide', type: 'Content', category: 'Category', region: 'Region',
        all: 'All', stories: 'Stories', products: 'Products', allCategories: 'All categories',
        allRegions: 'All regions', reset: 'Reset filters', share: 'Share this guide',
        copyLink: 'Copy link', email: 'Share by email',
      };

  return (
    <section className="border-b border-border bg-background" aria-labelledby="guide-tools-title">
      <div className="container-wide py-8 md:py-10">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="guide-tools-title" className="font-sans text-sm font-semibold">{copy.title}</h2>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={onReset} className="gap-1.5">
                  <RotateCcw className="h-4 w-4" /> {copy.reset}
                </Button>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{copy.type}</label>
                <Select value={contentType} onValueChange={(value) => onFilterChange('type', value)}>
                  <SelectTrigger aria-label={copy.type}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{copy.all}</SelectItem>
                    <SelectItem value="stories">{copy.stories}</SelectItem>
                    <SelectItem value="products">{copy.products}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{copy.category}</label>
                <Select value={category || 'all'} onValueChange={(value) => onFilterChange('category', value === 'all' ? '' : value)}>
                  <SelectTrigger aria-label={copy.category}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{copy.allCategories}</SelectItem>
                    {categories.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{copy.region}</label>
                <Select value={region || 'all'} onValueChange={(value) => onFilterChange('region', value === 'all' ? '' : value)}>
                  <SelectTrigger aria-label={copy.region}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{copy.allRegions}</SelectItem>
                    {regions.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <p className="mb-3 text-sm font-semibold">{copy.share}</p>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onCopy}>
                <Copy className="h-4 w-4" /> {copy.copyLink}
              </Button>
              <Button asChild variant="outline">
                <a href={emailHref} onClick={onEmail}>
                  <Mail className="h-4 w-4" /> {copy.email}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}