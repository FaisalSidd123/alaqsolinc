import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../content/site.json';
import { loadGsap, prefersReducedMotion } from '../utils/motion';

export function Footer({ onOpenCookieSettings }) {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !footerRef.current) return;
      ctx = gsap.context(() => {
        const items = footerRef.current.querySelectorAll('.footer-reveal');
        if (prefersReducedMotion()) {
          gsap.fromTo(
            items,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              scrollTrigger: { trigger: footerRef.current, start: 'top 88%', once: true }
            }
          );
        } else {
          gsap.fromTo(
            items,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: footerRef.current, start: 'top 86%', once: true }
            }
          );
        }
      }, footerRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="site-footer surface-midnight">
      <div className="floor-grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="site-footer__closing footer-reveal">
          <div>
            <Link to="/" aria-label="Alaq Solution Inc. home" style={{ display: 'inline-block' }}>
              <img
                src="/brand/logo-white.svg"
                alt="Alaq Solution Inc."
                style={{ height: '54px', width: 'auto' }}
              />
            </Link>
            <p className="type-small" style={{ marginTop: '14px', color: 'rgba(255,255,255,0.78)' }}>
              {siteConfig.footer.closingLine}
            </p>
          </div>
          <Link to="/partner" className="btn btn--primary">
            Become a Brand Partner
          </Link>
        </div>

        <div className="site-footer__cols">
          {siteConfig.footer.columns.map((col) => (
            <div key={col.title} className="footer-reveal">
              <div className="site-footer__col-title">{col.title}</div>
              <ul className="site-footer__list">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">
                        {item.label}
                      </a>
                    ) : (
                      <Link to={item.to} className="text-link">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-reveal">
            <div className="site-footer__col-title">Contact</div>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${siteConfig.company.emails.partners}`} className="text-link">
                  {siteConfig.company.emails.partners}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.company.emails.ap}`} className="text-link">
                  {siteConfig.company.emails.ap}
                </a>
              </li>
              <li style={{ color: 'rgba(255,255,255,0.82)' }}>{siteConfig.company.phone}</li>
              <li>
                <a
                  href={siteConfig.company.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__legal footer-reveal">
          <div>
            <p style={{ margin: '0 0 6px' }}>
              <strong>{siteConfig.company.legalName}</strong> — {siteConfig.company.address}
            </p>
            <p style={{ margin: 0 }}>
              Registered in {siteConfig.company.province}, {siteConfig.company.country} | BN{' '}
              {siteConfig.company.businessNumber}
            </p>
          </div>

          <div style={{ maxWidth: '58ch' }}>
            <p style={{ margin: '0 0 8px' }}>{siteConfig.footer.trademarkNote}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <span>© {year} {siteConfig.company.legalName}</span>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  color: 'rgba(255,255,255,0.78)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Cookie settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
