import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/components/home/HeroSection';
import { ValueProps } from '@/components/home/ValueProps';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { DestinationsShowcase } from '@/components/home/DestinationsShowcase';
import { JournalCarousel } from '@/components/home/JournalCarousel';
import { FeaturedBrands } from '@/components/home/FeaturedBrands';
import { useLanguage } from '@/contexts/LanguageContext';

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://bayernoriginal.de/#website",
      "url": "https://bayernoriginal.de",
      "name": "BayernOriginal",
      "description": "Explore Bavaria's top travel destinations, authentic local products, and curated brands.",
      "inLanguage": ["en", "de"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://bayernoriginal.de/products?search={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://bayernoriginal.de/#organization",
      "name": "BayernOriginal",
      "url": "https://bayernoriginal.de",
      "logo": "https://bayernoriginal.de/favicon.ico",
      "sameAs": []
    },
    {
      "@type": "TouristDestination",
      "@id": "https://bayernoriginal.de/#destination",
      "name": "Bavaria, Germany",
      "alternateName": "Bayern, Deutschland",
      "description": "From Alpine peaks and crystal-clear lakes to medieval cities, Franconian vineyards, and the ancient Bavarian Forest — discover one of Europe's most diverse travel regions.",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 48.7904,
        "longitude": 11.4979
      },
      "containedInPlace": {
        "@type": "Country",
        "name": "Germany"
      },
      "touristType": [
        "Cultural tourism",
        "Nature tourism",
        "Food & drink tourism",
        "Adventure tourism"
      ],
      "includesAttraction": [
        {
          "@type": "TouristAttraction",
          "name": "Bavarian Alps",
          "description": "Charming Alpine towns surrounded by dramatic peaks and lush green meadows."
        },
        {
          "@type": "TouristAttraction",
          "name": "Historic Bavarian Cities",
          "description": "Medieval architecture, cobblestone streets, and centuries of Bavarian heritage."
        },
        {
          "@type": "TouristAttraction",
          "name": "Bavarian Lakes",
          "description": "Crystal-clear Alpine lakes framed by mountains, perfect for relaxation and water sports."
        },
        {
          "@type": "TouristAttraction",
          "name": "Franconian Wine Region",
          "description": "Rolling vineyards, riverside charm, and world-class Franconian wines."
        },
        {
          "@type": "TouristAttraction",
          "name": "Bavarian Forest National Park",
          "description": "Ancient woodland, misty trails, and untouched nature in Germany's oldest national park."
        }
      ]
    },
    {
      "@type": "CollectionPage",
      "@id": "https://bayernoriginal.de/#webpage",
      "url": "https://bayernoriginal.de",
      "name": "BayernOriginal — Discover Bavaria's Destinations, Products & Brands",
      "isPartOf": { "@id": "https://bayernoriginal.de/#website" },
      "about": { "@id": "https://bayernoriginal.de/#destination" },
      "provider": { "@id": "https://bayernoriginal.de/#organization" },
      "description": "Explore Bavaria's top travel destinations, authentic local products, and curated brands. Discover Alpine towns, lakes, historic cities, and Franconian wine regions.",
      "inLanguage": ["en", "de"]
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
          ? 'Entdecken Sie Bayerns schönste Reiseziele, authentische Produkte und lokale Marken. Alpenstädte, Seen, historische Städte und fränkische Weinorte erleben.'
          : 'Explore Bavaria\'s top travel destinations, authentic local products, and curated brands. Discover Alpine towns, lakes, historic cities, and Franconian wine regions.'
        }
        url="/"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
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
