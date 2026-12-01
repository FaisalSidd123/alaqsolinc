import pagesData from '../content/pages.json';
import { CheckIcon } from '../components/Icons';
import { PartnerForm } from '../components/PartnerForm';
import { SeoHead } from '../components/SeoHead';

export function PartnerPage() {
  const content = pagesData.partner;

  return (
    <div>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/partner" />

      <section className="hero-inner surface-midnight" style={{ paddingBottom: '156px' }}>
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '760px' }}>
            <h1>{content.headline}</h1>
            <p className="lead" style={{ marginTop: '16px' }}>
              {content.subhead}
            </p>
          </div>
        </div>
      </section>

      <section className="surface-ice" style={{ paddingBottom: 'clamp(64px, 8vw, 112px)' }}>
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-1-8" style={{ marginTop: '-116px', position: 'relative', zIndex: 5 }}>
              <div className="form-card">
                <PartnerForm variant="full" />
              </div>
            </div>

            <aside
              className="col-9-12 surface-midnight"
              style={{
                marginTop: '-116px',
                borderRadius: 'var(--radius-card)',
                padding: '28px',
                boxShadow: 'var(--shadow-float)',
                position: 'sticky',
                top: 'calc(var(--header-height) + 28px)',
                zIndex: 4
              }}
              aria-label="Partner expectations"
            >
              <h3>{content.expectationsTitle}</h3>
              <ul className="checklist-rows">
                {content.expectations.map((item) => (
                  <li key={item} style={{ color: 'rgba(255,255,255,0.9)' }}>
                    <span style={{ color: 'var(--amber)', marginTop: '3px', flexShrink: 0 }}>
                      <CheckIcon size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
