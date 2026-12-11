import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Technologies } from './components/Technologies';
import { GitHubLive } from './components/GitHubLive';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { ScrollUI } from './components/ScrollUI';
import { Toast } from './components/Toast';
import { useGithub } from './hooks/useGithub';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './i18n';
import type { Project } from './types';
import { projects } from './data/projects';

const ProjectDialog = lazy(() => import('./components/ProjectDialog').then(({ ProjectDialog }) => ({ default: ProjectDialog })));
const base = import.meta.env.BASE_URL;
const projectUrl = (project: Project) => `${base}projects/${project.id}/`;
const homeTitle = 'Felipe Veçoski | AI, Technology & Hardware Enthusiast';

function projectFromLocation() {
  const pathname = window.location.pathname.replace(/\/$/, '');
  return projects.find((project) => projectUrl(project).slice(0, -1) === pathname) ?? null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const github = useGithub();
  const [selectedProject, setSelectedProject] = useState(projectFromLocation);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openProject = useCallback((project: Project) => {
    setPaletteOpen(false);
    if (projectFromLocation()) {
      window.history.replaceState(window.history.state, '', projectUrl(project));
    } else {
      window.history.pushState({ portfolioProject: true }, '', projectUrl(project));
    }
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    if (window.history.state?.portfolioProject) {
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', `${base}#projects`);
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      const heading = document.getElementById('projects-title');
      heading?.focus({ preventScroll: true });
      document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(projectFromLocation());
      setPaletteOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = selectedProject ? `${selectedProject.name} | Felipe Veçoski` : homeTitle;
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        if (projectFromLocation()) return;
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
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects onOpenProject={openProject} />
        <Technologies onOpenProject={openProject} />
        <GitHubLive data={github} />
      </main>
      <Footer />
      {selectedProject && <Suspense fallback={null}>
        <ProjectDialog project={selectedProject} onClose={closeProject} onNavigate={openProject} />
      </Suspense>}
      {paletteOpen && <CommandPalette theme={theme} onClose={() => setPaletteOpen(false)} onToggleTheme={toggleTheme} onOpenProject={openProject} />}
      <Toast />
    </>
  );
}
