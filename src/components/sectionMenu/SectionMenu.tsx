import { useEffect, useRef, useState } from 'react';
import { Menu, X, type LucideIcon } from 'lucide-react';
import { usePastHero, useActiveSection } from '../../hooks/useSectionNav';
import './section-menu.css';

export type SectionMenuItem = {
  id: string;
  text: string;
  icon: LucideIcon;
}

export interface SectionMenuProps {
  items: SectionMenuItem[];
}

/**
 * Floating button in the lower right. It replaces the old back-to-top arrow and
 * opens a menu of every section, in page order, that scrolls to the one picked.
 */
export default function SectionMenu({ items }: SectionMenuProps) {
  const visible = usePastHero();
  const activeId = useActiveSection(items.map(item => item.id));
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // close when the button hides (back on the home section)
  const [wasVisible, setWasVisible] = useState(visible);
  if (visible !== wasVisible) {
    setWasVisible(visible);
    if (!visible) setOpen(false);
  }

  // close on Escape or a click outside the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`section-menu ${visible ? 'visible' : ''}`}>
      {open && (
        <nav id="section-menu-panel" className="section-menu-panel" aria-label="Jump to section">
          <ul>
            {items.map(({ id, text, icon: Icon }) => {
              const active = activeId === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={active ? 'active' : ''}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span className="section-menu-text">{text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      <button
        ref={buttonRef}
        type="button"
        className="section-menu-button"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close section menu' : 'Open section menu'}
        aria-expanded={open}
        aria-controls="section-menu-panel"
        tabIndex={visible ? 0 : -1}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>
  );
}
