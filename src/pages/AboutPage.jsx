import { useEffect, useRef } from 'react';
import pagesData from '../content/pages.json';
import { CtaBand } from '../components/CtaBand';
import { CheckIcon } from '../components/Icons';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { SeoHead } from '../components/SeoHead';
import { loadGsap, prefersReducedMotion } from '../utils/motion';

export function AboutPage() {
  const content = pagesData.about;
  const rootRef = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap, SplitText }) => {
      if (cancelled || !rootRef.current) return;
      const reduced = prefersReducedMotion();

      ctx = gsap.context(() => {
        if (!reduced) {
          const missionEl = rootRef.current.querySelector('.about-mission-ink');
          if (missionEl) {
            const split = new SplitText(missionEl, { type: 'words' });
            gsap.to(split.words, {
              color: '#FFFFFF',
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: missionEl,
                start: 'top 78%',
                end: 'bottom 45%',
                scrub: true,
                markers: false
              }
            });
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
      <SeoHead title={content.seo.title} description={content.seo.description} path="/about" />

      {/* Midnight Hero */}
      <section className="hero-inner surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-1-6">
              <h1>{content.hero.headline}</h1>
              <p className="lead" style={{ marginTop: '20px' }}>
                {content.hero.intro}
              </p>
            </div>

            <div className="col-7-12" style={{ position: 'relative' }}>
              <div className="photo-frame" style={{ aspectRatio: '16 / 10' }}>
                <ResponsivePicture
                  base={content.hero.image.base}
                  alt={content.hero.image.alt}
                  eager
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              </div>
              <div
                style={{
                  marginTop: '-34px',
                  marginLeft: '20px',
                  position: 'relative',
                  zIndex: 3,
                  display: 'inline-flex',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}
              >
                <span
                  style={{
                    background: 'var(--white)',
                    color: 'var(--navy-harbor)',
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-control)',
                    boxShadow: 'var(--shadow-float)',
                    fontSize: '0.875rem',
                    fontWeight: 500
                  }}
                >
                  {content.hero.chipLocation}
                </span>
                <span
                  style={{
                    background: 'var(--amber-wash)',
                    color: 'var(--midnight)',
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-control)',
                    boxShadow: 'var(--shadow-float)',
                    fontSize: '0.875rem',
                    fontWeight: 500
                  }}
                >
                  {content.hero.chipMarket}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White Section: What We Do */}
      <section className="section surface-white">
        <div className="container">
          <div className="grid-12">
            <div className="col-1-5">
              <h2>{content.whatWeDo.heading}</h2>
            </div>
            <div className="col-6-12">
              <ul className="checklist-rows" style={{ marginTop: 0 }}>
                {content.whatWeDo.items.map((item) => (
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

      {/* Midnight Section: Mission Ink-Fill */}
      <section className="section surface-midnight">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p
            className="ink-statement-dark about-mission-ink"
            style={{ marginInline: 'auto', textAlign: 'center', maxWidth: '34ch' }}
          >
            {content.mission.statement}
          </p>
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
