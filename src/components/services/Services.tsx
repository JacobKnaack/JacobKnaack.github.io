import { useContext } from 'react';
import { Server, GraduationCap, Rocket, Sparkles, LayoutGrid } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import SectionHeader from '../common/SectionHeader';
import CheckList from '../common/CheckList';
import { revealDelay } from '../../hooks/useRevealOnScroll';
import './services.css';

const nameToIcon = (name: string) => {
  switch(name) {
    case 'Web Services':
      return <Server size={34} strokeWidth={1.75} />;
    case 'Education':
      return <GraduationCap size={34} strokeWidth={1.75} />;
    case 'Product Development':
      return <Rocket size={34} strokeWidth={1.75} />;
    default:
      return <Sparkles size={34} strokeWidth={1.75} />;
  }
}

export default function Services() {

  const content = useContext(ContentContext);

  return (
    <section id="Services">
      <SectionHeader
        icon={<LayoutGrid size={24} />}
        eyebrow="What I do"
        title="Services"
        description={content.service_description}
      />
      <div id="service-container">
        <ul id="service-list">
          {content.services.map((service, idx) => {
            return (
              <li className="service-card reveal" key={idx} style={revealDelay(idx)}>
                <div className="service-card-header">
                  <span className="service-icon" aria-hidden="true">{nameToIcon(service.name)}</span>
                  <h3 className="title display">{service.name}</h3>
                  <p className="service-tagline">{service.tagline}</p>
                </div>
                <CheckList className="service-highlights" items={service.highlights} />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
