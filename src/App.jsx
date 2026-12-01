import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HowWeHelpPage } from './pages/HowWeHelpPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PartnerPage } from './pages/PartnerPage';
import { PolicyPage } from './pages/PolicyPage';
import { ProcessPage } from './pages/ProcessPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { prefersReducedMotion } from './utils/motion';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function AppRoutes({ loaderDone }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage loaderDone={loaderDone} />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/how-we-help" element={<HowWeHelpPage />} />
      <Route path="/process" element={<ProcessPage />} />
      <Route path="/partner" element={<PartnerPage />} />
      <Route path="/thank-you" element={<ThankYouPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/suppliers" element={<SuppliersPage />} />
      <Route
        path="/brand-protection-policy"
        element={<PolicyPage policyKey="brandProtection" path="/brand-protection-policy" />}
      />
      <Route
        path="/privacy-policy"
        element={<PolicyPage policyKey="privacy" path="/privacy-policy" />}
      />
      <Route path="/terms" element={<PolicyPage policyKey="terms" path="/terms" />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderDone = useCallback(() => {
    setLoaderDone(true);
  }, []);

  // Lenis smooth scrolling on desktop non-touch devices (duration ~1.1)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (prefersReducedMotion()) return;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer) return;

    let lenisInstance;
    let rafId;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenisInstance = new Lenis({
        duration: 1.1,
        smoothWheel: true
      });
      const raf = (time) => {
        lenisInstance?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollManager />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Loader onFinish={handleLoaderDone} />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <AppRoutes loaderDone={loaderDone} />
      </main>
      <Footer onOpenCookieSettings={() => setCookieSettingsOpen(true)} />
      <CookieBanner
        forceOpen={cookieSettingsOpen}
        onCloseForceOpen={() => setCookieSettingsOpen(false)}
      />
    </BrowserRouter>
  );
}
