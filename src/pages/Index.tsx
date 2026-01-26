import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { ValueProps } from '@/components/home/ValueProps';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { FeaturedBrands } from '@/components/home/FeaturedBrands';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ValueProps />
      <CategoriesSection />
      <FeaturedProducts />
      <FeaturedBrands />
    </Layout>
  );
};

export default Index;
