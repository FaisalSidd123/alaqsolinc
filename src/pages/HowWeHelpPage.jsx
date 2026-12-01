import { useEffect, useRef, useState } from 'react';
import pagesData from '../content/pages.json';
import { CtaBand } from '../components/CtaBand';
import { CheckIcon } from '../components/Icons';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { SeoHead } from '../components/SeoHead';
import { loadGsap, prefersReducedMotion } from '../utils/motion';

export function HowWeHelpPage() {
  const content = pagesData.howWeHelp;
  const [activeId, setActiveId] = useState(content.services[0].id);
  const [hoverSvc, setHoverSvc] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const rootRef = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !rootRef.current) return;
      const reduced = prefersReducedMotion();

      ctx = gsap.context(() => {
        content.services.forEach((svc) => {
          const el = document.getElementById(svc.id);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 45%',
            end: 'bottom 45%',
            markers: false,
            onEnter: () => setActiveId(svc.id),
            onEnterBack: () => setActiveId(svc.id)
          });
        });

        if (!reduced) {
          gsap.utils.toArray('.hero-drift-photo').forEach((card, idx) => {
            gsap.to(card, {
              y: (idx - 1) * 42,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero-inner',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                markers: false
              }
            });
          });

          gsap.utils.toArray('.report-bar-grow').forEach((bar) => {
            gsap.fromTo(
              bar,
              { scaleY: 0.1 },
              {
                scaleY: 1,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: { trigger: bar.closest('.report-preview-box'), start: 'top 80%', once: true, markers: false }
              }
            );
          });
        }
      }, rootRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [content.services]);

  const scrollToService = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef}>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/how-we-help" />

      {/* Midnight Hero with 3 overlapping drifting photos */}
      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-1-6">
              <h1>{content.hero.headline}</h1>
              <p className="lead" style={{ marginTop: '20px' }}>
                {content.hero.subhead}
              </p>
            </div>

            <div className="col-7-12">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', alignItems: 'center' }}>
                {content.hero.photos.map((ph, idx) => (
                  <div
                    key={ph.base}
                    className="photo-frame hero-drift-photo"
                    style={{
                      aspectRatio: '3 / 4',
                      marginTop: idx === 1 ? '36px' : idx === 2 ? '-24px' : '0',
                      boxShadow: 'var(--shadow-float)'
                    }}
                  >
                    <ResponsivePicture
                      base={ph.base}
                      alt={ph.alt}
                      eager={idx === 0}
                      sizes="(max-width: 960px) 32vw, 18vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ice Section: Sticky Service Index + White Service Cards */}
      <section className="section surface-ice">
        <div className="container">
          <nav className="service-chips-mobile" aria-label="Service index">
            {content.services.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                onClick={(e) => scrollToService(e, svc.id)}
                className={`service-chip ${activeId === svc.id ? 'is-active' : ''}`}
              >
                {svc.title}
              </a>
            ))}
          </nav>

          <div className="service-index-grid">
            <aside
              className="service-index-nav"
              aria-label="Service index"
              onMouseMove={(e) => setCursorPos({ x: e.clientX + 24, y: e.clientY - 70 })}
              onMouseLeave={() => setHoverSvc(null)}
            >
              <ul>
                {content.services.map((svc) => (
                  <li key={svc.id} onMouseEnter={() => setHoverSvc(svc)}>
                    <a
                      href={`#${svc.id}`}
                      onClick={(e) => scrollToService(e, svc.id)}
                      className={activeId === svc.id ? 'is-active' : ''}
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Subtle desktop hover preview beside cursor */}
              {hoverSvc && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'fixed',
                    left: `${cursorPos.x}px`,
                    top: `${cursorPos.y}px`,
                    width: '180px',
                    aspectRatio: '4 / 3',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-float)',
                    pointerEvents: 'none',
                    zIndex: 60
                  }}
                >
                  <ResponsivePicture base={hoverSvc.image.base} alt="" sizes="180px" />
                </div>
              )}
            </aside>

            <div className="service-index-cards">
              {content.services.map((svc) => (
                <article key={svc.id} id={svc.id} className="service-white-card">
                  <h2>{svc.title}</h2>
                  <div style={{ marginTop: '18px' }}>
                    {svc.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {svc.reportPreview && (
                    <div
                      className="surface-ice report-preview-box"
                      style={{
                        borderRadius: '16px',
                        padding: '22px',
                        marginTop: '24px'
                      }}
                    >
                      <h3>{svc.reportPreview.heading}</h3>
                      <p className="type-small text-steel" style={{ marginTop: '6px' }}>
                        {svc.reportPreview.note}
                      </p>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                          gap: '14px',
                          marginTop: '16px'
                        }}
                      >
                        {svc.reportPreview.sections.map((sec, idx) => (
                          <div
                            key={sec.name}
                            style={{
                              background: 'var(--white)',
                              borderRadius: '12px',
                              padding: '14px'
                            }}
                          >
                            <div style={{ fontWeight: 500, fontSize: '0.9375rem' }}>{sec.name}</div>
                            <div className="type-small text-steel" style={{ marginTop: '4px' }}>
                              {sec.meta}
                            </div>
                            <div
                              style={{
                                marginTop: '12px',
                                display: 'flex',
                                alignItems: 'flex-end',
                                gap: '6px',
                                height: '48px'
                              }}
                              aria-hidden="true"
                            >
                              {[38, 62, 50, 78, 66, 88].map((h, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="report-bar-grow"
                                  style={{
                                    flex: 1,
                                    height: `${Math.max(24, (h + idx * 9) % 94)}%`,
                                    background:
                                      bIdx === 5 && idx % 2 === 0 ? 'var(--amber)' : 'var(--ice)',
                                    borderRadius: '3px',
                                    transformOrigin: 'bottom center'
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ position: 'relative', marginTop: '24px' }}>
                    <div className="photo-frame" style={{ aspectRatio: '16 / 10' }}>
                      <ResponsivePicture
                        base={svc.image.base}
                        alt={svc.image.alt}
                        sizes="(max-width: 960px) 100vw, 55vw"
                      />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '16px',
                        left: '16px',
                        background: 'var(--white)',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        boxShadow: 'var(--shadow-float)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '0.875rem'
                      }}
                    >
                      <span className="text-steel">{svc.uiLabel}:</span>
                      <span className="status-pill-green">
                        <CheckIcon size={12} />
                        <span>{svc.uiStatus}</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading={content.cta.heading}
        body={content.cta.body}
        primaryLabel={content.cta.primaryLabel}
        secondaryLabel={content.cta.secondaryLabel}
        secondaryTo={content.cta.secondaryTo}
      />
    </div>
  );
}
