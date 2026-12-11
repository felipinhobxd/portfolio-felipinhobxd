import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Technologies } from './components/Technologies';
import { GitHubLive } from './components/GitHubLive';
import { ProjectDialog } from './components/ProjectDialog';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { ScrollUI } from './components/ScrollUI';
import { Toast } from './components/Toast';
import { useGithub } from './hooks/useGithub';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './i18n';
import type { Project } from './types';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const github = useGithub();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openProject = useCallback((project: Project) => {
    setPaletteOpen(false);
    setSelectedProject(project);
  }, []);

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <ScrollUI />
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => { setSelectedProject(null); setPaletteOpen(true); }} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <TechMarquee />
        <Projects onOpenProject={openProject} />
        <Technologies />
        <GitHubLive data={github} />
      </main>
      <Footer />
      {selectedProject && (
        <ProjectDialog
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
      )}
      {paletteOpen && <CommandPalette theme={theme} onClose={() => setPaletteOpen(false)} onToggleTheme={toggleTheme} onOpenProject={openProject} />}
      <Toast />
    </>
  );
}
