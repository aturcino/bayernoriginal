import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  locale?: 'en_US' | 'de_DE';
  noIndex?: boolean;
}

const SITE_NAME = 'BayernOriginal';
const DEFAULT_DESCRIPTION = 'Discover authentic, locally crafted products from the heart of Bavaria. Quality, tradition, and modern design—all in one place.';
const DEFAULT_DESCRIPTION_DE = 'Entdecken Sie authentische, lokal gefertigte Waren aus dem Herzen Bayerns. Qualität, Tradition und modernes Design—alles an einem Ort.';
const BASE_URL = 'https://bayernoriginal.lovable.app';

export const SEO = ({
  title,
  description,
  image,
  url,
  type = 'website',
  locale = 'en_US',
  noIndex = false,
}: SEOProps) => {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const pageDescription = description || (locale === 'de_DE' ? DEFAULT_DESCRIPTION_DE : DEFAULT_DESCRIPTION);
  const pageUrl = url ? `${BASE_URL}${url}` : BASE_URL;
  const pageImage = image || `${BASE_URL}/og-image.jpg`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={pageUrl} />
      
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={locale === 'en_US' ? 'de_DE' : 'en_US'} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  );
};
