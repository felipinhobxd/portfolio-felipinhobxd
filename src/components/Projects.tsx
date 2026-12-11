import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, Star, X } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import { categoryLabels, featuredProjects, filterProjects, studyProjects } from '../data/projects';
import type { GithubRepo, Project, ProjectCategory } from '../types';
import { formatRepositoryDate } from '../lib/github';
import { ProjectPreview } from './ProjectPreview';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const categories: (ProjectCategory | 'all')[] = ['all', 'web', 'desktop', 'android', 'automation', 'studies'];

interface ProjectsProps {
  repos: GithubRepo[];
  onOpenProject: (project: Project) => void;
}

function ProjectCard({ project, repo, onOpen }: { project: Project; repo?: GithubRepo; onOpen: () => void }) {
  const { language, t } = useLanguage();
  return (
    <article className={`project-card project-card--${project.size} project-card--${project.preview}`}>
      <div className="project-card__visual">
        <ProjectPreview kind={project.preview} />
        <span className="preview-badge">{t.projects.preview}</span>
        {project.size === 'hero' && <span className="featured-badge"><span className="status-dot" />{t.projects.featured}</span>}
      </div>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.number} / {project.categories[0]}</span>{repo && <span className="project-stars" title={t.github.stars}><Star size={12} aria-hidden="true" />{repo.stargazers_count}</span>}</div>
        <h3>{project.name}</h3>
        <p className="project-repo-name">{project.repoName}</p>
        <p className="project-description">{project.description[language]}</p>
        <ul className="project-tech" aria-label={t.dialog.technologies}>{project.technologies.slice(0, project.size === 'hero' ? 5 : 4).map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <div className="project-card__footer">
          <button className="project-details-button" type="button" onClick={onOpen} aria-label={`${t.actions.details}: ${project.name}`}>
            {t.actions.details}<ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <div className="project-links">
            {project.demo && <a className="icon-button" href={project.demo} target="_blank" rel="noreferrer" aria-label={`${t.actions.demo}: ${project.name}`} title={t.actions.demo}><ExternalLink size={16} aria-hidden="true" /></a>}
            <a className="icon-button" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${t.actions.repository}: ${project.name}`} title={t.actions.repository}><Github size={16} aria-hidden="true" /></a>
          </div>
        </div>
        {repo && <p className="project-updated">{t.projects.updated} {formatRepositoryDate(repo.pushed_at, language)}</p>}
      </div>
    </article>
  );
}

export function Projects({ repos, onOpenProject }: ProjectsProps) {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const isDefault = !query.trim() && category === 'all';
  const results = useMemo(() => {
    const all = filterProjects(query, category);
    return isDefault ? featuredProjects : all;
  }, [query, category, isDefault]);

  const clearFilters = () => { setQuery(''); setCategory('all'); };

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading id="projects-title" kicker={t.projects.kicker} title={t.projects.title} intro={t.projects.intro} /></Reveal>
        <Reveal className="project-controls" delay={100}>
          <div className="project-search">
            <Search size={18} aria-hidden="true" />
            <label className="sr-only" htmlFor="project-search">{t.projects.searchLabel}</label>
            <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.projects.search} autoComplete="off" />
            {query && <button className="icon-button" type="button" onClick={() => setQuery('')} aria-label={t.projects.clear}><X size={16} aria-hidden="true" /></button>}
          </div>
          <div className="project-filters" role="group" aria-label={t.projects.filtersLabel}>
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>
                {categoryLabels[item][language]}
              </button>
            ))}
          </div>
          <p className="results-count" aria-live="polite"><strong>{String(results.length).padStart(2, '0')}</strong> {t.projects.showing}</p>
        </Reveal>

        {results.length > 0 ? (
          <div className={`projects-grid ${!isDefault ? 'is-filtered' : ''}`}>
            {results.map((project, index) => (
              <Reveal key={project.id} className={`project-grid-item project-grid-item--${project.size} project-grid-item--${project.id}`} delay={(index % 3) * 80}>
                <ProjectCard project={project} repo={repos.find((repo) => repo.name === project.repoName)} onOpen={() => onOpenProject(project)} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty-projects"><Search size={28} aria-hidden="true" /><p>{t.projects.noResults}</p><button className="button button-secondary" type="button" onClick={clearFilters}>{t.projects.clear}</button></div>
        )}

        {isDefault && (
          <div className="studies-area">
            <Reveal><div className="studies-heading"><div><span>LAB / 03</span><h3>{t.projects.studies}</h3></div><p>{t.projects.studiesText}</p></div></Reveal>
            <div className="studies-grid">
              {studyProjects.map((project, index) => (
                <Reveal key={project.id} delay={index * 80}>
                  <article className="study-card">
                    <div className="study-card__preview"><ProjectPreview kind={project.preview} /></div>
                    <div className="study-card__content"><span>{project.number} / {project.technologies[0]}</span><h4>{project.name}</h4><p>{project.description[language]}</p><button type="button" onClick={() => onOpenProject(project)}>{t.projects.exploreStudy}<ArrowUpRight size={15} aria-hidden="true" /></button></div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
