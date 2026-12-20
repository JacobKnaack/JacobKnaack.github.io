import { useContext } from 'react';
import { Send, FileText } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import portrait from '/portrait.png';
import './header.css';

export default function Header() {

  const content = useContext(ContentContext);

  return (
    <section id="Header">
      <div className="column header-copy">
        <h2 id="welcome" className="display primary dark">{content.welcome_message}</h2>
        <p id="introduction" className="text secondary dark">{content.introduction}</p>
        <p className="description text primary dark">{content.profile_statement}</p>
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
      <div className="column header-portrait">
        <img className="header-image" src={portrait} alt="Jacob Knaack, Web Developer, Instructor, Product Designer"/>
      </div>
    </section>
  )
}
