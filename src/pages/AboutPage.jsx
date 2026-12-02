import { useEffect, useRef } from 'react';
import pagesData from '../content/pages.json';
import { CtaBand } from '../components/CtaBand';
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
          gsap.utils.toArray('.clip-reveal').forEach((wrap) => {
            const img = wrap.querySelector('img');
            gsap.from(wrap, {
              clipPath: 'inset(100% 0 0 0)',
              duration: 0.95,
              ease: 'expo.out',
              scrollTrigger: { trigger: wrap, start: 'top 84%', once: true, markers: false }
            });
            if (img) {
              gsap.from(img, {
                scale: 1.15,
                duration: 1.1,
                ease: 'expo.out',
                scrollTrigger: { trigger: wrap, start: 'top 84%', once: true, markers: false }
              });
            }
          });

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

          const stamp = rootRef.current.querySelector('.verified-stamp');
          const recordCard = rootRef.current.querySelector('.record-doc-card');
          if (stamp && recordCard) {
            gsap.fromTo(
              stamp,
              { scale: 1.6, opacity: 0, rotation: -12 },
              {
                scale: 1,
                opacity: 1,
                rotation: -4,
                duration: 0.4,
                ease: 'power3.in',
                scrollTrigger: { trigger: recordCard, start: 'top 75%', once: true, markers: false }
              }
            );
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

      {/* White Section: Founder Story (5/7 split) */}
      <section className="section surface-white">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-1-5">
              <div className="photo-frame clip-reveal" style={{ aspectRatio: '3 / 4' }}>
                <ResponsivePicture
                  base={content.founder.image.base}
                  alt={content.founder.image.alt}
                  sizes="(max-width: 960px) 100vw, 35vw"
                />
              </div>
              <div style={{ marginTop: '18px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.125rem' }}>
                  {content.founder.name}
                </div>
                <div className="type-small text-steel" style={{ marginTop: '4px' }}>
                  {content.founder.title}
                </div>
                <a
                  href={content.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link type-small"
                  style={{ marginTop: '10px' }}
                >
                  LinkedIn profile
                </a>
              </div>
            </div>

            <div className="col-6-12">
              {content.founder.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <blockquote
                className="surface-ice"
                style={{
                  margin: '36px 0 0',
                  padding: 'clamp(24px, 3vw, 36px)',
                  borderRadius: 'var(--radius-card)'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    lineHeight: 0.8,
                    color: 'var(--amber)',
                    marginBottom: '10px'
                  }}
                >
                  “
                </span>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
                    lineHeight: 1.3,
                    color: 'var(--navy-harbor)'
                  }}
                >
                  {content.founder.quote}
                </p>
              </blockquote>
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

      {/* Ice Section: Company Record Document Card */}
      <section className="section surface-ice">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-1-5">
              <h2>{content.record.heading}</h2>
              <p className="text-steel" style={{ marginTop: '12px' }}>
                Corporate identification for brand onboarding and distributor credit departments.
              </p>
            </div>

            <div className="col-6-12">
              <div className="spec-card record-doc-card" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px 12px', marginBottom: '12px' }}>
                  <span className="type-small text-steel">Registration summary</span>
                  <span className="stamp-badge stamp-badge--green verified-stamp">Verified details</span>
                </div>
                <dl style={{ margin: 0 }}>
                  {content.record.rows.map((row) => (
                    <div key={row.term} className="spec-row spec-row--wide">
                      <dt className="spec-row__term">{row.term}</dt>
                      <dd className="spec-row__val" style={{ margin: 0 }}>
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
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
