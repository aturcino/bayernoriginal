# GA4 + GDPR Cookie Consent

## Goal
Replace placeholder GA4 setup with a real measurement ID that loads **only after** the visitor grants consent through a TTDSG/GDPR-compliant banner.

## Prerequisite
You did not provide a GA4 Measurement ID. Before implementation:
- Either share the ID (format `G-XXXXXXXXXX`) in chat, or
- I'll store it as a build/runtime value you can paste in.

Recommended: provide the ID directly — it's a public identifier, safe to commit.

## 1. Remove unconditional GA4 from `index.html`
Delete the existing `gtag` script block. Analytics must NOT load before consent.

## 2. Consent state module (`src/lib/consent.ts`)
- `getConsent()` / `setConsent(value: 'granted' | 'denied')` backed by `localStorage` (`bo_consent_v1`).
- Stores `{ analytics: 'granted'|'denied', timestamp, version }`.
- Emits a `consent-change` CustomEvent so the GA loader can react.
- `hasDecision()` to decide whether to show the banner.

## 3. GA4 loader (`src/lib/analytics.ts`)
- `initGA4()`: if consent = granted and not already loaded, inject `gtag.js` with the real measurement ID, push `js` + `config` with `anonymize_ip: true`, `allow_google_signals: false`, `allow_ad_personalization_signals: false`.
- `trackPageview(path)`: SPA pageview helper.
- Listens to the `consent-change` event — loads GA on grant, no-op on deny.
- On revoke: sets `window['ga-disable-G-XXX'] = true` so further hits are dropped.

## 4. SPA pageview hook
Add a small effect in `App.tsx` (inside `BrowserRouter`) that calls `trackPageview` on every `location.pathname` change — only fires if consent granted.

## 5. Consent banner (`src/components/consent/CookieBanner.tsx`)
- Bottom-fixed bar, max-width container, editorial styling matching site (Fraunces heading, DM Sans body, Bavarian blue accent).
- Renders only when `hasDecision()` is false.
- Three equal-weight buttons: **Accept**, **Reject**, **Settings** (Settings opens a small dialog explaining the single Analytics category with a toggle + Save).
- Bilingual via `useLanguage()` (`t('consent.*')` keys added to `LanguageContext`).
- Short copy + link to `/privacy`.
- Mounted once in `Layout.tsx` so it appears on every route.

## 6. Re-open consent later
- Add a "Cookie settings" link in `Footer.tsx` that re-opens the settings dialog, so users can change their mind (required by GDPR).

## 7. Privacy page update
Append a short section to `src/pages/Privacy.tsx` (EN + DE) describing: GA4 used, IP anonymized, only after consent, how to revoke via footer link, data sent to Google (US — standard contractual clauses).

## Technical notes
- No new dependencies — pure React + Tailwind + shadcn `Dialog`/`Button`.
- GA4 ID stored as a constant in `src/lib/analytics.ts` (public, safe to commit). Easy to swap.
- Consent version field allows forcing re-consent later by bumping the constant.
- LocalStorage key namespaced `bo_consent_v1`.
- No tracking, no GA script, no cookies set before user clicks Accept — TTDSG-compliant.

## Files touched
- `index.html` — remove inline GA snippet
- `src/lib/consent.ts` (new)
- `src/lib/analytics.ts` (new)
- `src/components/consent/CookieBanner.tsx` (new)
- `src/components/consent/CookieSettingsDialog.tsx` (new)
- `src/components/layout/Layout.tsx` — mount banner
- `src/components/layout/Footer.tsx` — add "Cookie settings" link
- `src/contexts/LanguageContext.tsx` — add `consent.*` translations
- `src/App.tsx` — SPA pageview tracking on route change
- `src/pages/Privacy.tsx` — GA4 disclosure paragraph (EN+DE)

## Out of scope
Marketing/ads categories, Google Consent Mode v2 signals, server-side GTM — can be added later if you start running paid ads.
