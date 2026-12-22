import { TIMELINE } from '../data/portifolioData';

export function ExperienceSection() {
  return (
    <section id="trajetoria" className="section">
      <p className="section-label">Trajetória</p>
      <h2 className="section-title">Experiência & Formação</h2>
      <div className="timeline">
        {TIMELINE.map((item) => (
          <div key={item.org} className="timeline-item">
            <div className="card">
              <div className="timeline-head">
                <h3>{item.org}</h3>
                <span className="badge badge-accent">{item.period}</span>
              </div>
              <p style={{ fontWeight: 500, marginBottom: '0.35rem' }}>{item.role}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}