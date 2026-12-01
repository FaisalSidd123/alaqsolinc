import siteConfig from '../content/site.json';

const CONSENT_KEY = 'alaq_cookie_consent_v1';

export function getStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function applyConsent(analyticsGranted) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        essential: true,
        analytics: Boolean(analyticsGranted),
        updatedAt: new Date().toISOString()
      })
    );
  } catch {
    // ignore storage restrictions
  }

  const state = analyticsGranted ? 'granted' : 'denied';
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: state,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  if (analyticsGranted) {
    loadGa4Deferred();
  }
}

export function loadGa4Deferred() {
  if (typeof window === 'undefined') return;
  const id = siteConfig.company.integrations.ga4MeasurementId;
  if (!id || id.startsWith('[')) return;
  if (document.getElementById('ga4-gtag-script')) return;

  const s = document.createElement('script');
  s.id = 'ga4-gtag-script';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);

  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
