import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { HeroSection } from '@/components/home/HeroSection';
import { ValueProps } from '@/components/home/ValueProps';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { DestinationsShowcase } from '@/components/home/DestinationsShowcase';
import { JournalCarousel } from '@/components/home/JournalCarousel';
import { FeaturedBrands } from '@/components/home/FeaturedBrands';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { language } = useLanguage();
  
  return (
    <Layout>
      <SEO 
        title={language === 'de' ? 'Startseite' : 'Home'}
        description={language === 'de' 
          ? 'Entdecken Sie Bayerns schönste Reiseziele, authentische Produkte und lokale Marken. Alpenstädte, Seen, historische Städte und fränkische Weinorte erleben.'
          : 'Explore Bavaria\'s top travel destinations, authentic local products, and curated brands. Discover Alpine towns, lakes, historic cities, and Franconian wine regions.'
        }
        url="/"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <HeroSection />
      <FeaturedProducts />
      <DestinationsShowcase />
      <JournalCarousel />
      <FeaturedBrands />
      <ValueProps />
    </Layout>
  );
};

export default Index;
