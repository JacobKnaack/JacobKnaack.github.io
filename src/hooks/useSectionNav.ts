import { useEffect, useState } from 'react';

export const HERO_ID = 'Header';

/**
 * True once the home (hero) section has mostly scrolled out of view.
 * The floating nav bar and the section menu button only show after that.
 */
export function usePastHero(): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById(HERO_ID);
      if (!hero) return;
      setPast(hero.getBoundingClientRect().bottom < window.innerHeight * 0.35);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return past;
}

/** The id of the section currently in the middle of the viewport. */
export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '');
  const key = ids.join('|');

  useEffect(() => {
    const sections = key
      .split('|')
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}
