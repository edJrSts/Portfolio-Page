import { ExternalLink } from 'lucide-react';
import { Carousel } from './Carousel';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portifolioData';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Full Stack', 'Automação & IA', 'Arquitetura', 'QA'];

interface ProjectsProps {
  category: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ category, onCategoryChange, onSelectProject }: ProjectsProps) {
  const filteredProjects =
    category === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(category));

  return (
    <section id="projetos" className="section">
      <p className="section-label">Projetos</p>
      <h2 className="section-title">Projetos em Destaque</h2>
      <p className="section-subtitle">
        Selecione uma categoria ou clique em qualquer projeto para ver detalhes de arquitetura e
        decisões técnicas.
      </p>

      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <Carousel className="projects-grid" label="Projetos" resetKey={category}>
        {filteredProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            className={`card project-card ${project.featured && category === 'Todos' ? 'featured' : ''}`}
            onClick={() => onSelectProject(project)}
          >
            <div className="project-meta">
              <span className={`badge ${project.featured ? 'badge-accent' : ''}`}>
                {project.status}
              </span>
              <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
            </div>
            <h3>{project.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
              {project.shortDescription}
            </p>
            <div className="chips">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </button>
        ))}
      </Carousel>
    </section>
  );
}