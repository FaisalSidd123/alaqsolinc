import { useEffect, useState } from 'react';
import siteConfig from '../content/site.json';
import pagesData from '../content/pages.json';
import { CheckIcon, CopyIcon, LockIcon } from '../components/Icons';
import { PartnerForm } from '../components/PartnerForm';
import { SeoHead } from '../components/SeoHead';
import { trackEvent } from '../utils/analytics';

export function SuppliersPage() {
  const content = pagesData.suppliers;
  const c = siteConfig.company;

  const [copiedKey, setCopiedKey] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);
  const [prefillMessage, setPrefillMessage] = useState('');

  useEffect(() => {
    trackEvent('suppliers_page_view', { page_path: '/suppliers' });
  }, []);

  const specRows = [
    { key: 'legalName', term: 'Company', value: c.legalName },
    { key: 'location', term: 'Location', value: c.location },
    { key: 'email', term: 'Email', value: c.email }
  ];

  const copyRow = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      trackEvent('details_copied', { field: key });
      window.setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // ignore
    }
  };

  const copyAll = async () => {
    const plainText = specRows.map((r) => `${r.term}: ${r.value}`).join('\n');
    try {
      await navigator.clipboard.writeText(plainText);
      setCopiedAll(true);
      trackEvent('details_copied', { field: 'all_details' });
      window.setTimeout(() => setCopiedAll(false), 1500);
    } catch {
      // ignore
    }
  };

  const handleRequestDocuments = () => {
    setPrefillMessage(
      'Please send your vendor onboarding packet (Certificate of Incorporation, W-8BEN-E, resale certificate if applicable, bank reference letter, and trade references).'
    );
    document.getElementById('supplier-inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/suppliers" />

      {/* Midnight Hero */}
      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '840px' }}>
            <h1>{content.headline}</h1>
            <p className="lead" style={{ marginTop: '18px' }}>
              {content.intro}
            </p>
            <div className="btn-group" style={{ marginTop: '28px' }}>
              <a href="#supplier-inquiry-form" className="btn btn--primary">
                Open an account
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* White Section: Commitments */}
      <section className="section--compact surface-white">
        <div className="container">
          <div className="grid-12">
            <div className="col-1-5">
              <h2>{content.commitmentsHeading}</h2>
            </div>
            <div className="col-6-12">
              <ul className="checklist-rows" style={{ marginTop: 0 }}>
                {content.commitments.map((item) => (
                  <li key={item}>
                    <span style={{ color: 'var(--verified-green)', marginTop: '3px', flexShrink: 0 }}>
                      <CheckIcon size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ice Section: Spec Sheet Card */}
      <section className="section--compact surface-ice">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '24px'
            }}
          >
            <h2>{content.specHeading}</h2>
            <button type="button" className="btn btn--secondary" onClick={copyAll}>
              {copiedAll ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              <span>{copiedAll ? 'Copied all details' : 'Copy all details'}</span>
            </button>
          </div>

          <div className="spec-card">
            {specRows.map((row) => (
              <div key={row.key} className="spec-row">
                <span className="spec-row__term">{row.term}</span>
                <span className="spec-row__val">{row.value}</span>
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => copyRow(row.key, row.value)}
                >
                  {copiedKey === row.key ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copiedKey === row.key ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* White Section: Documents on Request */}
      <section className="section--compact surface-white">
        <div className="container">
          <div className="grid-12">
            <div className="col-1-5">
              <h2>{content.documentsHeading}</h2>
              <p className="type-small text-steel" style={{ marginTop: '12px' }}>
                {content.documentsNote}
              </p>
              <button
                type="button"
                className="btn btn--secondary"
                style={{ marginTop: '20px' }}
                onClick={handleRequestDocuments}
              >
                Request documents
              </button>
            </div>

            <div className="col-6-12">
              <div className="spec-card">
                {content.documents.map((docName) => (
                  <div key={docName} className="spec-row spec-row--split">
                    <span style={{ fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                      <LockIcon size={15} />
                      <span>{docName}</span>
                    </span>
                    <span className="type-small text-steel">Available on request</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ice Section: Short Form */}
      <section id="supplier-inquiry-form" className="section--compact surface-ice">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-1-5">
              <h2>{content.formHeading}</h2>
              <p className="text-steel" style={{ marginTop: '12px' }}>
                {content.formSubhead}
              </p>
            </div>

            <div className="col-6-12">
              <div className="form-card" style={{ boxShadow: 'none' }}>
                <PartnerForm key={prefillMessage || 'default'} variant="suppliers" prefillMessage={prefillMessage} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
