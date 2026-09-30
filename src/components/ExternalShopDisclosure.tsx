import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function ExternalShopDisclosure() {
  const { language } = useLanguage();

  return (
    <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        {language === 'de'
          ? 'Externer Shop-Link. Kauf und Abwicklung erfolgen direkt beim Macher.'
          : 'External shop link. Purchase and fulfilment are handled directly by the maker.'}
      </span>
    </p>
  );
}