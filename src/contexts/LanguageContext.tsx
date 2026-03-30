import React, { createContext, useContext, useState, useCallback } from 'react';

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
  'nav.products': { en: 'Products', de: 'Produkte' },
  'nav.brands': { en: 'Brands', de: 'Marken' },
  'nav.about': { en: 'About', de: 'Über uns' },
  'nav.forBrands': { en: 'List Your Brand', de: 'Marke listen' },
  'nav.search': { en: 'Search', de: 'Suchen' },
  'nav.destinations': { en: 'Destinations', de: 'Reiseziele' },
  
  // Hero
  'hero.tagline': { en: 'Discover Bavaria', de: 'Bayern entdecken' },
  'hero.title': { en: 'Curated products from Bavarian makers', de: 'Kuratierte Produkte bayerischer Hersteller' },
  'hero.subtitle': { en: 'Discover authentic, locally crafted goods from the heart of Bavaria. Quality, tradition, and modern design—all in one place.', de: 'Entdecken Sie authentische, lokal gefertigte Waren aus dem Herzen Bayerns. Qualität, Tradition und modernes Design—alles an einem Ort.' },
  'hero.cta': { en: 'Explore Products', de: 'Produkte entdecken' },
  'hero.cta.secondary': { en: 'Meet the Brands', de: 'Marken kennenlernen' },

  // Categories
  'categories.title': { en: 'Shop by Category', de: 'Nach Kategorie stöbern' },
  'categories.food': { en: 'Food & Drink', de: 'Essen & Trinken' },
  'categories.home': { en: 'Home & Living', de: 'Wohnen & Leben' },
  'categories.fashion': { en: 'Fashion', de: 'Mode' },
  'categories.kids': { en: 'Kids', de: 'Kinder' },
  'categories.gifts': { en: 'Gifts', de: 'Geschenke' },
  'categories.beauty': { en: 'Beauty', de: 'Schönheit' },

  // Featured
  'featured.title': { en: 'Featured Products', de: 'Ausgewählte Produkte' },
  'featured.subtitle': { en: 'Hand-picked favorites from our curated collection, directly from our trusted partners', de: 'Handverlesene Favoriten aus unserer kuratierten Kollektion, direkt von unseren vertrauenswürdigen Partnern' },
  'featured.viewAll': { en: 'View All', de: 'Alle ansehen' },

  // Brands
  'brands.title': { en: 'Featured Brands', de: 'Ausgewählte Marken' },
  'brands.subtitle': { en: 'Meet the makers behind the products', de: 'Lernen Sie die Macher hinter den Produkten kennen' },
  'brands.visit': { en: 'Visit Brand', de: 'Marke besuchen' },

  // Product
  'product.buyOn': { en: 'Buy on', de: 'Kaufen bei' },
  'product.madeIn': { en: 'Made in', de: 'Hergestellt in' },
  'product.by': { en: 'by', de: 'von' },

  // Footer
  'footer.tagline': { en: 'A curated independent platform for Bavaria travel & product inspiration', de: 'Eine kuratierte unabhängige Plattform für Bayern Reise- & Produktinspiration' },
  'footer.discover': { en: 'Discover', de: 'Entdecken' },
  'footer.forBrands': { en: 'For Brands', de: 'Für Marken' },
  'footer.company': { en: 'Company', de: 'Unternehmen' },
  'footer.newsletter': { en: 'Stay updated', de: 'Bleiben Sie informiert' },
  'footer.newsletterText': { en: 'Get the latest from Bavarian makers', de: 'Erhalten Sie Neuigkeiten von bayerischen Herstellern' },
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
  'common.brand': { en: 'Brand', de: 'Marke' },
  'common.region': { en: 'Region', de: 'Region' },

  // Value Props
  'value.local.title': { en: 'Locally Made', de: 'Lokal hergestellt' },
  'value.local.desc': { en: 'Every product is crafted in Bavaria by local artisans and producers', de: 'Jedes Produkt wird in Bayern von lokalen Handwerkern hergestellt' },
  'value.curated.title': { en: 'Carefully Curated', de: 'Sorgfältig kuratiert' },
  'value.curated.desc': { en: 'We select only the finest products that meet our quality standards', de: 'Wir wählen nur die besten Produkte aus, die unseren Qualitätsstandards entsprechen' },
  'value.direct.title': { en: 'Direct to Maker', de: 'Direkt zum Hersteller' },
  'value.direct.desc': { en: 'Shop directly from the brands—we connect you with the source', de: 'Kaufen Sie direkt bei den Marken—wir verbinden Sie mit der Quelle' },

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
  'journal.all': { en: 'All', de: 'Alle' },
  'journal.readMore': { en: 'Read', de: 'Lesen' },
  'journal.backToJournal': { en: 'Back to Journal', de: 'Zurück zum Journal' },
  'journal.discoverMore': { en: 'Discover more articles', de: 'Weitere Artikel entdecken' },
  'journal.noArticles': { en: 'No articles in this category yet.', de: 'Noch keine Artikel in dieser Kategorie.' },
  'journal.notFound': { en: 'Article Not Found', de: 'Artikel nicht gefunden' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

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
