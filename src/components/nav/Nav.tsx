import React from 'react';
import { Menu, X } from 'lucide-react';
import './nav.css';

export type NavItem = {
  url: string;
  text: string;
}

export interface NavProps {
  title: string;
  items: NavItem[];
}

export default function Nav({ title, items }: NavProps): React.ReactElement {
  const [modalNavActive, setModalNavActive] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeId, setActiveId] = React.useState('');

  const handleModalNav = () => {
    setModalNavActive(navActive => !navActive);
  }

  // shrink + deepen the nav shadow once the page is scrolled
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the nav link of the section currently in view
  React.useEffect(() => {
    const sections = items
      .filter(item => item.url.startsWith('#'))
      .map(item => document.getElementById(item.url.slice(1)))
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

    const onTop = () => { if (window.scrollY < 200) setActiveId(''); };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [items]);

  const isActive = (item: NavItem) =>
    item.url === '/' ? activeId === '' : item.url === `#${activeId}`;

  return (
    <div id="nav-container" className={scrolled ? 'scrolled' : ''}>
      <div id="nav-content">
        <a href="/" className="nav-title-link">
          <h1 id="nav-title" className="display">{title}</h1>
        </a>
        <button
          onClick={handleModalNav}
          className="modal-button"
          aria-label={modalNavActive ? 'Close menu' : 'Open menu'}
          aria-expanded={modalNavActive}
        >
          {modalNavActive ? <X size={26} /> : <Menu size={26} />}
        </button>
        <div className={`modal-background ${modalNavActive ? 'active' : ''}`} onClick={handleModalNav}></div>
        <nav className="nav-items">
          <ul className={`nav-item-list ${!modalNavActive ? 'hidden' : ''}`}>
            {items.map((item, idx) => (
              <li
                className="nav-item"
                key={idx}
                onClick={() => setModalNavActive(false)}>
                  <a
                    className={`nav-link text ${isActive(item) ? 'active' : ''}`}
                    aria-current={isActive(item) ? 'true' : undefined}
                    href={item.url}>
                      {item.text}
                  </a>
              </li>
              ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
