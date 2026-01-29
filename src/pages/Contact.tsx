import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'Contact',
      cta: {
        title: 'Ready to get started?',
        text: "We'd love to hear from you. Send us an email and tell us about your brand, your products, and what makes them special.",
        button: 'Contact Us',
      },
    },
    de: {
      title: 'Kontakt',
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
        title={language === 'de' ? 'Kontakt' : 'Contact'}
        description={language === 'de' 
          ? 'Kontaktieren Sie BayernOriginal. Wir freuen uns, von Ihnen zu hören.'
          : 'Get in touch with BayernOriginal. We would love to hear from you.'
        }
        url="/contact"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="bg-background">
        <div className="container-wide py-16 md:py-24">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              {c.title}
            </h1>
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

export default Contact;
