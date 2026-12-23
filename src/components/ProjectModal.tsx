import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portifolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="badge badge-accent">{project.status}</span>
            <h3 id={titleId} style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            className="icon-btn"
            aria-label="Fechar modal"
            onClick={onClose}
          >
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
