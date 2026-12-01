import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { loadGsap, prefersReducedMotion } from '../utils/motion';
import { LOGO_ALAQ_LETTERS, LOGO_CALLIGRAPHY } from './LogoPaths';

const SESSION_KEY = 'alaq_intro_played_v2';
const SKIP_PATHS = ['/suppliers', '/thank-you', '/partner'];

function shouldSkipLoader(pathname) {
  if (typeof window === 'undefined') return true;
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (SKIP_PATHS.includes(normalized)) return true;
  try {
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') return true;
  } catch {
    // ignore storage limits
  }
  return false;
}

export function Loader({ onFinish }) {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState(() => {
    if (shouldSkipLoader(pathname)) return 'done';
    return prefersReducedMotion() ? 'reduced' : 'playing';
  });

  const rootRef = useRef(null);
  const strokeRef = useRef(null);
  const fillRef = useRef(null);
  const progressRef = useRef(null);
  const solutionRef = useRef(null);
  const topDoorRef = useRef(null);
  const bottomDoorRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    if (phase === 'done') {
      onFinish?.();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }

    if (phase === 'reduced') {
      const t = window.setTimeout(() => {
        setPhase('done');
        onFinish?.();
      }, 300);
      return () => window.clearTimeout(t);
    }

    let cancelled = false;
    let tl;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;

      const strokePath = strokeRef.current;
      const totalLen = strokePath?.getTotalLength ? strokePath.getTotalLength() : 900;
      if (strokePath) {
        gsap.set(strokePath, { strokeDasharray: totalLen, strokeDashoffset: totalLen });
      }
      gsap.set(fillRef.current, { opacity: 0 });
      const letterEls = rootRef.current.querySelectorAll('.loader-letter');
      gsap.set(letterEls, { y: '115%', opacity: 0 });
      gsap.set(solutionRef.current, { opacity: 0, letterSpacing: '0.6em' });
      gsap.set(progressRef.current, { scaleX: 0 });

      tl = gsap.timeline({
        onComplete: () => {
          setPhase('done');
          onFinish?.();
        }
      });

      // Step 2: Arabic calligraphy draws itself (0.6s) then fills white (0.2s)
      tl.to(strokePath, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 0)
        .to(fillRef.current, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 0.45)
        // Step 4: Amber progress bar fills across steps 2 & 3
        .to(progressRef.current, { scaleX: 1, duration: 1.25, ease: 'power2.inOut' }, 0.05)
        // Step 3: ALAQ letters rise with 60ms stagger (0.5s), Solution tightens spacing (0.4s)
        .to(
          letterEls,
          { y: '0%', opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' },
          0.42
        )
        .to(
          solutionRef.current,
          { opacity: 1, letterSpacing: '0.24em', duration: 0.4, ease: 'power3.out' },
          0.72
        )
        // Step 5: Doors split open like warehouse doors (0.6s, power4.inOut)
        .to(centerRef.current, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 1.26)
        .to(topDoorRef.current, { yPercent: -105, duration: 0.6, ease: 'power4.inOut' }, 1.32)
        .to(bottomDoorRef.current, { yPercent: 105, duration: 0.6, ease: 'power4.inOut' }, 1.32);
    });

    // Safety ceiling <= 2.0s so page never blocks
    const failSafe = window.setTimeout(() => {
      if (!cancelled) {
        setPhase('done');
        onFinish?.();
      }
    }, 2050);

    return () => {
      cancelled = true;
      window.clearTimeout(failSafe);
      tl?.kill();
    };
  }, [phase, onFinish]);

  if (phase === 'done') return null;

  if (phase === 'reduced') {
    return (
      <div
        className="loader-root"
        style={{
          backgroundColor: '#0A1A30',
          animation: 'loaderReducedFade 300ms ease forwards',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      >
        <img src="/brand/logo-white.svg" alt="" style={{ width: '140px', height: 'auto' }} />
        <style>{`@keyframes loaderReducedFade { from { opacity: 1; } to { opacity: 0; } }`}</style>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="loader-root" aria-hidden="true">
      <div ref={topDoorRef} className="loader-door loader-door--top">
        <div className="floor-grid-bg" />
      </div>
      <div ref={bottomDoorRef} className="loader-door loader-door--bottom">
        <div className="floor-grid-bg" />
      </div>

      <div ref={centerRef} className="loader-center">
        {/* Arabic calligraphy stroke draw -> fill */}
        <svg viewBox="106 8 124 106" width="96" height="82" fill="none" style={{ overflow: 'visible' }}>
          <path
            ref={strokeRef}
            d={LOGO_CALLIGRAPHY}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            ref={fillRef}
            d={LOGO_CALLIGRAPHY}
            fillRule="evenodd"
            clipRule="evenodd"
            fill="#FFFFFF"
          />
        </svg>

        {/* ALAQ rising letter by letter from mask */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '6px',
            height: '44px'
          }}
        >
          {LOGO_ALAQ_LETTERS.map((d, idx) => (
            <span key={idx} className="loader-wordmark-mask" style={{ height: '42px' }}>
              <svg
                className="loader-letter"
                viewBox={
                  idx === 0
                    ? '6 118 92 94'
                    : idx === 1
                    ? '98 118 60 94'
                    : idx === 2
                    ? '158 118 86 94'
                    : '240 118 86 96'
                }
                height="40"
                style={{ width: 'auto', display: 'block' }}
              >
                <path fillRule="evenodd" clipRule="evenodd" fill="#FFFFFF" d={d} />
              </svg>
            </span>
          ))}
        </div>

        {/* Solution tightening letter-spacing */}
        <div
          ref={solutionRef}
          style={{
            marginTop: '6px',
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '0.9375rem',
            color: 'rgba(255,255,255,0.92)',
            letterSpacing: '0.24em',
            paddingLeft: '0.24em'
          }}
        >
          Solution
        </div>

        {/* Thin Amber progress line */}
        <div className="loader-progress-track">
          <div ref={progressRef} className="loader-progress-fill" />
        </div>
      </div>
    </div>
  );
}
