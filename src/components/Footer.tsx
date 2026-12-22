import { PROFILE } from '../data/portifolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 {PROFILE.name} — Desenvolvido com React & TypeScript</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
}