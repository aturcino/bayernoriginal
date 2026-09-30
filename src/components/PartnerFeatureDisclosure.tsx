import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

interface PartnerFeatureDisclosureProps {
  compact?: boolean;
}

export function PartnerFeatureDisclosure({ compact = false }: PartnerFeatureDisclosureProps) {
  const { language } = useLanguage();

  if (compact) {
    return (
      <Badge variant="outline" className="rounded-sm border-primary bg-background/95 text-primary">
        {language === 'de' ? 'Partnerbeitrag' : 'Partner feature'}
      </Badge>
    );
  }

  return (
    <aside className="border-y border-border py-4 text-sm text-muted-foreground" aria-label={language === 'de' ? 'Werbehinweis' : 'Advertising disclosure'}>
      <strong className="text-foreground">
        {language === 'de' ? 'Partnerbeitrag.' : 'Partner feature.'}
      </strong>{' '}
      {language === 'de'
        ? 'Dieser Beitrag entstand im Rahmen einer bezahlten Partnerschaft. Die Kennzeichnung beeinflusst nicht unsere Verpflichtung zu klaren, sachlichen Informationen.'
        : 'This story was created as part of a paid partnership. The label does not change our commitment to clear, factual information.'}
    </aside>
  );
}