import { Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portifolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ContactProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function Contact({ copied, onCopyEmail }: ContactProps) {
  return (
    <section id="contato" className="section">
      <div className="card">
        <p className="section-label">Contato</p>
        <h2 className="section-title">Vamos conversar?</h2>
        <p className="section-subtitle">
          Aberto a oportunidades como Desenvolvedor Júnior, estágios e conexões técnicas.
        </p>
        <div className="btn-row">
          <a href={`mailto:${PROFILE.email}`} target="_blank" className="btn btn-primary">
            <Mail size={16} /> {PROFILE.email}
          </a>
          <button type="button" className="btn" onClick={onCopyEmail}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'E-mail copiado!' : 'Copiar e-mail'}
          </button>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Conversar no WhatsApp"
            className="btn"
          >
            <Phone size={16} /> {PROFILE.phone}
          </a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn">
            <GithubIcon size={16} /> {PROFILE.githubHandle}
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="btn">
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}