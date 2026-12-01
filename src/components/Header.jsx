import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import siteConfig from '../content/site.json';
import { attachMagneticEffect } from '../utils/motion';
import { CloseIcon, MenuIcon } from './Icons';

export function Header() {
  const { pathname } = useLocation();
  const [scrollState, setScrollState] = useState({ scrolled: false, hidden: false });
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const lastYRef = useRef(0);
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const ctaRef = useRef(null);

  const menuOpen = menuOpenPath === pathname;

  useEffect(() => {
    const detach = attachMagneticEffect(ctaRef.current, 6);
    return detach;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      const y = window.scrollY;
      const scrolled = y > 80;

      let hidden = false;
      if (!menuOpen) {
        if (y > 160 && y > lastYRef.current + 6) {
          hidden = true;
        } else if (y < lastYRef.current - 6 || y <= 80) {
          hidden = false;
        } else {
          hidden = scrollState.hidden;
        }
      }
      lastYRef.current = y;
      setScrollState((prev) =>
        prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }
      );
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen, scrollState.hidden]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpenPath(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const headerClass = [
    'site-header',
    scrollState.scrolled ? 'site-header--scrolled' : 'site-header--transparent',
    !menuOpen && scrollState.hidden ? 'site-header--hidden' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="Alaq Solution Inc. home">
            <img
              src="/brand/logo-white.svg"
              alt="Alaq Solution Inc."
              className="site-header__logo"
              width="58"
              height="44"
            />
          </Link>

          <nav className="site-header__nav" aria-label="Main navigation">
            {siteConfig.navigation.links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="site-header__link"
                aria-current={pathname === item.to ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              ref={ctaRef}
              to={siteConfig.navigation.cta.to}
              className="btn btn--primary site-header__desktop-cta"
            >
              {siteConfig.navigation.cta.label}
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              className="site-header__menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpenPath(pathname)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="mobile-drawer__top">
            <Link to="/" onClick={() => setMenuOpenPath(null)} aria-label="Alaq Solution Inc. home">
              <img src="/brand/logo-white.svg" alt="Alaq Solution Inc." style={{ height: '42px', width: 'auto' }} />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick={() => {
                setMenuOpenPath(null);
                menuBtnRef.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          </div>

          <ul className="mobile-drawer__links">
            {siteConfig.navigation.links.map((item, idx) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="mobile-drawer__link"
                  style={{ animationDelay: `${idx * 50}ms` }}
                  onClick={() => setMenuOpenPath(null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__bottom">
            <Link
              to={siteConfig.navigation.cta.to}
              className="btn btn--primary"
              onClick={() => setMenuOpenPath(null)}
              style={{ width: '100%' }}
            >
              {siteConfig.navigation.cta.label}
            </Link>
            <div className="mobile-drawer__meta">
              <a href={`mailto:${siteConfig.company.emails.partners}`}>
                {siteConfig.company.emails.partners}
              </a>
              <span>{siteConfig.company.phone}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
