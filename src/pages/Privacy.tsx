import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Privacy = () => {
  const { language } = useLanguage();
  const isDE = language === 'de';

  return (
    <Layout>
      <SEO
        title={isDE ? 'Datenschutzerklärung' : 'Privacy Policy'}
        description={isDE ? 'Datenschutzerklärung von BayernOriginal.' : 'Privacy Policy for BayernOriginal.'}
        url="/privacy"
        locale={isDE ? 'de_DE' : 'en_US'}
      />
      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-muted border border-border rounded-lg p-4 mb-8 text-xs text-muted-foreground">
            ⚠️ {isDE ? 'ENTWURF – Diese Datenschutzerklärung ist Platzhalterinhalt und wurde noch nicht rechtlich geprüft.' : 'DRAFT – This privacy policy is placeholder content and has not been legally reviewed.'}
          </div>

          <h1 className="font-display text-2xl md:text-3xl font-semibold mb-8">
            {isDE ? 'Datenschutzerklärung' : 'Privacy Policy'}
          </h1>

          <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 1 Verantwortlicher' : '1. Data Controller'}
              </h2>
              <p>
                {isDE
                  ? 'Verantwortlicher für die Datenverarbeitung auf dieser Website ist BayernOriginal. Kontaktdaten entnehmen Sie bitte unserem Impressum.'
                  : 'The data controller for this website is BayernOriginal. Please refer to our Imprint for contact details.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 2 Erhebung und Speicherung personenbezogener Daten' : '2. Collection and Storage of Personal Data'}
              </h2>
              <p>
                {isDE
                  ? 'Beim Besuch unserer Website werden automatisch Informationen an den Server übermittelt. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert und umfassen u.a. die IP-Adresse, Datum und Uhrzeit des Zugriffs sowie die aufgerufene Seite.'
                  : 'When you visit our website, information is automatically transmitted to the server. This information is temporarily stored in a log file and includes your IP address, date and time of access, and the page visited.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 3 Zweck der Datenverarbeitung' : '3. Purpose of Data Processing'}
              </h2>
              <p>
                {isDE
                  ? 'Wir verarbeiten personenbezogene Daten zur Gewährleistung eines reibungslosen Verbindungsaufbaus, zur komfortablen Nutzung der Website, zur Auswertung der Systemsicherheit und -stabilität sowie zu administrativen Zwecken.'
                  : 'We process personal data to ensure a smooth connection, comfortable use of the website, evaluation of system security and stability, and for administrative purposes.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 4 Cookies' : '4. Cookies'}
              </h2>
              <p>
                {isDE
                  ? 'Unsere Website verwendet Cookies. Dabei handelt es sich um kleine Textdateien, die Ihr Browser automatisch erstellt und auf Ihrem Endgerät speichert. Cookies richten auf Ihrem Endgerät keinen Schaden an und enthalten keine Viren.'
                  : 'Our website uses cookies. These are small text files that your browser automatically creates and stores on your device. Cookies do not cause any damage to your device and do not contain viruses.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 5 Analyse-Tools' : '5. Analytics Tools'}
              </h2>
              <p>
                {isDE
                  ? 'Wir verwenden möglicherweise Analyse-Tools zur statistischen Auswertung der Besucherzugriffe. Details zu den eingesetzten Tools und deren Datenschutzbestimmungen werden hier ergänzt, sobald verfügbar.'
                  : 'We may use analytics tools for statistical evaluation of visitor access. Details about the tools used and their privacy policies will be added here once available.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 6 Ihre Rechte' : '6. Your Rights'}
              </h2>
              <p>
                {isDE
                  ? 'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Bitte wenden Sie sich hierfür an die im Impressum genannten Kontaktdaten.'
                  : 'You have the right to access, rectification, deletion, restriction of processing, data portability, and objection. Please contact us using the details provided in our Imprint.'}
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">
                {isDE ? '§ 7 Änderung der Datenschutzerklärung' : '7. Changes to This Privacy Policy'}
              </h2>
              <p>
                {isDE
                  ? 'Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen umzusetzen.'
                  : 'We reserve the right to update this Privacy Policy to comply with current legal requirements or to reflect changes to our services.'}
              </p>
            </section>

            <p className="text-xs text-muted-foreground/60 pt-4 border-t border-border">
              {isDE ? 'Stand: Februar 2026' : 'Last updated: February 2026'}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;
