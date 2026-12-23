import { Home, User, LayoutGrid, FolderGit2, Briefcase, Send } from 'lucide-react';
import Nav from './components/nav/Nav';
import Header from './components/header/Header';
import About from './components/about/About';
import Services from './components/services/Services';
import Projects from './components/projects/Projects';
import Experience from './components/experience/Experience';
import Contact from './components/contact/Contact';
import SectionMenu from './components/sectionMenu/SectionMenu';
import useRevealOnScroll from './hooks/useRevealOnScroll';
import useContactShortcut from './hooks/useContactShortcut';
import './App.css';

// every section, in page order (the floating section menu lists them all)
const sections = [
  { id: 'Header', text: 'Home', icon: Home },
  { id: 'About', text: 'About', icon: User },
  { id: 'Services', text: 'Services', icon: LayoutGrid },
  { id: 'Projects', text: 'Projects', icon: FolderGit2 },
  { id: 'Experience', text: 'Experience', icon: Briefcase },
  { id: 'Contact', text: 'Contact', icon: Send },
];
// the hero menu and the top bar skip Home, and skip Contact since Contact Me covers it
const menuItems = sections.filter(s => s.id !== 'Header' && s.id !== 'Contact');

function App() {
  useRevealOnScroll();
  useContactShortcut();

  return (
    <>
      <Nav title="Jacob Knaack" items={menuItems} sectionIds={sections.map(s => s.id)} />
      <main className="dark">
        <Header title="Jacob Knaack" menu={menuItems} />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <SectionMenu items={sections} />
    </>
  )
}

export default App
