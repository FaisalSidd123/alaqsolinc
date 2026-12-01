import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import pagesData from '../content/pages.json';
import { CalendlyModal } from '../components/CalendlyModal';
import { SeoHead } from '../components/SeoHead';
import { trackEvent } from '../utils/analytics';
import { loadGsap, prefersReducedMotion } from '../utils/motion';

export function ThankYouPage() {
  const content = pagesData.thankYou;
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const animRef = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;
    if (prefersReducedMotion()) return;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !animRef.current) return;
      ctx = gsap.context(() => {
        const checkPath = animRef.current.querySelector('.ty-check-path');
        const tape = animRef.current.querySelector('.ty-tape-seal');
        if (checkPath) {
          const len = checkPath.getTotalLength();
          gsap.fromTo(
            checkPath,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 0.7, ease: 'power3.out' }
          );
        }
        if (tape) {
          gsap.fromTo(
            tape,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.55, delay: 0.35, ease: 'power3.out' }
          );
        }
      }, animRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/thank-you" />

      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div ref={animRef} style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: '680px' }}>
              <h1>{content.headline}</h1>
              <p className="lead" style={{ marginTop: '16px' }}>
                {content.intro}
              </p>
            </div>

            {/* Check-mark draw + carton-sealing animation */}
            <svg width="140" height="124" viewBox="0 0 140 124" fill="none" aria-hidden="true">
              <rect x="16" y="22" width="108" height="88" rx="6" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <line x1="16" y1="46" x2="124" y2="46" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              <rect
                className="ty-tape-seal"
                x="16"
                y="41"
                width="108"
                height="10"
                fill="#F2A531"
                style={{ transformOrigin: 'left center' }}
              />
              <path
                className="ty-check-path"
                d="M50 78L64 92L92 62"
                stroke="#2E9E6B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="section surface-white">
        <div className="container">
          <div style={{ maxWidth: '780px' }}>
            <div className="spec-card" style={{ background: 'var(--ice)', border: 'none' }}>
              {content.steps.map((step, idx) => (
                <div key={step.title} className="spec-row" style={{ gridTemplateColumns: '140px 1fr' }}>
                  <span className="spec-row__term">Step 0{idx + 1}</span>
                  <div>
                    <h2 className="type-h3">{step.title}</h2>
                    <p className="text-steel" style={{ marginTop: '6px', marginBottom: 0 }}>
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="btn-group" style={{ marginTop: '36px' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  trackEvent('call_booking_opened', { location: 'thank_you' });
                  setCalendlyOpen(true);
                }}
              >
                {content.bookCallLabel}
              </button>

              <a
                href="/company-profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                onClick={() => trackEvent('pdf_download', { location: 'thank_you' })}
              >
                {content.pdfLabel}
              </a>

              <Link to="/" className="text-link type-small" style={{ marginLeft: '8px' }}>
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CalendlyModal open={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
    </div>
  );
}
