import { useContext } from 'react';
import { User, Code, GraduationCap, Globe, Briefcase, type LucideIcon } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import SectionHeader from '../common/SectionHeader';
import screenshot from '/screenshot.jpg';
import { revealDelay } from '../../hooks/useRevealOnScroll';
import './about.css';

const factIcons: Record<string, LucideIcon> = {
  code: Code,
  teach: GraduationCap,
  globe: Globe,
};

export default function About() {

  const { about, about_description } = useContext(ContentContext);

  return (
    <section id="About">
      <SectionHeader
        icon={<User size={24} />}
        eyebrow="About me"
        title="Who is Jacob?"
      />
      <div className="about-body">
        <div className="about-photo reveal">
          <span className="about-photo-backdrop" aria-hidden="true" />
          <img
            className="about-photo-image"
            src={screenshot}
            alt="Jacob teaching a class on front end frameworks"
          />
        </div>
        <div className="about-copy reveal" style={revealDelay(1)}>
          <p className="about-lead display">
            {about.lead}{' '}
            <span className="about-highlight">{about.highlight}</span>
            {about.lead_end}
          </p>
          {about_description.map((text, idx) => (
            <p className="about-text" key={idx}>{text}</p>
          ))}
          <ul className="about-facts">
            {about.facts.map((fact) => {
              const Icon = factIcons[fact.icon] ?? Code;
              return (
                <li className="about-fact" key={fact.value}>
                  <span className="about-fact-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="about-fact-value display">{fact.value}</span>
                  <span className="about-fact-label">{fact.label}</span>
                </li>
              );
            })}
          </ul>
          <a className="button-link" href="#Experience">
            <Briefcase size={18} aria-hidden="true" />
            My Experience
          </a>
        </div>
      </div>
    </section>
  )
}
