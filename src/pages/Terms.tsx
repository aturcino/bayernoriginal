import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Terms = () => {
  const { language } = useLanguage();
  const isDE = language === 'de';

  return (
    <Layout>
      <SEO
        title={isDE ? 'Allgemeine Geschäftsbedingungen' : 'Terms of Service'}
        description={isDE ? 'Allgemeine Geschäftsbedingungen von BayernOriginal.' : 'Terms of Service for BayernOriginal.'}
        url="/terms"
        locale={isDE ? 'de_DE' : 'en_US'}
      />
      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mx-auto">

          <h1 className="font-display text-2xl md:text-3xl font-semibold mb-8">
            {isDE ? 'Allgemeine Geschäftsbedingungen' : 'Terms of Service'}
          </h1>

          <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
            {/* Section 1 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 1 Geltungsbereich' : '1. Scope'}
              </h2>
              <p>
                {isDE
                  ? 'Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der Website BayernOriginal (nachfolgend „Plattform"). Mit der Nutzung der Plattform erklären Sie sich mit diesen Bedingungen einverstanden.'
                  : 'These Terms of Service govern your use of the BayernOriginal website (hereinafter "Platform"). By using the Platform, you agree to these terms.'}
              </p>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 2 Leistungsbeschreibung' : '2. Description of Services'}
              </h2>
              <p>
                {isDE
                  ? 'BayernOriginal ist eine Kurationsplattform, die authentische bayerische Produkte und Marken vorstellt. Wir vermitteln zwischen Nutzern und Herstellern – der Kaufvertrag kommt direkt zwischen dem Nutzer und dem jeweiligen Hersteller zustande.'
                  : 'BayernOriginal is a curation platform showcasing authentic Bavarian products and brands. We facilitate connections between users and makers — any purchase agreement is formed directly between the user and the respective maker.'}
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 3 Nutzung der Plattform' : '3. Use of the Platform'}
              </h2>
              <p>
                {isDE
                  ? 'Die Nutzung der Plattform ist kostenlos. Sie verpflichten sich, die Plattform nicht missbräuchlich zu nutzen und keine Inhalte hochzuladen, die gegen geltendes Recht verstoßen.'
                  : 'Use of the Platform is free of charge. You agree not to misuse the Platform or upload any content that violates applicable law.'}
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 4 Geistiges Eigentum' : '4. Intellectual Property'}
              </h2>
              <p>
                {isDE
                  ? 'Alle Inhalte der Plattform, einschließlich Texte, Bilder, Grafiken und Logos, sind urheberrechtlich geschützt. Eine Vervielfältigung oder Verwendung ohne ausdrückliche Genehmigung ist nicht gestattet.'
                  : 'All content on the Platform, including text, images, graphics, and logos, is protected by copyright. Reproduction or use without express permission is not permitted.'}
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 5 Haftungsbeschränkung' : '5. Limitation of Liability'}
              </h2>
              <p>
                {isDE
                  ? 'BayernOriginal haftet nicht für die Richtigkeit, Vollständigkeit oder Aktualität der auf der Plattform bereitgestellten Inhalte. Die Haftung für leichte Fahrlässigkeit wird ausgeschlossen, soweit gesetzlich zulässig.'
                  : 'BayernOriginal is not liable for the accuracy, completeness, or timeliness of content provided on the Platform. Liability for slight negligence is excluded to the extent permitted by law.'}
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 6 Externe Links' : '6. External Links'}
              </h2>
              <p>
                {isDE
                  ? 'Die Plattform enthält Links zu externen Websites Dritter. Für deren Inhalte übernehmen wir keine Verantwortung. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.'
                  : 'The Platform contains links to third-party websites. We assume no responsibility for their content. The respective provider is always responsible for the content of linked pages.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 7 Partnerbeiträge und Affiliate-Links' : '7. Partner Features and Affiliate Links'}
              </h2>
              <p>
                {isDE
                  ? 'Bezahlte redaktionelle Beiträge werden sichtbar als „Partnerbeitrag“ gekennzeichnet. Eine Bezahlung betrifft die vereinbarte Platzierung und Produktion, nicht eine positive Bewertung. Links, für die BayernOriginal eine Provision erhalten kann, werden als Affiliate-Links offengelegt; für Nutzer entstehen dadurch keine zusätzlichen Kosten.'
                  : 'Paid editorial stories are visibly labelled “Partner feature.” Payment covers the agreed placement and production, not a favorable opinion. Links that may earn BayernOriginal a commission are disclosed as affiliate links, at no additional cost to the visitor.'}
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 8 Datenschutz' : '8. Data Protection'}
              </h2>
              <p>
                {isDE
                  ? 'Die Erhebung und Verarbeitung personenbezogener Daten erfolgt gemäß unserer Datenschutzerklärung und den geltenden Datenschutzgesetzen.'
                  : 'The collection and processing of personal data is carried out in accordance with our Privacy Policy and applicable data protection laws.'}
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 9 Schlussbestimmungen' : '9. Final Provisions'}
              </h2>
              <p>
                {isDE
                  ? 'Es gilt das Recht der Bundesrepublik Deutschland. Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.'
                  : 'The laws of the Federal Republic of Germany shall apply. Should any provision of these terms be invalid, the validity of the remaining provisions shall remain unaffected.'}
              </p>
            </section>

            <p className="text-xs text-muted-foreground/60 pt-4 border-t border-border">
              {isDE ? 'Stand: September 2026' : 'Last updated: September 2026'}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Terms;
