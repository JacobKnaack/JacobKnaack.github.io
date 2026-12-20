import { useContext } from 'react';
import { ExternalLink, FolderGit2, Globe, Lock, Star, GitFork } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import { GithubContext } from '../../context/github/GithubContext';
import SectionHeader from '../common/SectionHeader';
import { revealDelay } from '../../hooks/useRevealOnScroll';
import './projects.css';

type Project = {
  name: string;
  url: string;
  description: string;
  language: string;
  visibility: string;
  stars: string | null;
  forks: string | null;
}

interface ProjectItemProps {
  project: Project;
  index: number;
}

// GitHub-style language colors for the little dot on each card
const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Python: '#3572A5',
};

export const ProjectItem = ({ project, index }: ProjectItemProps) => {
  const isPublic = project.visibility === 'public';
  return (
    <li className="project-card reveal" style={revealDelay(index % 2)}>
      <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} (opens in a new tab)`}>
        <div className="project-header">
          <span className="project-icon" aria-hidden="true"><FolderGit2 size={20} /></span>
          <h3 className="display project-name">{project.name}</h3>
          <ExternalLink className="project-link-icon" size={18} aria-hidden="true" />
        </div>
        <p className="project-description text">{project.description}</p>
        <div className="project-footer text">
          <span className="project-chip">
            <span
              className="language-dot"
              style={{ backgroundColor: languageColors[project.language] ?? '#999' }}
              aria-hidden="true"
            />
            {project.language}
          </span>
          <span className={`project-chip ${isPublic ? 'chip-public' : 'chip-private'}`}>
            {isPublic ? <Globe size={14} aria-hidden="true" /> : <Lock size={14} aria-hidden="true" />}
            {isPublic ? 'Public' : 'Private'}
          </span>
          {project.stars ? (
            <span className="project-chip" title="Stars">
              <Star size={14} aria-hidden="true" />{project.stars}
            </span>
          ) : null}
          {project.forks ? (
            <span className="project-chip" title="Forks">
              <GitFork size={14} aria-hidden="true" />{project.forks}
            </span>
          ) : null}
        </div>
      </a>
    </li>
  )
}

export default function Projects() {

  const content = useContext(ContentContext);
  const repositories = useContext(GithubContext);

  return (
    <section id="Projects">
      <SectionHeader
        icon={<FolderGit2 size={24} />}
        eyebrow="Selected work"
        title="Projects"
        description={content.project_description}
      />
      <div className="projects-container">
        <ul className="project-grid">
          {repositories.map((project, idx) => <ProjectItem key={idx} index={idx} project={project} />)}
        </ul>
      </div>
    </section>
  )
}
