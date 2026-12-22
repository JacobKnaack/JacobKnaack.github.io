import { useContext } from 'react';
import { Send, FileText } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import portrait from '/portrait-cutout.png';
import './header.css';

export default function Header() {

  const { hero } = useContext(ContentContext);

  return (
    <section id="Header">
      <div className="header-copy">
        <h1 className="hero-headline display primary dark">
          {hero.headline}{' '}
          <span className="hero-highlight">{hero.highlight}</span>
          {hero.headline_end}
        </h1>
        <p className="hero-subtitle text primary dark">{hero.subtitle}</p>
        <div className="button-row">
          <a className="button-link" href="#Contact">
            <Send size={18} aria-hidden="true" />
            Contact Me
          </a>
          <a
            className="button-link button-outline"
            href={`${import.meta.env.BASE_URL}Jacob_Knaack_Full_Stack_Frontend.pdf`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={18} aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <span className="hero-dot hero-dot-gold" aria-hidden="true" />
        <span className="hero-ring" aria-hidden="true" />
        <span className="hero-dot hero-dot-teal" aria-hidden="true" />
        <div className="hero-portrait-clip">
          <span className="hero-circle" aria-hidden="true" />
          <img className="hero-image" src={portrait} alt="Jacob Knaack, full stack developer" />
        </div>
      </div>
    </section>
  )
}
