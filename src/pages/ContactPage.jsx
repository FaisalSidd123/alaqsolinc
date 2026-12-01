import { useState } from 'react';
import siteConfig from '../content/site.json';
import pagesData from '../content/pages.json';
import { CheckIcon, CopyIcon } from '../components/Icons';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const content = pagesData.contact;
  const company = siteConfig.company;
  const [copiedKey, setCopiedKey] = useState('');
  const [mapLoaded, setMapLoaded] = useState(false);

  const copyValue = async (key, val) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  const contactCards = [
    { key: 'partners', title: 'Partnerships', role: 'Wholesale accounts & brand onboarding', value: company.emails.partners, href: `mailto:${company.emails.partners}` },
    { key: 'sales', title: 'Sales', role: 'Catalogs, pricing sheets & MAP updates', value: company.emails.sales, href: `mailto:${company.emails.sales}` },
    { key: 'ap', title: 'Accounts payable', role: 'Invoices, remittances & credit checks', value: company.emails.ap, href: `mailto:${company.emails.ap}` }
  ];

  const embedUrl = company.integrations.googleMapEmbedUrl;
  const hasEmbedUrl = embedUrl && !embedUrl.startsWith('[');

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

      {/* Three Contact Cards (White) */}
      <section className="section surface-white">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {contactCards.map((card) => (
              <div
                key={card.key}
                className="surface-ice"
                style={{
                  borderRadius: 'var(--radius-card)',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px'
                }}
              >
                <div>
                  <h3>{card.title}</h3>
                  <p className="type-small text-steel" style={{ marginTop: '6px' }}>
                    {card.role}
                  </p>
                  <div style={{ marginTop: '14px', fontWeight: 500 }}>
                    <a href={card.href} className="text-link">
                      {card.value}
                    </a>
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--small"
                    onClick={() => copyValue(card.key, card.value)}
                  >
                    {copiedKey === card.key ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedKey === card.key ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office & Map Facade (Ice) */}
      <section className="section surface-ice">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-1-5">
              <div className="spec-card">
                <div className="spec-row" style={{ gridTemplateColumns: '1fr auto' }}>
                  <div>
                    <div className="spec-row__term">Phone</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>
                      <a href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}>{company.phone}</a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--small"
                    onClick={() => copyValue('phone', company.phone)}
                  >
                    {copiedKey === 'phone' ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="spec-row" style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <div className="spec-row__term">Address</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>{company.address}</div>
                  </div>
                </div>

                <div className="spec-row" style={{ gridTemplateColumns: '1fr' }}>
                  <div>
                    <div className="spec-row__term">Hours</div>
                    <div className="spec-row__val" style={{ marginTop: '4px' }}>{company.hours}</div>
                  </div>
                </div>
              </div>

              <div className="btn-group" style={{ marginTop: '24px' }}>
                <a
                  href={company.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  LinkedIn company page
                </a>
                {company.social.googleBusinessProfile && !company.social.googleBusinessProfile.startsWith('[') ? (
                  <a
                    href={company.social.googleBusinessProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    Google Business Profile
                  </a>
                ) : (
                  <span className="type-small text-steel">
                    Google Business Profile: {company.social.googleBusinessProfile}
                  </span>
                )}
              </div>
            </div>

            <div className="col-6-12">
              <div className="map-facade">
                {mapLoaded && hasEmbedUrl ? (
                  <iframe
                    title={content.mapTitle}
                    src={embedUrl}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <>
                    <ResponsivePicture
                      base="/images/contact-map-facade"
                      alt="Static navy-tinted map preview for Alaq Solution Inc. office"
                      sizes="(max-width: 960px) 100vw, 52vw"
                    />
                    <div className="map-facade__overlay">
                      {mapLoaded && !hasEmbedUrl ? (
                        <div
                          style={{
                            background: 'var(--white)',
                            padding: '14px 18px',
                            borderRadius: 'var(--radius-control)',
                            boxShadow: 'var(--shadow-float)',
                            fontSize: '0.875rem'
                          }}
                        >
                          Add your Google Maps embed URL in <code>src/content/site.json</code> under{' '}
                          <code>company.integrations.googleMapEmbedUrl</code>.
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={() => setMapLoaded(true)}
                        >
                          {content.mapCta}
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
