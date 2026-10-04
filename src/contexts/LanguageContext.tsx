import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'en' | 'de';

interface Translations {
  [key: string]: {
    en: string;
    de: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', de: 'Startseite' },
  'nav.products': { en: 'Makers', de: 'Macher' },
  'nav.makers': { en: 'Makers', de: 'Macher' },
  'nav.brands': { en: 'Makers', de: 'Macher' },
  'nav.about': { en: 'About', de: 'Über uns' },
  'nav.forBrands': { en: 'For Business', de: 'Für Unternehmen' },
  'nav.productsLink': { en: 'Products', de: 'Produkte' },
  'nav.places': { en: 'Places', de: 'Orte' },
  'nav.search': { en: 'Search', de: 'Suchen' },
  'nav.destinations': { en: 'Regions', de: 'Regionen' },
  'nav.regions': { en: 'Regions', de: 'Regionen' },
  'nav.foodDrink': { en: 'Food & Drink', de: 'Essen & Trinken' },

  // Hero
  'hero.tagline': { en: 'Discover Bavaria', de: 'Bayern entdecken' },
  'hero.title': { en: "Bavaria's best makers, products & places — found for you.", de: 'Bayerns beste Macher, Produkte & Orte — für Sie entdeckt.' },
  'hero.subtitle': {
    en: 'Discover exceptional products, independent makers and authentic places across Bavaria. Curated by BayernOriginal.',
    de: 'Entdecken Sie außergewöhnliche Produkte, unabhängige Macher und authentische Orte in ganz Bayern. Kuratiert von BayernOriginal.',
  },
  'hero.cta': { en: 'Discover Makers', de: 'Macher entdecken' },
  'hero.cta.secondary': { en: 'Read the Journal', de: 'Journal lesen' },
  'hero.cta.destinations': { en: 'Explore Places', de: 'Orte entdecken' },
  'hero.cta.gifts': { en: 'Shop Bavarian Gifts', de: 'Bayerische Geschenke entdecken' },

  // Categories
  'categories.title': { en: 'Browse by Category', de: 'Nach Kategorie stöbern' },
  'categories.food': { en: 'Food & Drink', de: 'Essen & Trinken' },
  'categories.home': { en: 'Home & Living', de: 'Wohnen & Leben' },
  'categories.fashion': { en: 'Fashion', de: 'Mode' },
  'categories.kids': { en: 'Kids', de: 'Kinder' },
  'categories.gifts': { en: 'Gifts', de: 'Geschenke' },
  'categories.beauty': { en: 'Beauty', de: 'Schönheit' },

  // Featured Makers
  'featured.title': { en: 'Featured Makers', de: 'Ausgewählte Macher' },
  'featured.subtitle': {
    en: 'Handpicked craftspeople and producers from across Bavaria',
    de: 'Handverlesene Handwerker und Produzenten aus ganz Bayern',
  },
  'featured.viewAll': { en: 'View All', de: 'Alle ansehen' },
  'featured.visit': { en: 'Visit maker', de: 'Macher besuchen' },

  // Catalog highlights
  'catalog.title': { en: 'From the catalog', de: 'Aus dem Katalog' },
  'catalog.subtitle': {
    en: 'A selection of pieces from our featured makers',
    de: 'Eine Auswahl aus dem Sortiment unserer Macher',
  },

  // Brands
  'brands.title': { en: 'Meet the makers', de: 'Lernen Sie die Macher kennen' },
  'brands.subtitle': {
    en: 'Meet the people behind the craft',
    de: 'Lernen Sie die Menschen hinter dem Handwerk kennen',
  },
  'brands.visit': { en: 'Visit maker', de: 'Macher besuchen' },

  // Product / maker card
  'product.buyOn': { en: 'Visit on', de: 'Besuchen bei' },
  'product.madeIn': { en: 'Made in', de: 'Hergestellt in' },
  'product.by': { en: 'by', de: 'von' },
  'product.visitMaker': { en: 'Visit maker', de: 'Macher besuchen' },

  // Maker of the Week
  'maker.weekLabel': { en: 'Maker of the week', de: 'Macher der Woche' },
  'maker.meet': { en: 'Meet them', de: 'Kennenlernen' },

  // Browse by Region
  'region.title': { en: 'Browse by Region', de: 'Nach Region stöbern' },
  'region.subtitle': {
    en: 'Explore Bavaria through the people who make things here',
    de: 'Entdecken Sie Bayern durch die Menschen, die hier Dinge erschaffen',
  },
  'region.makers': { en: 'makers', de: 'Macher' },

  // Destinations / Makers by Region
  'destinations.title': { en: 'Makers by Region', de: 'Macher nach Region' },
  'destinations.subtitle': {
    en: 'Explore Bavaria through the people who make things here',
    de: 'Entdecken Sie Bayern durch die Menschen, die hier Dinge erschaffen',
  },

  // Newsletter big section
  'news.title': { en: 'One Bavarian maker, every week.', de: 'Ein bayerischer Macher, jede Woche.' },
  'news.subtitle': {
    en: 'No spam. Just a short story about someone making something extraordinary in Bavaria.',
    de: 'Kein Spam. Nur eine kurze Geschichte über jemanden, der in Bayern etwas Außergewöhnliches erschafft.',
  },
  'news.placeholder': { en: 'your@email.com', de: 'deine@email.de' },
  'news.button': { en: 'Subscribe', de: 'Abonnieren' },
  'news.trust': { en: 'Join 0 readers — be the first.', de: 'Werde Leser Nr. 1 — sei der Erste.' },

  // Footer
  'footer.tagline': {
    en: 'An independent editorial platform celebrating authentic Bavarian makers, craft, and culture.',
    de: 'Eine unabhängige redaktionelle Plattform, die authentische bayerische Macher, Handwerk und Kultur feiert.',
  },
  'footer.discover': { en: 'Discover', de: 'Entdecken' },
  'footer.forBrands': { en: 'For Brands', de: 'Für Marken' },
  'footer.company': { en: 'Company', de: 'Unternehmen' },
  'footer.newsletter': { en: 'Stay updated', de: 'Bleiben Sie informiert' },
  'footer.newsletterText': {
    en: 'One maker story in your inbox each week.',
    de: 'Eine Macher-Geschichte pro Woche in Ihrem Posteingang.',
  },
  'footer.subscribe': { en: 'Subscribe', de: 'Abonnieren' },
  'footer.email': { en: 'Your email', de: 'Ihre E-Mail' },
  'footer.rights': { en: 'All rights reserved', de: 'Alle Rechte vorbehalten' },
  'footer.privacy': { en: 'Privacy', de: 'Datenschutz' },
  'footer.terms': { en: 'Terms', de: 'AGB' },
  'footer.imprint': { en: 'Imprint', de: 'Impressum' },

  // Common
  'common.learnMore': { en: 'Learn More', de: 'Mehr erfahren' },
  'common.viewAll': { en: 'View All', de: 'Alle ansehen' },
  'common.products': { en: 'Products', de: 'Produkte' },
  'common.brand': { en: 'Maker', de: 'Macher' },
  'common.region': { en: 'Region', de: 'Region' },

  // Value Props
  'value.local.title': { en: 'Locally Made', de: 'Lokal hergestellt' },
  'value.local.desc': {
    en: 'Every maker we feature works and crafts in Bavaria.',
    de: 'Jeder vorgestellte Macher arbeitet und fertigt in Bayern.',
  },
  'value.curated.title': { en: 'Carefully Curated', de: 'Sorgfältig kuratiert' },
  'value.curated.desc': {
    en: 'We feature only craftspeople we have personally vetted.',
    de: 'Wir zeigen nur Handwerker, die wir persönlich geprüft haben.',
  },
  'value.direct.title': { en: 'Discover the Makers Directly', de: 'Direkt zu den Machern' },
  'value.direct.desc': {
    en: 'Click through straight to the maker — we never get in the way.',
    de: 'Klicken Sie direkt zum Macher durch — wir stellen uns nie dazwischen.',
  },

  // Auth
  'auth.login': { en: 'Log In', de: 'Anmelden' },
  'auth.signup': { en: 'Sign Up', de: 'Registrieren' },
  'auth.logout': { en: 'Log Out', de: 'Abmelden' },
  'auth.email': { en: 'Email', de: 'E-Mail' },
  'auth.password': { en: 'Password', de: 'Passwort' },
  'auth.loggingIn': { en: 'Logging in...', de: 'Anmeldung...' },
  'auth.signingUp': { en: 'Signing up...', de: 'Registrierung...' },
  'auth.loginSuccess': { en: 'Welcome back!', de: 'Willkommen zurück!' },
  'auth.welcomeBack': { en: 'You have been logged in successfully.', de: 'Sie wurden erfolgreich angemeldet.' },
  'auth.signupSuccess': { en: 'Account created!', de: 'Konto erstellt!' },
  'auth.accountCreated': { en: 'Your account has been created successfully.', de: 'Ihr Konto wurde erfolgreich erstellt.' },
  'auth.loginError': { en: 'Login failed', de: 'Anmeldung fehlgeschlagen' },
  'auth.signupError': { en: 'Signup failed', de: 'Registrierung fehlgeschlagen' },
  'auth.noAccount': { en: "Don't have an account? Sign up", de: 'Noch kein Konto? Registrieren' },
  'auth.hasAccount': { en: 'Already have an account? Log in', de: 'Bereits ein Konto? Anmelden' },

  // Admin
  'admin.dashboard': { en: 'Dashboard', de: 'Dashboard' },
  'admin.brands': { en: 'Manage Brands', de: 'Marken verwalten' },
  'admin.products': { en: 'Manage Products', de: 'Produkte verwalten' },
  'admin.analytics': { en: 'Analytics', de: 'Analysen' },
  'admin.featured': { en: 'Featured Placements', de: 'Hervorgehobene Platzierungen' },

  // Journal
  'nav.journal': { en: 'Journal', de: 'Journal' },
  'journal.title': { en: 'Journal', de: 'Journal' },
  'journal.subtitle': {
    en: 'Stories, recipes, and craft guides from across Bavaria',
    de: 'Geschichten, Rezepte und Handwerks-Guides aus ganz Bayern',
  },
  'journal.all': { en: 'All', de: 'Alle' },
  'journal.allArticles': { en: 'All articles', de: 'Alle Artikel' },
  'journal.readMore': { en: 'Read', de: 'Lesen' },
  'journal.backToJournal': { en: 'Back to Journal', de: 'Zurück zum Journal' },
  'journal.discoverMore': { en: 'Discover more articles', de: 'Weitere Artikel entdecken' },
  'journal.noArticles': { en: 'No articles in this category yet.', de: 'Noch keine Artikel in dieser Kategorie.' },
  'journal.notFound': { en: 'Article Not Found', de: 'Artikel nicht gefunden' },

  // Cookie consent
  'consent.title': { en: 'Your privacy', de: 'Ihre Privatsphäre' },
  'consent.body': {
    en: 'We use a single anonymous analytics cookie to understand which stories resonate. No tracking happens until you accept. You can change this anytime.',
    de: 'Wir verwenden ein einziges anonymes Analyse-Cookie, um zu verstehen, welche Geschichten ankommen. Es findet kein Tracking statt, bevor Sie zustimmen. Sie können dies jederzeit ändern.',
  },
  'consent.privacyLink': { en: 'Read our privacy policy', de: 'Datenschutzerklärung lesen' },
  'consent.accept': { en: 'Accept', de: 'Akzeptieren' },
  'consent.reject': { en: 'Reject', de: 'Ablehnen' },
  'consent.settings': { en: 'Settings', de: 'Einstellungen' },
  'consent.settingsTitle': { en: 'Cookie settings', de: 'Cookie-Einstellungen' },
  'consent.settingsBody': {
    en: 'Choose which cookies you allow. Necessary cookies are always on.',
    de: 'Wählen Sie, welche Cookies Sie erlauben. Notwendige Cookies sind immer aktiv.',
  },
  'consent.necessary': { en: 'Necessary', de: 'Notwendig' },
  'consent.necessaryDesc': {
    en: 'Required for the site to function. Always active.',
    de: 'Für den Betrieb der Website erforderlich. Immer aktiv.',
  },
  'consent.analytics': { en: 'Analytics', de: 'Analyse' },
  'consent.analyticsDesc': {
    en: 'Anonymous Google Analytics 4 to measure traffic. IP anonymised.',
    de: 'Anonymes Google Analytics 4 zur Messung der Besucherzahlen. IP anonymisiert.',
  },
  'consent.save': { en: 'Save', de: 'Speichern' },
  'consent.cancel': { en: 'Cancel', de: 'Abbrechen' },
  'consent.manage': { en: 'Cookie settings', de: 'Cookie-Einstellungen' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bo-lang');
      if (saved === 'en' || saved === 'de') return saved;
      return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem('bo-lang', language); } catch { /* ignore */ }
  }, [language]);

  const t = useCallback((key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language];
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === 'en' ? 'de' : 'en');
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
