import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Check, ExternalLink, Globe2, GraduationCap, Monitor, Search, Smartphone, Workflow, X } from 'lucide-react';
import { useLanguage } from '../i18n';
import { categoryLabels, featuredProjects, filterProjects, studyProjects } from '../data/projects';
import { GITHUB_PROFILE_URL } from '../lib/github';
import type { Project, ProjectCategory } from '../types';
import { useCardFX } from '../hooks/useCardFX';
import { useReveal } from '../hooks/useReveal';
import { Github } from './GithubIcon';
import { ProjectScreenshot } from './ProjectScreenshot';
import { SectionHeading } from './SectionHeading';
import { TechnologyLogo } from './BrandIcon';

const categories: (ProjectCategory | 'all')[] = ['all', 'web', 'desktop', 'android', 'automation', 'studies'];

const categoryIcons: Record<ProjectCategory, typeof Globe2> = {
  web: Globe2,
  desktop: Monitor,
  android: Smartphone,
  automation: Workflow,
  studies: GraduationCap,
};

const projectAccents: Record<string, string> = {
  'sindrome-overlay': '#7fb2ff',
  'chat-plays': '#b6a4ff',
  'leilao-pokemon': '#6fe3cf',
  'chat-deus': '#ffd28a',
};

function ProjectCard({ project, index, featured, onOpen }: { project: Project; index: number; featured: boolean; onOpen: () => void }) {
  const { language, t } = useLanguage();
  const fx = useCardFX<HTMLElement>();
  const revealRef = useReveal<HTMLElement>(Math.min(index, 6) * 70);
  const Icon = categoryIcons[project.categories[0]] ?? Globe2;
  const number = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`project-card${featured ? ' project-card--featured' : ''}${project.screenshot ? ' project-card--with-image' : ''}`}
      data-reveal
      ref={revealRef}
      style={{ '--i': index, '--card-accent': projectAccents[project.id] } as CSSProperties}
      {...fx}
    >
      <div className={`project-card__visual${project.screenshot ? '' : ' project-card__visual--abstract'}`}>
        {project.screenshot ? (
          <ProjectScreenshot project={project} />
        ) : (
          <div className="abstract-visual" aria-hidden="true">
            <span className="abstract-visual__grid" />
            <Icon size={64} strokeWidth={1} className="abstract-visual__icon" />
            <code>{project.repoName}</code>
          </div>
        )}
        <span className="project-card__index" aria-hidden="true">{number}</span>
        {featured && <span className="project-card__tag">{t.projects.featured}</span>}
      </div>

      <div className="project-card__body">
        <p className="project-card__meta">
          <span>{project.categories.map((category) => categoryLabels[category][language]).join(' · ')}</span>
          <span className="project-card__status"><i className="status-dot" aria-hidden="true" />{project.status[language]}</span>
        </p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description[language]}</p>
        {featured && (
          <ul className="project-card__highlights">
            {project.features[language].slice(0, 3).map((feature) => (
              <li key={feature}><Check size={13} aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        )}
        <ul className="project-tech" aria-label={t.dialog.technologies}>
          {project.technologies.slice(0, 5).map((technology) => <li key={technology}><TechnologyLogo name={technology} size={14} />{technology}</li>)}
        </ul>
        <div className="project-card__footer">
          <button className="project-details-button" type="button" onClick={onOpen} aria-label={`${t.actions.details}: ${project.name}`}>
            {t.actions.details}
            <span className="project-details-button__icon"><ArrowUpRight size={14} aria-hidden="true" /></span>
          </button>
          {project.demo && (
            <a className="project-inline-link" href={project.demo} target="_blank" rel="noreferrer" aria-label={`${t.actions.openDemo}: ${project.name}`}>
              {t.actions.openDemo}<ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function StudyCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { language, t } = useLanguage();
  const ref = useReveal<HTMLElement>(index * 80);
  return (
    <article className="study-card" data-reveal ref={ref}>
      <span className="study-card__index" aria-hidden="true">0{index + 1}</span>
      <span className="study-card__tech">{project.technologies[0]}</span>
      <h4>{project.name}</h4>
      <p>{project.description[language]}</p>
      <button className="project-details-button" type="button" aria-label={`${t.projects.exploreStudy}: ${project.name}`} onClick={onOpen}>
        {t.projects.exploreStudy}
        <span className="project-details-button__icon"><ArrowUpRight size={14} aria-hidden="true" /></span>
      </button>
    </article>
  );
}

export function Projects({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const isDefault = !query.trim() && category === 'all';
  const results = useMemo(
    () => (isDefault ? featuredProjects : filterProjects(query, category)),
    [category, isDefault, query],
  );

  const ctaRef = useReveal<HTMLAnchorElement>(120);

  const clearFilters = () => { setQuery(''); setCategory('all'); };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
      event.preventDefault();
      document.getElementById('project-search')?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow={t.projects.eyebrow}
          index="02"
          title={t.projects.title}
          intro={t.projects.intro}
          aside={<span className="section-counter">{String(results.length).padStart(2, '0')} {results.length === 1 ? t.projects.showingSingle : t.projects.showing}</span>}
        />

        <div className="project-controls">
          <div className="project-filters" role="group" aria-label={t.projects.filtersLabel}>
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'is-active' : ''}>
                {categoryLabels[item][language]}
              </button>
            ))}
          </div>
          <div className="project-search">
            <Search size={17} aria-hidden="true" />
            <label className="sr-only" htmlFor="project-search">{t.projects.searchLabel}</label>
            <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.projects.search} autoComplete="off" />
            {query ? (
              <button className="icon-button" type="button" onClick={() => { setQuery(''); document.getElementById('project-search')?.focus(); }} aria-label={t.actions.clearSearch}><X size={16} aria-hidden="true" /></button>
            ) : (
              <kbd className="project-search__hint" aria-hidden="true">/</kbd>
            )}
          </div>
        </div>

        <p className={isDefault ? 'sr-only' : 'results-count'} role="status">{results.length} {results.length === 1 ? t.projects.showingSingle : t.projects.showing}</p>

        {results.length > 0 ? (
          <div className="projects-grid">
            {results.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                featured={index === 0 && results.length > 1}
                onOpen={() => onOpenProject(project)}
              />
            ))}
            {isDefault && (
              <a className="projects-cta" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" data-reveal ref={ctaRef}>
                <span className="projects-cta__grid" aria-hidden="true" />
                <Github size={26} aria-hidden="true" />
                <span className="projects-cta__eyebrow">@felipinhobxd</span>
                <strong>{t.projects.browseAll}</strong>
                <p>{t.projects.browseAllText}</p>
                <span className="projects-cta__arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            )}
          </div>
        ) : (
          <div className="empty-projects">
            <span className="empty-projects__icon"><Search size={22} aria-hidden="true" /></span>
            <p>{t.projects.noResults}</p>
            <small>{t.projects.emptyHint}</small>
            <button className="button button-secondary" type="button" onClick={clearFilters}>{t.projects.clear}</button>
          </div>
        )}

        {isDefault && (
          <div className="studies-area">
            <div className="studies-heading">
              <div>
                <p className="eyebrow">{t.projects.studiesEyebrow}</p>
                <h3>{t.projects.studies}</h3>
              </div>
              <p>{t.projects.studiesText}</p>
            </div>
            <div className="studies-grid">
              {studyProjects.map((project, index) => (
                <StudyCard key={project.id} project={project} index={index} onOpen={() => onOpenProject(project)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
