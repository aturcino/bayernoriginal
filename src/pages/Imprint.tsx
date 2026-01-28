import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Imprint = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO 
        title={language === 'de' ? 'Impressum' : 'Imprint'}
        description={language === 'de' ? 'Impressum und rechtliche Informationen' : 'Legal information and imprint'}
        url="/imprint"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <div className="container-wide py-12 md:py-16">
        <div className="max-w-2xl">
          {/* Draft Notice */}
          <div className="mb-8 p-4 rounded-lg bg-muted border border-border">
            <p className="text-sm text-muted-foreground text-center">
              {language === 'de' 
                ? '⚠️ Entwurfsversion – Vollständiges Impressum kommt bald' 
                : '⚠️ Draft version – Full imprint coming soon'}
            </p>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-8">
            {language === 'de' ? 'Impressum' : 'Imprint'}
          </h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            {/* Company Information */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Angaben gemäß § 5 TMG' : 'Information according to § 5 TMG'}
              </h2>
              <address className="not-italic text-muted-foreground space-y-1">
                <p className="font-medium text-foreground">FromBayern GmbH</p>
                <p>Musterstraße 123</p>
                <p>80331 München</p>
                <p>{language === 'de' ? 'Deutschland' : 'Germany'}</p>
              </address>
            </section>

            {/* Contact */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Kontakt' : 'Contact'}
              </h2>
              <div className="text-muted-foreground space-y-1">
                <p>{language === 'de' ? 'Telefon' : 'Phone'}: +49 (0) 89 123456789</p>
                <p>E-Mail: info@frombayern.com</p>
              </div>
            </section>

            {/* Represented by */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Vertreten durch' : 'Represented by'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' ? 'Geschäftsführer' : 'Managing Director'}: Max Mustermann
              </p>
            </section>

            {/* Registration */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Registereintrag' : 'Register Entry'}
              </h2>
              <div className="text-muted-foreground space-y-1">
                <p>{language === 'de' ? 'Eintragung im Handelsregister' : 'Entry in the Commercial Register'}</p>
                <p>{language === 'de' ? 'Registergericht' : 'Register Court'}: Amtsgericht München</p>
                <p>{language === 'de' ? 'Registernummer' : 'Register Number'}: HRB 123456</p>
              </div>
            </section>

            {/* VAT ID */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Umsatzsteuer-ID' : 'VAT ID'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' 
                  ? 'Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz' 
                  : 'VAT identification number according to § 27 a of the German VAT Act'}:
              </p>
              <p className="text-muted-foreground mt-1">DE123456789</p>
            </section>

            {/* Responsible for Content */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV' : 'Responsible for Content'}
              </h2>
              <div className="text-muted-foreground space-y-1">
                <p>Max Mustermann</p>
                <p>Musterstraße 123</p>
                <p>80331 München</p>
              </div>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Streitschlichtung' : 'Dispute Resolution'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' 
                  ? 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:' 
                  : 'The European Commission provides a platform for online dispute resolution (OS):'}
              </p>
              <p className="mt-2">
                <a 
                  href="https://ec.europa.eu/consumers/odr/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  https://ec.europa.eu/consumers/odr/
                </a>
              </p>
              <p className="text-muted-foreground mt-4">
                {language === 'de' 
                  ? 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.' 
                  : 'We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.'}
              </p>
            </section>

            {/* Liability Disclaimer */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Haftung für Inhalte' : 'Liability for Content'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' 
                  ? 'Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.' 
                  : 'As a service provider, we are responsible for our own content on these pages in accordance with general laws pursuant to § 7 para. 1 TMG. However, according to §§ 8 to 10 TMG, we are not obliged as a service provider to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.'}
              </p>
            </section>

            {/* Liability for Links */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Haftung für Links' : 'Liability for Links'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' 
                  ? 'Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.' 
                  : 'Our offer contains links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the contents of the linked pages.'}
              </p>
            </section>

            {/* Copyright */}
            <section>
              <h2 className="font-display text-xl font-semibold mb-4">
                {language === 'de' ? 'Urheberrecht' : 'Copyright'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'de' 
                  ? 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.' 
                  : 'The content and works created by the site operators on these pages are subject to German copyright law. The reproduction, editing, distribution and any kind of exploitation outside the limits of copyright require the written consent of the respective author or creator.'}
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Imprint;
