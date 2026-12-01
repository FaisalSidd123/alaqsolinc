export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export async function loadGsap() {
  const [{ default: gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText')
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  // Enforce markers: false globally so debug lines never appear
  ScrollTrigger.defaults({ markers: false });
  return { gsap, ScrollTrigger, SplitText };
}

export function attachMagneticEffect(el, maxPull = 6) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return () => {};
  if (!window.matchMedia('(pointer: fine)').matches || !el) return () => {};

  const onMove = (e) => {
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * maxPull;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * maxPull;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    el.style.transform = '';
  };

  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', onLeave);
  return () => {
    el.removeEventListener('mousemove', onMove);
    el.removeEventListener('mouseleave', onLeave);
  };
}
