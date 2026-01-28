import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Clock } from 'lucide-react';

interface ComingSoonProps {
  titleKey: string;
}

const ComingSoon = ({ titleKey }: ComingSoonProps) => {
  const { language } = useLanguage();
  
  const titles: Record<string, { en: string; de: string }> = {
    journal: { en: 'Journal', de: 'Journal' },
    privacy: { en: 'Privacy Policy', de: 'Datenschutz' },
    terms: { en: 'Terms of Service', de: 'AGB' },
    imprint: { en: 'Imprint', de: 'Impressum' },
  };

  const title = titles[titleKey]?.[language] || titleKey;

  return (
    <Layout>
      <SEO 
        title={title}
        description={language === 'de' ? 'Diese Seite wird bald verfügbar sein.' : 'This page will be available soon.'}
        url={`/${titleKey}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="container-wide py-16 md:py-24">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Clock className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            {title}
          </h1>
          <p className="text-muted-foreground text-lg">
            {language === 'de' ? 'Bald verfügbar' : 'Coming Soon'}
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ComingSoon;
