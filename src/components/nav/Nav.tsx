import React from 'react';
import { Send } from 'lucide-react';
import { usePastHero, useActiveSection } from '../../hooks/useSectionNav';
import './nav.css';

export type NavItem = {
  id: string;
  text: string;
}

export interface NavProps {
  title: string;
  items: NavItem[];
  /** every section id, so no link stays highlighted on a section the bar doesn't list */
  sectionIds: string[];
}

/**
 * The top bar. It stays hidden on the home section, where the hero shows its
 * own menu, and slides in once the page is scrolled past it.
 */
export default function Nav({ title, items, sectionIds }: NavProps): React.ReactElement {
  const visible = usePastHero();
  const activeId = useActiveSection(sectionIds);

  return (
    <div id="nav-container" className={visible ? 'visible' : ''} aria-hidden={!visible}>
      <div id="nav-content">
        <a href="#Header" className="nav-title-link">
          <span id="nav-title" className="display">{title}</span>
        </a>
        <nav className="nav-items" aria-label="Sections">
          <ul className="nav-item-list">
            {items.map(item => (
              <li className="nav-item" key={item.id}>
                <a
                  className={`nav-link ${activeId === item.id ? 'active' : ''}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  href={`#${item.id}`}>
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="button-link nav-cta" href="#Contact">
          <Send size={16} aria-hidden="true" />
          Contact Me
        </a>
      </div>
    </div>
  )
}
