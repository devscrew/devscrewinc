import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Blocks that fade up gently the first time they scroll into view (styles in assets/scss/index.scss).
// Avoid adding elements that already use `transform` for layout (it is animated here).
const REVEAL_SELECTOR = [
  '.section-heading',
  '.service-card',
  '.process-card',
  '.feature-card',
  '.metric-card',
  '.showcase-copy',
  '.mobile-app-copy',
  '.phone-stage',
  '.hero-image-card',
  '.cta-content',
  '.mobile-development-heading',
  '.mobile-development-card',
  '.mobile-development-framework',
  '.mobile-development-compare',
  '.contact-card',
  '.form-card',
].join(', ');

const STAGGER_MS = 90; // delay between neighbouring cards in a row

const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined;

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.classList.contains('is-revealed')) return;
      const siblings = Array.from(el.parentElement?.children || []).filter((child) => child.matches(REVEAL_SELECTOR));
      el.style.setProperty('--reveal-delay', `${(siblings.indexOf(el) % 4) * STAGGER_MS}ms`);
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

export default ScrollReveal;
