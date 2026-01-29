import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mail, TrendingUp, Users, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ForBrands = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'List Your Brand',
      subtitle: 'Join Bavaria\'s premier discovery platform for artisanal products',
      intro: 'BayernOriginal connects Bavarian makers with conscious consumers looking for authentic, locally-made products. We\'re always looking for exceptional brands to feature.',
      benefits: [
        {
          icon: Eye,
          title: 'Increased Visibility',
          description: 'Showcase your products to a targeted audience actively seeking Bavarian-made goods.',
        },
        {
          icon: Users,
          title: 'Reach New Customers',
          description: 'Connect with customers who value quality craftsmanship and local production.',
        },
        {
          icon: TrendingUp,
          title: 'Grow Your Business',
          description: 'Benefit from our marketing efforts and featured placement opportunities.',
        },
      ],
      cta: {
        title: 'Ready to get started?',
        text: 'We\'d love to hear from you. Send us an email and tell us about your brand, your products, and what makes them special.',
        button: 'Contact Us',
      },
    },
    de: {
      title: 'Ihre Marke listen',
      subtitle: 'Treten Sie Bayerns führender Entdeckungsplattform für handwerkliche Produkte bei',
      intro: 'BayernOriginal verbindet bayerische Hersteller mit bewussten Verbrauchern, die nach authentischen, lokal hergestellten Produkten suchen. Wir suchen immer nach außergewöhnlichen Marken.',
      benefits: [
        {
          icon: Eye,
          title: 'Erhöhte Sichtbarkeit',
          description: 'Präsentieren Sie Ihre Produkte einem Publikum, das aktiv nach bayerischen Produkten sucht.',
        },
        {
          icon: Users,
          title: 'Neue Kunden erreichen',
          description: 'Verbinden Sie sich mit Kunden, die Qualitätshandwerk und lokale Produktion schätzen.',
        },
        {
          icon: TrendingUp,
          title: 'Geschäft ausbauen',
          description: 'Profitieren Sie von unseren Marketingbemühungen und Featured-Placement-Möglichkeiten.',
        },
      ],
      cta: {
        title: 'Bereit loszulegen?',
        text: 'Wir würden gerne von Ihnen hören. Senden Sie uns eine E-Mail und erzählen Sie uns von Ihrer Marke, Ihren Produkten und was sie besonders macht.',
        button: 'Kontaktieren Sie uns',
      },
    },
  };

  const c = content[language];

  return (
    <Layout>
      <SEO 
        title={language === 'de' ? 'Marke listen' : 'List Your Brand'}
        description={language === 'de' 
          ? 'Treten Sie Bayerns führender Entdeckungsplattform für handwerkliche Produkte bei. Erhöhen Sie Ihre Sichtbarkeit.'
          : "Join Bavaria's premier discovery platform for artisanal products. Increase your visibility."
        }
        url="/for-brands"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="bg-background">
        <div className="container-wide py-16 md:py-24">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              {c.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6">
              {c.subtitle}
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {c.intro}
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {c.benefits.map((benefit, index) => (
              <div 
                key={benefit.title}
                className="bg-card rounded-2xl p-8 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="max-w-2xl mx-auto text-center section-alt rounded-3xl p-10 md:p-14">
            <Mail className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
              {c.cta.title}
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {c.cta.text}
            </p>
            <Button asChild size="lg" className="text-base px-8 py-6">
              <a href="mailto:contact@bayernoriginal.de">
                {c.cta.button}
              </a>
            </Button>
            <p className="mt-6 text-sm text-muted-foreground">
              contact@bayernoriginal.de
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ForBrands;
