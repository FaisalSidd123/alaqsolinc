import { useEffect, useState } from 'react';
import policiesData from '../content/policies.json';
import { SeoHead } from '../components/SeoHead';

export function PolicyPage({ policyKey, path }) {
  const doc = policiesData[policyKey];
  const [activeSec, setActiveSec] = useState(doc.sections[0]?.id || '');

  useEffect(() => {
    const onScroll = () => {
      for (let i = doc.sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(doc.sections[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSec(doc.sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [doc.sections]);

  return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 16px)' }}>
      <SeoHead title={doc.seo.title} description={doc.seo.description} path={path} />

      <section className="section--compact surface-ice">
        <div className="container">
          <h1>{doc.title}</h1>
          <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <span className="type-small text-steel">Last updated: {doc.lastUpdated}</span>
            {doc.reviewNotice && (
              <span className="status-pill-amber">{doc.reviewNotice}</span>
            )}
          </div>
        </div>
      </section>

      <section className="section surface-white">
        <div className="container">
          <div className="policy-grid">
            <aside className="policy-toc" aria-label="Table of contents">
              <span className="type-small text-steel">Contents</span>
              <ul>
                {doc.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className={activeSec === sec.id ? 'is-active' : ''}
                      onClick={() => setActiveSec(sec.id)}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: activeSec === sec.id ? '12px' : '0px',
                          height: '2px',
                          background: 'var(--amber)',
                          transition: 'width 0.2s ease'
                        }}
                      />
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            <article className="policy-body">
              <p className="lead">{doc.intro}</p>

              {doc.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="policy-section">
                  <h2 className="type-h3" style={{ marginBottom: '14px' }}>
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
