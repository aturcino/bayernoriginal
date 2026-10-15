// GA4 loader — only injects gtag.js after user consent.
import { CONSENT_CHANGE_EVENT, analyticsGranted, type ConsentState } from './consent';

// Public GA4 Measurement ID. Safe to commit (it is sent in every pageview).
// Replace with your real ID, e.g. 'G-ABC123XYZ'.
export const GA4_MEASUREMENT_ID = 'G-D2PE1GS624';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let loaded = false;

// Event taxonomy: use stable snake_case names and non-sensitive identifiers only.
export type AnalyticsEvent =
  | {
      name: 'discovery_select';
      params: {
        surface: 'hero' | 'start_here';
        content_type: 'maker' | 'destination' | 'category' | 'product';
        content_id: string;
        destination_path: string;
      };
    }
  | { name: 'search_submit'; params: { search_term: string; results_count: number } }
  | {
      name: 'search_result_select';
      params: {
        search_term: string;
        content_type: 'maker' | 'product' | 'destination' | 'article';
        content_id: string;
        position: number;
        destination_path: string;
      };
    }
  | { name: 'maker_view'; params: { maker_id: string; maker_name: string; source_page: string } }
  | { name: 'product_view'; params: { product_id: string; product_name: string; maker_id: string; source_page: string } }
  | {
      name: 'outbound_click';
      params: {
        maker_id: string;
        maker_name: string;
        product_id?: string;
        product_name?: string;
        source_page: string;
        destination_url: string;
      };
    }
  | { name: 'collection_view'; params: { collection_id: string; source_page: string } }
  | {
      name: 'product_click' | 'related_product_click' | 'destination_product_click' | 'journal_product_click';
      params: { product_id: string; maker_id: string; source_page: string; source_type: string; position?: number; collection_id?: string; destination_id?: string };
    }
  | {
      name: 'related_maker_click' | 'journal_maker_click';
      params: { maker_id: string; source_page: string; source_type: string; position?: number };
    }
  | { name: 'gift_collection_view'; params: { collection: string; source_page: string } }
  | { name: 'business_cta_click'; params: { cta: string; source_page: string } }
  | { name: 'maker_application_started'; params: { source_page: string } }
  | { name: 'maker_application_submitted'; params: { source_page: string; category?: string; region?: string } }
  | { name: 'maker_recommendation_submitted'; params: { source_page: string } }
  | { name: 'maker_contact_click'; params: { maker_id: string; source_page: string } }
  | { name: 'business_enquiry_submitted'; params: { interest: string; source_page: string; maker_interest?: string } }
  | { name: 'gift_enquiry_submitted'; params: { gift_concept: string; language: 'en' | 'de' } }
  | { name: 'christmas_enquiry_submitted'; params: { guide_slug: string; buyer_type: 'private' | 'company'; language: 'en' | 'de' } }
  | { name: 'newsletter_signup'; params: { surface: 'homepage' } }
  | {
      name: 'next_step_select';
      params: {
        source_type: 'maker' | 'destination';
        source_id: string;
        content_type: string;
        content_id: string;
        destination_path: string;
      };
    }
  | {
      name: 'journal_story_select';
      params: {
        article_slug: string;
        series_slug: string | 'none';
        surface: 'journal' | 'homepage';
        destination_path: string;
      };
    }
  | {
      name: 'partner_content_view';
      params: { content_type: 'article'; content_id: string; series_slug: string | 'none' };
    }
  | {
      name: 'seasonal_guide_filter';
      params: {
        guide_slug: string;
        filter_name: 'type' | 'category' | 'region' | 'reset';
        filter_value: string;
      };
    }
  | {
      name: 'seasonal_guide_share';
      params: { guide_slug: string; method: 'copy' | 'email'; filtered: boolean };
    };

function isConfigured() {
  return /^G-[A-Z0-9]{6,}$/.test(GA4_MEASUREMENT_ID);
}

function loadScript() {
  window[`ga-disable-${GA4_MEASUREMENT_ID}`] = false;
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(s);
}

function disable() {
  window[`ga-disable-${GA4_MEASUREMENT_ID}`] = true;
}

export function initGA4() {
  if (!isConfigured()) return;

  if (analyticsGranted()) loadScript();

  window.addEventListener(CONSENT_CHANGE_EVENT, (e: Event) => {
    const detail = (e as CustomEvent<ConsentState>).detail;
    if (detail?.analytics === 'granted') {
      const wasLoaded = loaded;
      loadScript();
      if (!wasLoaded) trackPageview(window.location.pathname + window.location.search);
    } else {
      disable();
    }
  });
}

export function trackPageview(path: string) {
  if (!isConfigured() || !analyticsGranted() || !window.gtag) return;
  window.gtag('config', GA4_MEASUREMENT_ID, {
    page_path: path,
    anonymize_ip: true,
  });
}

export function trackEvent(event: AnalyticsEvent) {
  if (!isConfigured() || !analyticsGranted() || !window.gtag) return;
  window.gtag('event', event.name, event.params);
}
