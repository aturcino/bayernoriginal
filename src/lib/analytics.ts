// PostHog loader — only starts capturing after user consent.
import posthog from 'posthog-js';
import { CONSENT_CHANGE_EVENT, analyticsGranted, type ConsentState } from './consent';

const POSTHOG_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_POSTHOG_API_KEY as string | undefined;
const POSTHOG_REGION = (import.meta.env.VITE_LOVABLE_CONNECTOR_POSTHOG_REGION as string | undefined) || 'eu';
const POSTHOG_HOST = POSTHOG_REGION === 'us' ? 'https://us.i.posthog.com' : 'https://eu.i.posthog.com';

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
  | { name: 'maker_website_click'; params: { maker_id: string; maker_name: string; position?: number } }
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

let initialized = false;

function isConfigured() {
  return Boolean(POSTHOG_TOKEN);
}

function init() {
  if (initialized || !isConfigured()) return;
  initialized = true;

  posthog.init(POSTHOG_TOKEN!, {
    api_host: POSTHOG_HOST,
    // No capturing until the visitor grants analytics consent.
    opt_out_capturing_by_default: true,
    capture_pageview: false, // SPA pageviews are sent manually via trackPageview
    capture_pageleave: true,
    autocapture: true, // click tracking for journey analysis
    persistence: 'localStorage+cookie',
    ip: false, // do not store visitor IP addresses
    mask_all_element_attributes: true,
    mask_all_text: false,
  });
}

function enable() {
  init();
  if (!initialized) return;
  posthog.opt_in_capturing();
}

function disable() {
  if (!initialized) return;
  posthog.opt_out_capturing();
}

export function initAnalytics() {
  if (!isConfigured()) return;

  if (analyticsGranted()) enable();

  window.addEventListener(CONSENT_CHANGE_EVENT, (e: Event) => {
    const detail = (e as CustomEvent<ConsentState>).detail;
    if (detail?.analytics === 'granted') {
      const wasEnabled = initialized && posthog.has_opted_in_capturing();
      enable();
      if (!wasEnabled) trackPageview(window.location.pathname + window.location.search);
    } else {
      disable();
    }
  });
}

export function trackPageview(path: string) {
  if (!isConfigured() || !analyticsGranted() || !initialized) return;
  posthog.capture('$pageview', { $current_url: window.location.origin + path });
}

export function trackEvent(event: AnalyticsEvent) {
  if (!isConfigured() || !analyticsGranted() || !initialized) return;
  posthog.capture(event.name, event.params);
}
