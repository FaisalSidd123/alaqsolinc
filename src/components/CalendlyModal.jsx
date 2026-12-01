import { useEffect, useRef } from 'react';
import siteConfig from '../content/site.json';
import { CloseIcon } from './Icons';

export function CalendlyModal({ open, onClose }) {
  const closeRef = useRef(null);
  const url = siteConfig.company.booking.calendlyUrl;
  const isPlaceholder = !url || url.startsWith('[');

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="calendly-modal-backdrop" role="dialog" aria-modal="true" aria-label="Book a 15-minute call">
      <div className="calendly-modal">
        <div className="calendly-modal__header">
          <h3 className="type-h3">Book a 15-minute call</h3>
          <button
            ref={closeRef}
            type="button"
            className="btn btn--secondary btn--small"
            aria-label="Close scheduling dialog"
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="calendly-modal__body">
          {isPlaceholder ? (
            <div>
              <p>
                Connect your live Calendly link in <code>src/content/site.json</code> under{' '}
                <code>company.booking.calendlyUrl</code> to load the scheduler here on click.
              </p>
              <p className="type-small text-steel" style={{ marginTop: '12px' }}>
                In the meantime, email{' '}
                <a href={`mailto:${siteConfig.company.emails.partners}`}>
                  {siteConfig.company.emails.partners}
                </a>{' '}
                with two time windows that suit your team.
              </p>
            </div>
          ) : (
            <iframe
              title="Schedule a 15-minute call with Alaq Solution Inc."
              src={url}
              style={{ width: '100%', height: '540px', border: 'none' }}
              loading="lazy"
            />
          )}
        </div>
      </div>
    </div>
  );
}
