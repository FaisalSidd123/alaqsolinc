import { useEffect, useRef } from 'react';
import pagesData from '../content/pages.json';
import { CtaBand } from '../components/CtaBand';
import { CartonIcon } from '../components/Icons';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { SeoHead } from '../components/SeoHead';
import { loadGsap, prefersReducedMotion } from '../utils/motion';

export function ProcessPage() {
  const content = pagesData.process;
  const rootRef = useRef(null);
  const trackWrapRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;
      if (prefersReducedMotion()) return;

      ctx = gsap.context(() => {
        const isDesktop = window.matchMedia('(min-width: 961px)').matches;
        if (isDesktop && trackWrapRef.current && trackRef.current) {
          const track = trackRef.current;
          const containerW = trackWrapRef.current.querySelector('.container').clientWidth;
          const travel = Math.max(0, track.scrollWidth - containerW + 32);

          if (travel > 40) {
            const fill = trackWrapRef.current.querySelector('.process-progress-fill');
            const carton = trackWrapRef.current.querySelector('.process-carton-travel');
            const dots = gsap.utils.toArray('.process-dot');

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: trackWrapRef.current,
                start: 'top 12%',
                end: () => `+=${travel + 240}`,
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                markers: false,
                onUpdate: (self) => {
                  const p = self.progress;
                  dots.forEach((dot, i) => {
                    dot.classList.toggle('is-lit', p >= i / Math.max(1, dots.length - 1) - 0.04);
                  });
                }
              }
            });

            tl.to(track, { x: -travel, ease: 'none' }, 0)
              .to(fill, { scaleX: 1, ease: 'none' }, 0)
              .to(carton, { left: 'calc(100% - 34px)', ease: 'none' }, 0);
          }
        }
      }, rootRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/process" />

      {/* Midnight Hero */}
      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '780px' }}>
            <h1>{content.hero.headline}</h1>
            <p className="lead" style={{ marginTop: '20px' }}>
              {content.hero.subhead}
            </p>
          </div>
        </div>
      </section>

      {/* Ice Inset Panel Horizontal Track */}
      <section className="section surface-white" style={{ paddingBlock: 'clamp(40px, 5vw, 72px)' }}>
        <div ref={trackWrapRef} className="surface-ice inset-panel process-panel-wrap">
          <div className="container">
            <div className="process-progress-bar" aria-hidden="true">
              <div className="process-progress-fill" />
              <div className="process-dots">
                {content.stations.map((st) => (
                  <span key={st.step} className="process-dot" />
                ))}
              </div>
              <div className="process-carton-travel">
                <CartonIcon size={16} />
              </div>
            </div>

            <div ref={trackRef} className="process-cards-track">
              {content.stations.map((st) => (
                <article
                  key={st.step}
                  className="station-card"
                  style={{ width: 'min(64vw, 760px)', alignItems: 'start' }}
                >
                  <div>
                    <span className="station-num-outline">{st.step}</span>
                    <h3>{st.title}</h3>
                    <p className="text-steel" style={{ marginTop: '10px' }}>
                      {st.description}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                        gap: '14px',
                        marginTop: '18px',
                        paddingTop: '16px',
                        borderTop: '1px solid var(--line-light)'
                      }}
                    >
                      <div>
                        <div className="type-small text-steel">What you do</div>
                        <p style={{ marginTop: '4px', fontSize: '0.9rem', marginBottom: 0 }}>
                          {st.youDo}
                        </p>
                      </div>
                      <div>
                        <div className="type-small text-steel">What we do</div>
                        <p style={{ marginTop: '4px', fontSize: '0.9rem', marginBottom: 0 }}>
                          {st.weDo}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="photo-frame station-visual">
                    <ResponsivePicture
                      base={st.image.base}
                      alt={st.image.alt}
                      sizes="(max-width: 960px) 100vw, 30vw"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Two side-by-side cards */}
      <section className="section surface-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid-12">
            <div className="col-1-6 surface-ice" style={{ borderRadius: 'var(--radius-card)', padding: 'clamp(24px, 3vw, 40px)' }}>
              <h2>{content.splitList.needFromYou.heading}</h2>
              <ul className="checklist-rows">
                {content.splitList.needFromYou.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="col-7-12 surface-ice" style={{ borderRadius: 'var(--radius-card)', padding: 'clamp(24px, 3vw, 40px)' }}>
              <h2>{content.splitList.getFromUs.heading}</h2>
              <ul className="checklist-rows">
                {content.splitList.getFromUs.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading={content.cta.heading}
        body={content.cta.body}
        primaryLabel={content.cta.primaryLabel}
        secondaryLabel={content.cta.secondaryLabel}
        secondaryHref={content.cta.secondaryHref}
      />
    </div>
  );
}
