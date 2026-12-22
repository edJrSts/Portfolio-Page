import { STACK_GROUPS } from '../data/portifolioData';

export function StackSection() {
  return (
    <section id="stack" className="section">
      <p className="section-label">Stack & Ferramentas</p>
      <h2 className="section-title">Tecnologias organizadas por domínio</h2>
      <div className="stack-grid">
        {STACK_GROUPS.map((group) => (
          <div key={group.title} className="card">
            <h3 style={{ marginBottom: '0.85rem', fontSize: '1.02rem' }}>{group.title}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}