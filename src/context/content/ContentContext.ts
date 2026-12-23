import { createContext } from 'react';

export type Service = {
  name: string;
  tagline: string;
  highlights: string[];
}

export type Experience = {
  dates: ExperienceDate,
  title: string;
  company: string;
  highlights: string[];
}

export type ExperienceDate = {
  start: string;
  end: string;
}

export type Hero = {
  headline: string;
  highlight: string;
  headline_end: string;
  subtitle: string;
}

export type AboutFact = {
  /** one of the icon names About.tsx knows: code, teach, globe */
  icon: string;
  value: string;
  label: string;
}

export type About = {
  lead: string;
  highlight: string;
  lead_end: string;
  facts: AboutFact[];
}

export type ContactInfo = {
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedIn: string;
}

/** Define types for context content */
export interface IContent {
  title: string;
  hero: Hero;
  about: About;
  about_description: string[];
  project_description: string[];
  service_description: string[];
  experience_description: string[];
  contact_description: string[];
  services: Service[];
  experiences: Experience[];
  contact_info: ContactInfo
}

export const initialContextValue: IContent = {
  title: "",
  hero: {
    headline: "",
    highlight: "",
    headline_end: "",
    subtitle: ""
  },
  about: {
    lead: "",
    highlight: "",
    lead_end: "",
    facts: []
  },
  about_description: [],
  service_description: [],
  services: [],
  project_description: [],
  experience_description: [],
  experiences: [],
  contact_description: [],
  contact_info: {
    location: '',
    phone: '',
    email: '',
    github: '',
    linkedIn: ''
  }
}

export const ContentContext = createContext<IContent>(initialContextValue);
