import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ProjectDialog } from './components/ProjectDialog';
import { GitHubLive } from './components/GitHubLive';
import { Technologies } from './components/Technologies';
import { Activity } from './components/Activity';
import { Terminal } from './components/Terminal';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { ScrollUI } from './components/ScrollUI';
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

  useEffect(() => {
    const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '');
    if (!siteUrl) return;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${siteUrl}/`;
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', `${siteUrl}/og-image.png`);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', `${siteUrl}/og-image.png`);
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', `${siteUrl}/`);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <ScrollUI />
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => { setSelectedProject(null); setPaletteOpen(true); }} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects repos={github.repos} onOpenProject={openProject} />
        <GitHubLive data={github} />
        <Technologies />
        <Activity repos={github.repos} />
        <Terminal onOpenProject={openProject} />
      </main>
      <Footer />
      {selectedProject && <ProjectDialog key={selectedProject.id} project={selectedProject} onClose={() => setSelectedProject(null)} />}
      {paletteOpen && <CommandPalette theme={theme} onClose={() => setPaletteOpen(false)} onToggleTheme={toggleTheme} onOpenProject={openProject} />}
    </>
  );
}
