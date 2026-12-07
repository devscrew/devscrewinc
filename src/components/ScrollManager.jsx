import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean);
    const target = segments.length > 1 ? document.getElementById(segments[segments.length - 1]) : null;

    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    if (target.tagName === 'SECTION') return undefined;
    target.classList.add('scroll-target-highlight');
    const timer = setTimeout(() => target.classList.remove('scroll-target-highlight'), 2200);
    return () => {
      clearTimeout(timer);
      target.classList.remove('scroll-target-highlight');
    };
  }, [pathname]);

  return null;
};

export default ScrollManager;
