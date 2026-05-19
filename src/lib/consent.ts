// Lightweight consent state for GDPR/TTDSG compliance.
// No tracking, scripts, or non-essential cookies until user grants consent.

export type ConsentValue = 'granted' | 'denied';

export interface ConsentState {
  analytics: ConsentValue;
  timestamp: number;
  version: number;
}

const STORAGE_KEY = 'bo_consent_v1';
export const CONSENT_VERSION = 1;
export const CONSENT_CHANGE_EVENT = 'bo:consent-change';

export function getConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setConsent(analytics: ConsentValue): ConsentState {
  const state: ConsentState = {
    analytics,
    timestamp: Date.now(),
    version: CONSENT_VERSION,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: state }));
  return state;
}

export function hasDecision(): boolean {
  return getConsent() !== null;
}

export function analyticsGranted(): boolean {
  return getConsent()?.analytics === 'granted';
}
