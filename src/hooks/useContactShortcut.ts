import { useEffect } from 'react';

const FIELDS = 'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled])';

/**
 * Links to #Contact (the Contact Me buttons and the Contact menu items) jump
 * straight to the contact form, with no smooth scroll, and put the cursor in
 * its first available field. Without a field to focus, the link works as usual.
 */
export default function useContactShortcut(sectionId = 'Contact') {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.(`a[href="#${sectionId}"]`);
      if (!link) return;

      const section = document.getElementById(sectionId);
      const field = section?.querySelector<HTMLElement>(FIELDS);
      if (!section || !field) return;

      e.preventDefault();
      // jump the form into view at once, then focus without a second scroll
      field.scrollIntoView({ behavior: 'instant', block: 'center' });
      field.focus({ preventScroll: true });
      history.replaceState(null, '', `#${sectionId}`);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [sectionId]);
}
