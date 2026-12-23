import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portifolioData';
import { scrollToSection, scrollToTop } from '../utils/scrollToSection';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'contato', label: 'Contato' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 641px)');
    const onResize = () => setMenuOpen(false);

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand"
          aria-label={`${PROFILE.name} — voltar ao topo`}
          onClick={scrollToTop}
        >
          <span>&lt;</span>
          {PROFILE.brandName}
          <span> /&gt;</span>
        </button>
        <div className="header-actions">
          <nav id="site-nav" className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <button key={link.id} type="button" onClick={() => handleNavigate(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>
          <button className="icon-btn" aria-label="Alternar tema" onClick={onToggleTheme}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="icon-btn menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
