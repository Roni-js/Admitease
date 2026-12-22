import { SITE_CONFIG } from '../data/siteConfig';

const CONSENT_KEY = 'admitease_tracking_consent';

export type ConsentChoice = 'granted' | 'denied' | 'unset';

export function getConsentChoice(): ConsentChoice {
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // ignore storage access issues
  }
  return 'unset';
}

export function setConsentChoice(choice: 'granted' | 'denied'): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // ignore storage access issues
  }
  if (choice === 'granted') {
    initOptionalTrackers();
  }
}

export function captureUtmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const utm: Record<string, string> = {};
  for (const key of keys) {
    const val = params.get(key);
    if (val) utm[key] = val.slice(0, 120);
  }
  if (Object.keys(utm).length > 0) {
    try {
      window.sessionStorage.setItem('admitease_utm', JSON.stringify(utm));
    } catch {
      // ignore
    }
    return utm;
  }
  try {
    const saved = window.sessionStorage.getItem('admitease_utm');
    if (saved) return JSON.parse(saved) as Record<string, string>;
  } catch {
    // ignore
  }
  return {};
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let trackersInitialized = false;

/**
 * Loads GA4 / Meta Pixel / Google Ads strictly when configured AND user granted consent.
 */
export function initOptionalTrackers(): void {
  if (trackersInitialized || getConsentChoice() !== 'granted') return;
  trackersInitialized = true;

  const {
    ga4MeasurementId,
    gtmContainerId,
    metaPixelId,
    googleAdsConversionId,
  } = SITE_CONFIG.tracking;

  if (gtmContainerId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmContainerId)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'gtm.js',
      'gtm.start': Date.now(),
    });
  } else if (ga4MeasurementId || googleAdsConversionId) {
    const primaryId = ga4MeasurementId || googleAdsConversionId;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    if (ga4MeasurementId) window.gtag('config', ga4MeasurementId);
    if (googleAdsConversionId) window.gtag('config', googleAdsConversionId);
  }

  if (metaPixelId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    const fbqStub = (...args: unknown[]) => {
      const q = (fbqStub as unknown as { queue?: unknown[] }).queue ?? [];
      q.push(args);
      (fbqStub as unknown as { queue?: unknown[] }).queue = q;
    };
    window.fbq = fbqStub;
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

export function trackEvent(eventName: string, params: Record<string, string> = {}): void {
  if (getConsentChoice() !== 'granted') return;
  if (SITE_CONFIG.tracking.gtmContainerId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });
    return;
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (typeof window.fbq === 'function' && eventName === 'generate_lead') {
    window.fbq('track', 'Lead', params);
  }
}
