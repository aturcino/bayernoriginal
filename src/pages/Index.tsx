import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/components/home/HeroSection';
import { StartHereSection } from '@/components/home/StartHereSection';
import { MakerOfTheWeek } from '@/components/home/MakerOfTheWeek';
import { FeaturedMakers } from '@/components/home/FeaturedMakers';
import { DestinationsShowcase } from '@/components/home/DestinationsShowcase';
import { JournalCarousel } from '@/components/home/JournalCarousel';
import { ShopSelection } from '@/components/home/ShopSelection';
import { CorporateGiftsSection } from '@/components/home/CorporateGiftsSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { ValueProps } from '@/components/home/ValueProps';
import { useLanguage } from '@/contexts/LanguageContext';

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.bayernoriginal.de/#website",
      "url": "https://www.bayernoriginal.de",
      "name": "BayernOriginal",
      "description": "An independent editorial platform celebrating authentic Bavarian makers, craft, and culture.",
      "inLanguage": ["en", "de"]
    },
    {
      "@type": "Organization",
      "@id": "https://www.bayernoriginal.de/#organization",
      "name": "BayernOriginal",
      "url": "https://www.bayernoriginal.de",
      "logo": "https://www.bayernoriginal.de/favicon.ico"
    }
  ]
};

const Index = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Bayerische Macher, Produkte & Reiseziele' : 'Bavarian Makers, Products & Places'}
        description={language === 'de'
          ? 'Bayerns beste Macher, für Sie entdeckt. Authentische Handwerker, Produzenten und Künstler aus ganz Bayern — mit ihren Geschichten.'
          : "Bavaria's best makers, found for you. Authentic craftspeople, producers, and artisans across Bavaria — with their stories."
        }
        url="/"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <HeroSection />
      <StartHereSection />
      <MakerOfTheWeek />

      <FeaturedMakers />
      <DestinationsShowcase />
      <JournalCarousel />
      <ShopSelection />
      <CorporateGiftsSection />
      <NewsletterSection />
      <ValueProps />
    </Layout>
  );
};

export default Index;
