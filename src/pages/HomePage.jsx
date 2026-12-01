import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import pagesData from '../content/pages.json';
import siteConfig from '../content/site.json';
import { BarcodeGraphic, CartonIcon, CheckIcon, ProofIcon } from '../components/Icons';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { SeoHead } from '../components/SeoHead';
import { attachMagneticEffect, loadGsap, prefersReducedMotion } from '../utils/motion';

export function HomePage({ loaderDone }) {
  const content = pagesData.home;
  const rootRef = useRef(null);
  const heroPrimaryBtnRef = useRef(null);
  const ctaPrimaryBtnRef = useRef(null);

  useEffect(() => {
    const d1 = attachMagneticEffect(heroPrimaryBtnRef.current, 6);
    const d2 = attachMagneticEffect(ctaPrimaryBtnRef.current, 6);
    return () => {
      d1();
      d2();
    };
  }, []);

  useEffect(() => {
    if (!loaderDone) return;
    let ctx;
    let cancelled = false;

    const setup = async () => {
      await document.fonts?.ready;
      const { gsap, ScrollTrigger, SplitText } = await loadGsap();
      if (cancelled || !rootRef.current) return;

      const reduced = prefersReducedMotion();
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

      ctx = gsap.context(() => {
        // ---------------------------------------------
        // 7.1 HERO LOAD ANIMATION
        // ---------------------------------------------
        const heroH1 = rootRef.current.querySelector('.hero-h1');
        const heroLead = rootRef.current.querySelector('.hero-lead');
        const heroBtns = rootRef.current.querySelector('.hero-btns');
        const heroFacts = rootRef.current.querySelector('.hero-facts');
        const heroFrame = rootRef.current.querySelector('.hero-frame-wrap');
        const heroLabel = rootRef.current.querySelector('.hero-label-card');
        const heroScan = rootRef.current.querySelector('.hero-label-card__scan');
        const labelRows = rootRef.current.querySelectorAll('.hero-label-card__row');

        if (reduced) {
          gsap.fromTo(
            [heroH1, heroLead, heroBtns, heroFacts, heroFrame, heroLabel],
            { opacity: 0 },
            { opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
          );
        } else {
          const splitH1 = new SplitText(heroH1, { type: 'lines', mask: 'lines' });
          const loadTl = gsap.timeline();

          loadTl
            .from(splitH1.lines, {
              yPercent: 110,
              duration: 0.85,
              stagger: 0.09,
              ease: 'power3.out'
            })
            .from([heroLead, heroBtns, heroFacts], {
              y: 32,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out'
            }, 0.22)
            .from(heroFrame, {
              clipPath: 'inset(100% 0 0 0)',
              duration: 0.95,
              ease: 'expo.out'
            }, 0.15)
            .from(heroFrame.querySelector('img'), {
              scale: 1.12,
              duration: 1.15,
              ease: 'expo.out'
            }, 0.15)
            .from(heroLabel, {
              x: -64,
              rotation: -4,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out'
            }, 0.42)
            .fromTo(
              heroScan,
              { opacity: 0.95, y: 0 },
              { opacity: 0, y: 220, duration: 0.75, ease: 'power2.inOut' },
              0.68
            )
            .from(labelRows, {
              opacity: 0.2,
              x: -10,
              stagger: 0.07,
              duration: 0.35,
              ease: 'power2.out'
            }, 0.68);
        }

        // ---------------------------------------------
        // 7.1 HERO SCROLL PIN: APERTURE ZOOM (Desktop)
        // ---------------------------------------------
        if (!reduced && isDesktop) {
          const heroPin = rootRef.current.querySelector('.hero-pin-section');
          const heroLeft = rootRef.current.querySelector('.hero-left');
          const fsLayer = rootRef.current.querySelector('.hero-fullscreen-layer');
          const fsInner = fsLayer.querySelector('.hero-frame-layers');
          const midLayer = fsLayer.querySelector('.hero-frame-layer--mid');
          const cartonLayer = fsLayer.querySelector('.hero-frame-layer--carton');
          const zoomCaption = rootRef.current.querySelector('.hero-zoom-caption');
          const fbaChip = rootRef.current.querySelector('.hero-fba-chip');

          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroPin,
              start: 'top top',
              end: '+=185%',
              scrub: 0.7,
              pin: true,
              anticipatePin: 1,
              markers: false
            }
          });

          // Cross-fade into full-bleed aperture expansion from right column coords
          scrollTl
            .to([heroLeft, fbaChip], { x: -80, opacity: 0, duration: 0.25, ease: 'none' }, 0)
            .to(heroFrame, { opacity: 0, duration: 0.15, ease: 'none' }, 0.08)
            .fromTo(
              fsLayer,
              { opacity: 0, clipPath: 'inset(12% 5% 14% 50% round 20px)' },
              { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.42, ease: 'none' },
              0.05
            )
            .to(fsInner, { scale: 1.45, duration: 0.45, ease: 'none' }, 0.12)
            .to(midLayer, { opacity: 1, duration: 0.25, ease: 'none' }, 0.24)
            .to(fsInner, { scale: 1.8, duration: 0.45, ease: 'none' }, 0.45)
            .to(cartonLayer, { opacity: 1, duration: 0.28, ease: 'none' }, 0.46)
            .to(heroLabel, {
              x: () => {
                const r = heroLabel.getBoundingClientRect();
                return window.innerWidth / 2 - (r.left + r.width / 2);
              },
              y: () => {
                const r = heroLabel.getBoundingClientRect();
                return window.innerHeight / 2 - (r.top + r.height / 2) - 24;
              },
              scale: 1.08,
              duration: 0.45,
              ease: 'none'
            }, 0.35)
            .fromTo(
              heroScan,
              { opacity: 1, y: 0 },
              { opacity: 0, y: 230, duration: 0.22, ease: 'none' },
              0.72
            )
            .to(zoomCaption, { opacity: 1, y: -12, duration: 0.2, ease: 'none' }, 0.76);
        }

        // ---------------------------------------------
        // 7.2 PACKING TAPE MARQUEE + SCROLL VELOCITY BOOST
        // ---------------------------------------------
        if (!reduced) {
          const trackAmber = rootRef.current.querySelector('.tape-strip--amber .tape-track');
          const trackNavy = rootRef.current.querySelector('.tape-strip--midnight .tape-track');

          const tA = gsap.to(trackAmber, {
            xPercent: -50,
            repeat: -1,
            duration: 28,
            ease: 'none'
          });
          const tN = gsap.fromTo(
            trackNavy,
            { xPercent: -50 },
            { xPercent: 0, repeat: -1, duration: 32, ease: 'none' }
          );

          ScrollTrigger.create({
            trigger: '.tape-band',
            start: 'top bottom',
            end: 'bottom top',
            markers: false,
            onUpdate: (self) => {
              const boost = Math.min(4.5, 1 + Math.abs(self.getVelocity()) / 420);
              gsap.to([tA, tN], {
                timeScale: boost,
                duration: 0.25,
                overwrite: 'auto',
                onComplete: () => gsap.to([tA, tN], { timeScale: 1, duration: 0.8 })
              });
            }
          });
        }

        // ---------------------------------------------
        // 7.3 STACKED CARDS (What Brands Get)
        // ---------------------------------------------
        const cards = gsap.utils.toArray('.brand-card');
        if (!reduced && isDesktop && cards.length > 0) {
          cards.forEach((card, i) => {
            if (i < cards.length - 1) {
              ScrollTrigger.create({
                trigger: card,
                start: 'top 15%',
                endTrigger: cards[cards.length - 1],
                end: 'top 15%',
                pin: true,
                pinSpacing: false,
                markers: false
              });

              gsap.to(card, {
                scale: 0.94,
                filter: 'brightness(0.92)',
                ease: 'none',
                scrollTrigger: {
                  trigger: cards[i + 1],
                  start: 'top 80%',
                  end: 'top 15%',
                  scrub: true,
                  markers: false
                }
              });
            }
          });
        } else if (!reduced && cards.length > 0) {
          cards.forEach((card) => {
            gsap.from(card, {
              y: 50,
              opacity: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 86%', once: true, markers: false }
            });
          });
        }

        // Listing "After" sliding over "Before"
        const afterLayer = rootRef.current.querySelector('.listing-after-layer');
        if (!reduced && afterLayer) {
          gsap.from(afterLayer, {
            xPercent: 95,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: afterLayer.closest('.brand-card'), start: 'top 72%', once: true, markers: false }
          });
        }

        // Stock bar fill animation
        const stockBar = rootRef.current.querySelector('.fba-stock-fill');
        if (!reduced && stockBar) {
          gsap.fromTo(
            stockBar,
            { scaleX: 0.15 },
            {
              scaleX: 1,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: { trigger: stockBar.closest('.brand-card'), start: 'top 72%', once: true, markers: false }
            }
          );
        }

        // ---------------------------------------------
        // 7.4 WHY BRANDS WORK WITH US: INK FILL + STAMPS
        // ---------------------------------------------
        const statementEl = rootRef.current.querySelector('.ink-statement-dark');
        const invoiceCard = rootRef.current.querySelector('.invoice-card');
        const stamps = gsap.utils.toArray('.stamp-badge');
        const proofCards = gsap.utils.toArray('.proof-card');

        if (!reduced && statementEl) {
          const splitWords = new SplitText(statementEl, { type: 'words' });
          gsap.to(splitWords.words, {
            color: '#FFFFFF',
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: statementEl,
              start: 'top 78%',
              end: 'bottom 42%',
              scrub: true,
              markers: false
            }
          });
        }

        if (!reduced && stamps.length > 0 && invoiceCard) {
          const stampTl = gsap.timeline({
            scrollTrigger: {
              trigger: invoiceCard,
              start: 'top 76%',
              once: true,
              markers: false
            }
          });
          stamps.forEach((st, idx) => {
            stampTl
              .fromTo(
                st,
                { scale: 1.55, opacity: 0, rotation: idx % 2 === 0 ? -12 : 10 },
                { scale: 1, opacity: 1, rotation: idx % 2 === 0 ? -4 : 3, duration: 0.28, ease: 'power3.in' },
                idx * 0.22
              )
              .to(invoiceCard, { x: 4, y: 2, duration: 0.04, yoyo: true, repeat: 3 }, idx * 0.22 + 0.2);
          });
        }

        if (!reduced && proofCards.length > 0) {
          gsap.from(proofCards, {
            y: 48,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.proof-cards-grid', start: 'top 82%', once: true, markers: false }
          });
        }

        // ---------------------------------------------
        // 7.5 HOW IT WORKS: HORIZONTAL TRACK (Desktop) / VERTICAL (Mobile)
        // ---------------------------------------------
        const processWrap = rootRef.current.querySelector('.process-panel-wrap');
        const processTrack = rootRef.current.querySelector('.process-cards-track');
        const processFill = rootRef.current.querySelector('.process-progress-fill');
        const processCarton = rootRef.current.querySelector('.process-carton-travel');
        const processDots = gsap.utils.toArray('.process-dot');

        if (!reduced && isDesktop && processWrap && processTrack) {
          const containerW = processWrap.querySelector('.container').clientWidth;
          const travel = Math.max(0, processTrack.scrollWidth - containerW + 32);

          if (travel > 40) {
            const pTl = gsap.timeline({
              scrollTrigger: {
                trigger: processWrap,
                start: 'top 12%',
                end: () => `+=${travel + 240}`,
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                markers: false,
                onUpdate: (self) => {
                  const p = self.progress;
                  processDots.forEach((dot, i) => {
                    dot.classList.toggle('is-lit', p >= i / Math.max(1, processDots.length - 1) - 0.04);
                  });
                }
              }
            });

            pTl
              .to(processTrack, { x: -travel, ease: 'none' }, 0)
              .to(processFill, { scaleX: 1, ease: 'none' }, 0)
              .to(processCarton, { left: 'calc(100% - 34px)', ease: 'none' }, 0);
          }
        } else if (!reduced && !isDesktop) {
          gsap.utils.toArray('.station-card').forEach((card) => {
            gsap.from(card, {
              x: 40,
              opacity: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 85%', once: true, markers: false }
            });
          });
        }

        // ---------------------------------------------
        // 7.6 FINAL CTA: EXPANDING PANEL
        // ---------------------------------------------
        const finalPanel = rootRef.current.querySelector('.final-cta-panel');
        const finalBg = rootRef.current.querySelector('.final-cta-panel__bg');
        const finalH2 = rootRef.current.querySelector('.final-cta-h2');

        if (!reduced && finalPanel && finalBg) {
          gsap.fromTo(
            finalPanel,
            { clipPath: 'inset(0% 8% 0% 8% round 32px)', marginInline: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: finalPanel,
                start: 'top 85%',
                end: 'top 25%',
                scrub: true,
                markers: false
              }
            }
          );

          gsap.fromTo(
            finalBg,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: finalPanel,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: true,
                markers: false
              }
            }
          );

          if (finalH2) {
            const splitCta = new SplitText(finalH2, { type: 'words' });
            gsap.from(splitCta.words, {
              y: 36,
              opacity: 0,
              stagger: 0.06,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: finalPanel, start: 'top 70%', once: true, markers: false }
            });
          }
        }

        // Subtle photo parallax inside framed cards
        if (!reduced) {
          gsap.utils.toArray('.parallax-img').forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: isDesktop ? -6 : -3, scale: 1.12 },
              {
                yPercent: isDesktop ? 6 : 3,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.closest('.photo-frame'),
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  markers: false
                }
              }
            );
          });
        }
      }, rootRef);

      ScrollTrigger.refresh();
    };

    setup();

    const onLoadRefresh = () => {
      loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    };
    window.addEventListener('load', onLoadRefresh);

    return () => {
      cancelled = true;
      window.removeEventListener('load', onLoadRefresh);
      ctx?.revert();
    };
  }, [loaderDone]);

  const scrollToProcess = (e) => {
    e.preventDefault();
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/" />

      {/* 7.1 HERO: APERTURE ZOOM */}
      <section className="hero-pin-section surface-midnight" aria-label="Introduction">
        <div className="floor-grid-bg" />

        {/* Fullscreen expansion layer for desktop scroll zoom */}
        <div className="hero-fullscreen-layer" aria-hidden="true">
          <div className="hero-frame-layers">
            <div className="hero-frame-layer hero-frame-layer--wide">
              <ResponsivePicture base={content.hero.images.wide.base} alt="" sizes="100vw" />
            </div>
            <div className="hero-frame-layer hero-frame-layer--mid">
              <ResponsivePicture base={content.hero.images.mid.base} alt="" sizes="100vw" />
            </div>
            <div className="hero-frame-layer hero-frame-layer--carton">
              <ResponsivePicture base={content.hero.images.carton.base} alt="" sizes="100vw" />
            </div>
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 26, 48, 0.35)' }} />
        </div>

        <p className="hero-zoom-caption" aria-hidden="true">
          {content.hero.zoomCaption}
        </p>

        <div className="hero-stage">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-left">
                <h1 className="hero-h1">{content.hero.headline}</h1>
                <p className="lead hero-lead">{content.hero.subhead}</p>

                <div className="btn-group hero-btns">
                  <Link ref={heroPrimaryBtnRef} to={content.hero.primaryCta.to} className="btn btn--primary">
                    {content.hero.primaryCta.label}
                  </Link>
                  <a
                    href={content.hero.secondaryCta.to}
                    onClick={scrollToProcess}
                    className="btn btn--secondary-dark"
                  >
                    {content.hero.secondaryCta.label}
                  </a>
                </div>

                <ul className="hero-facts">
                  {content.hero.facts.map((fact) => (
                    <li key={fact}>
                      <CheckIcon size={16} />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hero-right">
                <div className="hero-frame-wrap">
                  <ResponsivePicture
                    base={content.hero.images.wide.base}
                    alt={content.hero.images.wide.alt}
                    eager
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    className="hero-frame-layer"
                  />
                  <div className="hero-fba-chip">
                    <CartonIcon size={15} />
                    <span>{content.hero.fbaChip}</span>
                  </div>
                </div>

                {/* Floating Shipping Label Card */}
                <div className="hero-label-card">
                  <div className="hero-label-card__scan" aria-hidden="true" />
                  <div className="hero-label-card__head">
                    <img src="/brand/logo-navy.svg" alt="Alaq Solution" style={{ height: '30px', width: 'auto' }} />
                    <BarcodeGraphic />
                  </div>
                  <ul className="hero-label-card__rows">
                    {content.hero.shippingLabel.fields.map((f) => (
                      <li key={f.label} className="hero-label-card__row">
                        <span style={{ color: 'var(--verified-green)', display: 'inline-flex' }}>
                          <CheckIcon size={15} />
                        </span>
                        <span className="hero-label-card__key">{f.label}:</span>
                        <span className="hero-label-card__val">{f.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7.2 PACKING TAPE BAND */}
      <div className="tape-band" aria-hidden="true">
        <div className="tape-strip tape-strip--midnight">
          <div className="tape-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="tape-item">
                {content.tapeItems.map((txt, idx) => (
                  <span key={`${dup}-${idx}`} className="tape-item">
                    <span>{txt}</span>
                    <img src="/brand/logo-mark-white.svg" alt="" style={{ height: '18px', width: 'auto', opacity: 0.75 }} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="tape-strip tape-strip--amber">
          <div className="tape-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="tape-item">
                {content.tapeItems.map((txt, idx) => (
                  <span key={`${dup}-${idx}`} className="tape-item">
                    <span>{txt}</span>
                    <img src="/brand/logo-mark-navy.svg" alt="" style={{ height: '18px', width: 'auto' }} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7.3 WHAT BRANDS GET: STACKED CARDS (White) */}
      <section className="section surface-white" aria-labelledby="what-brands-get-heading">
        <div className="container">
          <div className="stacked-cards-intro">
            <h2 id="what-brands-get-heading">{content.whatBrandsGet.heading}</h2>
            <p className="lead" style={{ marginTop: '14px' }}>
              {content.whatBrandsGet.intro}
            </p>
          </div>

          <div className="stacked-cards-list">
            {content.whatBrandsGet.panels.map((panel, idx) => (
              <article key={panel.id} className="brand-card">
                <div className="brand-card__content">
                  <h3>{panel.title}</h3>
                  <p>{panel.body}</p>
                  <Link to={`/how-we-help#${panel.serviceId}`} className="text-link">
                    {panel.linkLabel}
                  </Link>
                </div>

                <div className="brand-card__visual">
                  {idx === 1 ? (
                    /* Card 2: Before / After Listing Comparison */
                    <div className="listing-compare">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="type-small text-steel">Before</span>
                        <span className="type-small text-steel">Unoptimized listing</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: '16px', alignItems: 'center' }}>
                        <div style={{ aspectRatio: '1/1', background: 'var(--ice)', borderRadius: '10px' }} />
                        <div>
                          <div className="invoice-skeleton-line" style={{ width: '88%' }} />
                          <div className="invoice-skeleton-line" style={{ width: '65%' }} />
                          <div className="invoice-skeleton-line" style={{ width: '74%', marginBottom: 0 }} />
                        </div>
                      </div>
                      <div className="type-small text-steel">Missing A+ Content &amp; suppressed attributes</div>

                      <div className="listing-after-layer">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span className="status-pill-green">
                            <CheckIcon size={13} />
                            <span>After</span>
                          </span>
                          <span className="type-small text-steel">Brand-approved listing</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '112px 1fr', gap: '16px', alignItems: 'center' }}>
                          <div className="photo-frame" style={{ aspectRatio: '1/1', borderRadius: '12px' }}>
                            <ResponsivePicture base={panel.image.base} alt={panel.image.alt} sizes="200px" />
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>
                              Verified title, specs &amp; imagery
                            </div>
                            <p className="type-small text-steel" style={{ margin: 0 }}>
                              A+ modules, mobile-ready bullets &amp; accurate catalog attributes.
                            </p>
                          </div>
                        </div>
                        <div className="type-small" style={{ color: 'var(--navy-harbor)' }}>
                          Conversion-ready across Amazon.com &amp; Amazon.ca
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="photo-frame brand-card__photo">
                        <ResponsivePicture
                          base={panel.image.base}
                          alt={panel.image.alt}
                          sizes="(max-width: 960px) 100vw, 48vw"
                          className="parallax-img"
                        />
                      </div>

                      {idx === 0 && (
                        <div className="ui-overlay-chip">
                          <div className="type-small text-steel" style={{ marginBottom: '6px' }}>
                            Price monitor
                          </div>
                          <div className="ui-status-row">
                            <span>Amazon.com</span>
                            <span className="status-pill-green">
                              <CheckIcon size={12} />
                              <span>At or above MAP</span>
                            </span>
                          </div>
                          <div className="ui-status-row">
                            <span>Amazon.ca</span>
                            <span className="status-pill-green">
                              <CheckIcon size={12} />
                              <span>At or above MAP</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {idx === 2 && (
                        <div className="ui-overlay-chip">
                          <div className="type-small text-steel" style={{ marginBottom: '6px' }}>
                            Seller watch
                          </div>
                          <div className="ui-status-row">
                            <span>Brand direct</span>
                            <span className="status-pill-green">Authorized</span>
                          </div>
                          <div className="ui-status-row">
                            <span>Alaq Solution Inc.</span>
                            <span className="status-pill-green">Authorized</span>
                          </div>
                          <div className="ui-status-row">
                            <span>Unverified third-party</span>
                            <span className="status-pill-amber">Unauthorized offer reported</span>
                          </div>
                        </div>
                      )}

                      {idx === 3 && (
                        <div className="ui-overlay-chip">
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span className="type-small text-steel">Fulfillment status</span>
                            <span className="status-pill-green">
                              <CheckIcon size={12} />
                              <span>In stock at FBA</span>
                            </span>
                          </div>
                          <div style={{ height: '8px', background: 'var(--ice)', borderRadius: '999px', overflow: 'hidden' }}>
                            <div
                              className="fba-stock-fill"
                              style={{
                                height: '100%',
                                width: '100%',
                                background: 'var(--verified-green)',
                                transformOrigin: 'left center'
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7.4 WHY BRANDS WORK WITH US: STATEMENT & INVOICE STAMPS (Midnight) */}
      <section className="section surface-midnight" aria-label="Why brands work with us">
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-1-7">
              <p className="ink-statement-dark">{content.whyBrandsWork.statement}</p>
            </div>

            <div className="col-8-12">
              <div className="invoice-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <span className="type-small text-steel">Commercial invoice record</span>
                  <img src="/brand/logo-navy.svg" alt="" style={{ height: '24px', width: 'auto' }} />
                </div>
                <div className="invoice-skeleton-line" style={{ width: '78%' }} />
                <div className="invoice-skeleton-line" style={{ width: '92%' }} />
                <div className="invoice-skeleton-line" style={{ width: '64%' }} />
                <div className="invoice-skeleton-line" style={{ width: '84%', marginBottom: '22px' }} />

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <span className="stamp-badge stamp-badge--green">{content.whyBrandsWork.stamps[0]}</span>
                  <span className="stamp-badge stamp-badge--amber">{content.whyBrandsWork.stamps[1]}</span>
                  <span className="stamp-badge stamp-badge--green">{content.whyBrandsWork.stamps[2]}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="proof-cards-grid">
            {content.whyBrandsWork.points.map((pt) => (
              <div key={pt.title} className="proof-card">
                <span className="proof-card__icon">
                  <ProofIcon name={pt.icon} size={20} />
                </span>
                <h3>{pt.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.96875rem', margin: 0 }}>
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.5 HOW IT WORKS: HORIZONTAL TRACK (Ice Inset Panel) */}
      <section id="how-it-works" className="section surface-white" style={{ paddingBlock: 'clamp(48px, 6vw, 80px)' }}>
        <div className="surface-ice inset-panel process-panel-wrap">
          <div className="container">
            <div className="process-header">
              <h2>{content.processPreview.heading}</h2>
              <Link to="/process" className="text-link">
                {content.processPreview.linkLabel}
              </Link>
            </div>

            <div className="process-progress-bar" aria-hidden="true">
              <div className="process-progress-fill" />
              <div className="process-dots">
                {content.processPreview.stations.map((st) => (
                  <span key={st.number} className="process-dot" />
                ))}
              </div>
              <div className="process-carton-travel">
                <CartonIcon size={16} />
              </div>
            </div>

            <div className="process-cards-track">
              {content.processPreview.stations.map((st) => (
                <article key={st.number} className="station-card">
                  <div>
                    <span className="station-num-outline">{st.number}</span>
                    <h3>{st.title}</h3>
                    <p className="text-steel" style={{ marginTop: '10px', marginBottom: 0 }}>
                      {st.summary}
                    </p>
                  </div>
                  <div className="photo-frame station-visual">
                    <ResponsivePicture
                      base={st.image.base}
                      alt={st.image.alt}
                      sizes="(max-width: 960px) 100vw, 28vw"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7.6 FINAL CTA: EXPANDING DUSK LOADING DOCK PANEL */}
      <section className="final-cta-wrap" aria-label="Partner inquiry call to action">
        <div className="final-cta-panel">
          <div className="final-cta-panel__bg" aria-hidden="true">
            <ResponsivePicture base={content.finalCta.image.base} alt="" sizes="100vw" />
          </div>
          <div className="final-cta-panel__scrim" aria-hidden="true" />
          <div className="container final-cta-panel__body">
            <div className="final-cta-panel__inner">
              <h2 className="final-cta-h2">{content.finalCta.heading}</h2>
              <p className="lead" style={{ marginTop: '18px', color: 'rgba(255,255,255,0.86)' }}>
                {content.finalCta.body}
              </p>
              <div className="btn-group" style={{ marginTop: '28px' }}>
                <Link ref={ctaPrimaryBtnRef} to="/partner" className="btn btn--primary">
                  {content.finalCta.primaryLabel}
                </Link>
                <a
                  href={`mailto:${siteConfig.company.emails.partners}`}
                  className="btn btn--secondary-dark"
                >
                  {content.finalCta.secondaryPrefix} {siteConfig.company.emails.partners}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
