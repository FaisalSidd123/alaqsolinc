import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

export function CtaBand({
  heading,
  body,
  primaryLabel = 'Become a Brand Partner',
  primaryTo = '/partner',
  secondaryLabel,
  secondaryTo,
  secondaryHref
}) {
  return (
    <section className="section surface-white" style={{ paddingBlock: 'clamp(40px, 6vw, 80px)' }}>
      <div className="surface-midnight inset-panel" style={{ paddingBlock: 'clamp(56px, 7vw, 96px)' }}>
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-12" style={{ alignItems: 'end' }}>
            <div className="col-1-7">
              <h2>{heading}</h2>
              {body && (
                <p className="lead" style={{ marginTop: '16px' }}>
                  {body}
                </p>
              )}
            </div>
            <div className="col-8-12">
              <div className="btn-group">
                <Link to={primaryTo} className="btn btn--primary">
                  {primaryLabel}
                </Link>
                {secondaryLabel && secondaryTo && (
                  <Link to={secondaryTo} className="btn btn--secondary-dark">
                    {secondaryLabel}
                  </Link>
                )}
                {secondaryLabel && secondaryHref && (
                  <a
                    href={secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary-dark"
                    onClick={() => trackEvent('pdf_download', { location: 'cta_band' })}
                  >
                    {secondaryLabel}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
