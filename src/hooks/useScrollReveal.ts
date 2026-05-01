import { useEffect } from 'react';
import { animate } from 'animejs';

/**
 * Observes elements with class `.reveal` inside `rootRef` (or document by default)
 * and runs a gentle fade-and-rise via anime.js when they enter the viewport.
 * Idempotent: each element is animated at most once.
 */
export function useScrollReveal(
  rootRef?: React.RefObject<HTMLElement | null>,
  options?: { selector?: string; threshold?: number; stagger?: number },
) {
  const selector = options?.selector ?? '.reveal';
  const threshold = options?.threshold ?? 0.18;

  useEffect(() => {
    const root = rootRef?.current ?? document;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!targets.length) return;

    const seen = new WeakSet<HTMLElement>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting || seen.has(el)) return;
          seen.add(el);
          animate(el, {
            opacity: [0, 1],
            translateY: [24, 0],
            duration: 1100,
            easing: 'easeOutQuart',
            delay: (options?.stagger ?? 90) * (i % 6),
          });
        });
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef, selector, threshold, options?.stagger]);
}

export default useScrollReveal;
