'use client';

import { useEffect } from 'react';

/** Progressive enhancement: content stays visible without JavaScript or animation support. */
export default function ScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

    const animations = new Map<HTMLElement, Animation>();
    let observer: IntersectionObserver | undefined;
    const stop = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    };
    const start = () => {
      stop();
      if (preference.matches) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer?.unobserve(element);
          if (element.contains(document.activeElement)) return;
          const animation = element.animate(
            [{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }],
            { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          );
          animations.set(element, animation);
          animation.onfinish = () => animations.delete(element);
        });
      }, { threshold: 0.08 });

      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
        // Do not replay entrance motion on content already visible or above a restored scroll position.
        if (element.getBoundingClientRect().top >= window.innerHeight) observer?.observe(element);
      });
    };
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-reveal]');
      if (element) {
        observer?.unobserve(element);
        animations.get(element)?.cancel();
        animations.delete(element);
      }
    };
    start();
    preference.addEventListener('change', start);
    document.addEventListener('focusin', revealFocused);
    return () => {
      stop();
      preference.removeEventListener('change', start);
      document.removeEventListener('focusin', revealFocused);
    };
  }, []);

  return null;
}
