import './contact.css';
import { useContext } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import SectionHeader from '../common/SectionHeader';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { revealDelay } from '../../hooks/useRevealOnScroll';
import ContactForm from './ContactForm';

export default function Contact() {
  const content = useContext(ContentContext);

  const formatPhoneNumber = (phoneNumber: string): string => {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const formattedNumber = `+1(${cleaned.substring(0, 3)})-${cleaned.substring(3, 6)}-${cleaned.substring(6, 10)}`;
    return formattedNumber;
  }

  const phoneDigits = ('' + content.contact_info.phone).replace(/\D/g, '');

  return (
    <section id="Contact">
      <SectionHeader
        icon={<MessageCircle size={24} />}
        eyebrow="Get in touch"
        title="Contact Me"
        description={content.contact_description}
      />
      <div className="contact-info-container">
        <div className="reveal">
          <ContactForm />
        </div>
        <div className="contact-details reveal" style={revealDelay(1)}>
          <ul className="contact-detail-list">
            <li className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true"><MapPin size={20} /></span>
              <div>
                <span className="contact-detail-label text">Location</span>
                <span className="contact-detail-value text">{content.contact_info.location}</span>
              </div>
            </li>
            <li className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true"><Phone size={20} /></span>
              <div>
                <span className="contact-detail-label text">Phone</span>
                <a className="contact-detail-value text" href={`tel:+1${phoneDigits}`}>
                  {formatPhoneNumber(content.contact_info.phone)}
                </a>
              </div>
            </li>
            <li className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true"><Mail size={20} /></span>
              <div>
                <span className="contact-detail-label text">Email</span>
                <a className="contact-detail-value text" href={`mailto:${content.contact_info.email}`}>
                  {content.contact_info.email}
                </a>
              </div>
            </li>
          </ul>
          <div className="contact-info-social-container">
            <a
              className="contact-link"
              href={`https://github.com/${content.contact_info.github}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GithubIcon size={22} />
            </a>
            <a
              className="contact-link"
              href={`https://linkedin.com/in/${content.contact_info.linkedIn}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
