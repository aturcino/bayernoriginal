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
          ? 'Entdecken Sie authentische, lokal gefertigte Produkte aus dem Herzen Bayerns. Qualität, Tradition und modernes Design.'
          : 'Discover authentic, locally crafted products from the heart of Bavaria. Quality, tradition, and modern design.'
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
