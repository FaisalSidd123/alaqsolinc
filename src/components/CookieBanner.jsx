import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../content/site.json';
import { applyConsent, getStoredConsent, loadGa4Deferred } from '../utils/analytics';

export function CookieBanner({ forceOpen, onCloseForceOpen }) {
  const [dismissed, setDismissed] = useState(() => Boolean(getStoredConsent()));
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
    const stored = getStoredConsent();
    return stored ? Boolean(stored.analytics) : false;
  });

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored?.analytics) {
      applyConsent(true);
      loadGa4Deferred();
    }
  }, []);

  const visible = forceOpen || !dismissed;
  if (!visible) return null;

  const settingsVisible = forceOpen || showSettings;

  const handleChoice = (granted) => {
    setAnalyticsEnabled(granted);
    applyConsent(granted);
    setDismissed(true);
    setShowSettings(false);
    onCloseForceOpen?.();
  };

  return (
    <aside className="cookie-bar surface-dark" role="region" aria-label="Cookie preferences">
      <div className="container">
        <div className="cookie-bar__inner">
          <p className="cookie-bar__text">
            {siteConfig.cookieBanner.message}{' '}
            <Link to="/privacy-policy" style={{ color: '#FFFFFF' }}>
              Privacy Policy
            </Link>
          </p>

          <div className="btn-group">
            <button
              type="button"
              className="btn btn--secondary-dark btn--small"
              onClick={() => setShowSettings((prev) => !prev)}
              aria-expanded={settingsVisible}
            >
              {siteConfig.cookieBanner.settingsLabel}
            </button>
            <button
              type="button"
              className="btn btn--secondary-dark btn--small"
              onClick={() => handleChoice(false)}
            >
              {siteConfig.cookieBanner.declineLabel}
            </button>
            <button
              type="button"
              className="btn btn--primary btn--small"
              onClick={() => handleChoice(true)}
            >
              {siteConfig.cookieBanner.acceptLabel}
            </button>
          </div>
        </div>

        {settingsVisible && (
          <div className="cookie-bar__settings">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', opacity: 0.78 }}>
              <input type="checkbox" checked disabled />
              <span>Essential storage (required)</span>
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
              <span>Analytics cookies (GA4 Consent Mode v2)</span>
            </label>
            <button
              type="button"
              className="btn btn--primary btn--small"
              onClick={() => handleChoice(analyticsEnabled)}
            >
              {siteConfig.cookieBanner.saveLabel}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
