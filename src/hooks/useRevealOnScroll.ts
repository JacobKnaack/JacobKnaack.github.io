import { useEffect, type CSSProperties } from 'react';

/**
 * Adds `is-visible` to every `.reveal` element once it scrolls into view.
 * Content is loaded asynchronously, so a MutationObserver picks up
 * elements that are rendered after the first paint.
 */
export default function useRevealOnScroll(): void {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const intersection = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            intersection.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => intersection.observe(el));
    };
    observeAll();

    const mutation = new MutationObserver(observeAll);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersection.disconnect();
      mutation.disconnect();
    };
  }, []);
}

/** Inline style that staggers a `.reveal` element's entrance by its index. */
export const revealDelay = (index: number): CSSProperties =>
  ({ '--reveal-index': index } as CSSProperties);
