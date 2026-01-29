import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Heart, Users } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'About BayernOriginal',
      subtitle: 'Connecting you with the finest Bavarian makers',
      mission: {
        title: 'Our Mission',
        text: 'BayernOriginal is a curated discovery platform dedicated to showcasing the best products made in Bavaria. We believe in the power of local craftsmanship, sustainable production, and authentic quality.',
      },
      story: {
        title: 'Our Story',
        text: 'Born from a love for Bavarian culture and a desire to support local artisans, BayernOriginal bridges the gap between talented makers and conscious consumers. We carefully select each brand, ensuring they meet our standards for quality, authenticity, and sustainability.',
      },
      values: [
        {
          icon: MapPin,
          title: 'Local First',
          description: 'Every product on our platform is made in Bavaria by local craftspeople and producers.',
        },
        {
          icon: Heart,
          title: 'Quality Over Quantity',
          description: 'We carefully curate our selection to feature only the finest Bavarian goods.',
        },
        {
          icon: Users,
          title: 'Community Focused',
          description: 'We support small and medium sized businesses and independent makers, helping them reach a wider audience.',
        },
      ],
    },
    de: {
      title: 'Über BayernOriginal',
      subtitle: 'Wir verbinden Sie mit den besten bayerischen Herstellern',
      mission: {
        title: 'Unsere Mission',
        text: 'BayernOriginal ist eine kuratierte Entdeckungsplattform, die sich der Präsentation der besten in Bayern hergestellten Produkte widmet. Wir glauben an die Kraft des lokalen Handwerks, der nachhaltigen Produktion und der authentischen Qualität.',
      },
      story: {
        title: 'Unsere Geschichte',
        text: 'Aus der Liebe zur bayerischen Kultur und dem Wunsch, lokale Handwerker zu unterstützen, überbrückt BayernOriginal die Lücke zwischen talentierten Herstellern und bewussten Verbrauchern. Wir wählen jede Marke sorgfältig aus und stellen sicher, dass sie unseren Standards für Qualität, Authentizität und Nachhaltigkeit entspricht.',
      },
      values: [
        {
          icon: MapPin,
          title: 'Lokal zuerst',
          description: 'Jedes Produkt auf unserer Plattform wird in Bayern von lokalen Handwerkern und Produzenten hergestellt.',
        },
        {
          icon: Heart,
          title: 'Qualität vor Quantität',
          description: 'Wir kuratieren unsere Auswahl sorgfältig, um nur die besten bayerischen Waren zu präsentieren.',
        },
        {
          icon: Users,
          title: 'Gemeinschaftsorientiert',
          description: 'Wir unterstützen kleine und mittelständische Unternehmen und unabhängige Hersteller und helfen ihnen, ein breiteres Publikum zu erreichen.',
        },
      ],
    },
  };

  const c = content[language];

  return (
    <Layout>
      <SEO 
        title={language === 'de' ? 'Über uns' : 'About'}
        description={language === 'de' 
          ? 'BayernOriginal verbindet Sie mit den besten bayerischen Herstellern. Lokales Handwerk, Qualität und Nachhaltigkeit.'
          : 'BayernOriginal connects you with the finest Bavarian makers. Local craftsmanship, quality, and sustainability.'
        }
        url="/about"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="bg-background">
        <div className="container-wide py-12 md:py-16">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            {c.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {c.subtitle}
          </p>
        </div>

        {/* Mission & Story */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          <div className="bg-card rounded-2xl p-8">
            <h2 className="font-display text-2xl font-semibold mb-4">{c.mission.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{c.mission.text}</p>
          </div>
          <div className="bg-card rounded-2xl p-8">
            <h2 className="font-display text-2xl font-semibold mb-4">{c.story.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{c.story.text}</p>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {c.values.map((value, index) => (
            <div 
              key={value.title}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
