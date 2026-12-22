import { ArrowDownRight, Download} from 'lucide-react';
import { PROFILE } from '../data/portifolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export function Hero() {
  return (
    <section className="hero">
      <div className="availability-badge">
        <span className="pulse-dot" />
        {PROFILE.availability}
      </div>
      <h1>{PROFILE.name}</h1>
      <p className="hero-role">{PROFILE.role}</p>
      <p className="hero-copy">
        Construindo aplicações web de ponta a ponta, automações corporativas e arquiteturas
        escaláveis — da documentação técnica à entrega em produção.
      </p>
      <div className="btn-row">
        <a href="#projetos" className="btn btn-primary">
          Ver Projetos <ArrowDownRight size={16} />
        </a>
        <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn">
          <GithubIcon size={16} /> GitHub
        </a>
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="btn">
          <LinkedinIcon size={16} /> LinkedIn
        </a>
        <a href={PROFILE.cvUrl} download className="btn">
          <Download size={16} /> Baixar CV
        </a>
      </div>
    </section>
  );
}