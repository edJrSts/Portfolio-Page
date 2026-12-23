import { Carousel } from './Carousel';
import { HIGHLIGHTS } from '../data/portifolioData';

export function About() {
  return (
    <section id="sobre" className="section">
      <p className="section-label">Sobre mim</p>
      <h2 className="section-title">Engenharia de software de ponta a ponta</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            Sou <strong>Edvaldo dos Santos</strong>, estudante de Engenharia de Computação na
            Universidade Federal de Sergipe (UFS) e estagiário em desenvolvimento de software no{' '}
            <strong>SEBRAE-SE</strong> e na <strong>SofTeam</strong> (Empresa Júnior da UFS). Foco
            meu trabalho em construir soluções web de ponta a
            ponta — da modelagem arquitetural e back-end em C#/.NET até interfaces em
            React/TypeScript, automações corporativas e garantia de qualidade (QA).
          </p>
          <p>
            Gosto de trabalhar com problemas reais que exigem organização e clareza técnica: seja
            estruturando APIs, integrando sistemas com n8n e webhooks, automatizando rotinas
            repetitivas com Python e Playwright, ou documentando decisões arquiteturais e testando
            fluxos críticos em equipe.
          </p>
        </div>
        <Carousel className="highlights-grid" label="Destaques do perfil">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="card">
              <div className="card-label">{item.label}</div>
              <div className="card-value">{item.value}</div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}