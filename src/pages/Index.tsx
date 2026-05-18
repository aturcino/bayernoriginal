import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/components/home/HeroSection';
import { MakerOfTheWeek } from '@/components/home/MakerOfTheWeek';
import { BrowseByRegion } from '@/components/home/BrowseByRegion';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { DestinationsShowcase } from '@/components/home/DestinationsShowcase';
import { JournalCarousel } from '@/components/home/JournalCarousel';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { FeaturedBrands } from '@/components/home/FeaturedBrands';
import { ValueProps } from '@/components/home/ValueProps';
import { useLanguage } from '@/contexts/LanguageContext';

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://bayernoriginal.de/#website",
      "url": "https://bayernoriginal.de",
      "name": "BayernOriginal",
      "description": "An independent editorial platform celebrating authentic Bavarian makers, craft, and culture.",
      "inLanguage": ["en", "de"]
    },
    {
      "@type": "Organization",
      "@id": "https://bayernoriginal.de/#organization",
      "name": "BayernOriginal",
      "url": "https://bayernoriginal.de",
      "logo": "https://bayernoriginal.de/favicon.ico"
    }
  ]
};

const Index = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Startseite' : 'Home'}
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
      <MakerOfTheWeek />
      <BrowseByRegion />
      <FeaturedProducts />
      <DestinationsShowcase />
      <JournalCarousel />
      <NewsletterSection />
      <FeaturedBrands />
      <ValueProps />
    </Layout>
  );
};

export default Index;
