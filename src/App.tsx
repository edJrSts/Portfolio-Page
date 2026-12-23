import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { StackSection } from './components/StackSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PROFILE, type ProjectCategory, type ProjectItem } from './data/portifolioData';
import './styles/global.css';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // localStorage pode estar indisponível (modo privado, blocked storage)
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [category, setCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const handleCloseModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // segue sem persistir se o armazenamento estiver bloqueado
    }
  }, [theme]);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main className="container">
        <Hero />
        <About />
        <Projects
          category={category}
          onCategoryChange={setCategory}
          onSelectProject={setSelectedProject}
        />
        <StackSection />
        <ExperienceSection />
        <Contact copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      <Footer />
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
}
