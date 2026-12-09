import { useState } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../content/site.json';
import pagesData from '../content/pages.json';
import { CheckIcon, CopyIcon } from '../components/Icons';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const content = pagesData.contact;
  const company = siteConfig.company;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(company.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/contact" />

      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '720px' }}>
            <h1>{content.headline}</h1>
            <p className="lead" style={{ marginTop: '16px' }}>
              {content.subhead}
            </p>
          </div>
        </div>
      </section>

      {/* Company contact details (White) */}
      <section className="section surface-white">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-1-5">
              <h2>Get in touch</h2>
              <p className="text-steel" style={{ marginTop: '12px' }}>
                Email us directly, or use the form that fits you: brand owners can apply to become a
                partner, and distributors or suppliers can request documents or open an account.
              </p>
              <div className="btn-group" style={{ marginTop: '24px' }}>
                <Link to="/partner" className="btn btn--primary">
                  Become a Brand Partner
                </Link>
                <Link to="/suppliers#supplier-inquiry-form" className="btn btn--secondary">
                  Supplier inquiry
                </Link>
              </div>
            </div>

            <div className="col-6-12">
              <div className="spec-card">
                <div className="spec-row" style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <div className="spec-row__term">Company</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>{company.legalName}</div>
                  </div>
                </div>

                <div className="spec-row" style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <div className="spec-row__term">Location</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>{company.location}</div>
                  </div>
                </div>

                <div className="spec-row" style={{ gridTemplateColumns: '1fr auto' }}>
                  <div>
                    <div className="spec-row__term">Email</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>
                      <a href={`mailto:${company.email}`} className="text-link">
                        {company.email}
                      </a>
                    </div>
                  </div>
                  <button type="button" className="btn btn--secondary btn--small" onClick={copyEmail}>
                    {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
