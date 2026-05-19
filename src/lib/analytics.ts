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

function isConfigured() {
  return /^G-[A-Z0-9]+$/.test(GA4_MEASUREMENT_ID) && GA4_MEASUREMENT_ID !== 'G-XXXXXXXXXX';
}

function loadScript() {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID, {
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
      loadScript();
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
