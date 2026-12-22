import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portifolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="badge badge-accent">{project.status}</span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>{project.title}</h3>
          </div>
          <button className="theme-btn" aria-label="Fechar modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)' }}>{project.overview}</p>

        <div className="modal-section">
          <h4>Problema resolvido</h4>
          <p style={{ color: 'var(--text-muted)' }}>{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4>Arquitetura & fluxo</h4>
          <ul>
            {project.architecture.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Decisões técnicas</h4>
          <ul>
            {project.decisions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Stack utilizada</h4>
          <div className="chips">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}