import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, ExternalLink, Layers3, Lightbulb, ListChecks, X } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import type { Project } from '../types';
import { categoryLabels, projects } from '../data/projects';
import { ProjectScreenshot } from './ProjectScreenshot';
import { TechnologyLogo } from './BrandIcon';
import { copyTextToClipboard } from '../lib/contact';

export function ProjectDialog({ project, onClose, onNavigate }: {
  project: Project;
  onClose: () => void;
  onNavigate?: (project: Project) => void;
}) {
  const { language, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copiedProject, setCopiedProject] = useState<{ id: string; success: boolean } | null>(null);
  const study = project.caseStudy;

  const index = projects.findIndex((item) => item.id === project.id);
  const previous = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      if (previousFocus?.isConnected && previousFocus !== document.body) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
  }, [project.id]);

  const copyLink = async () => {
    const success = await copyTextToClipboard(window.location.href);
    setCopiedProject({ id: project.id, success });
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="project-dialog__panel" ref={panelRef}>
        <div className="dialog-topbar">
          <span className="dialog-topbar__status"><i className="status-dot" aria-hidden="true" />{project.status[language]}</span>
          <div className="dialog-topbar__actions">
            <span className="dialog-topbar__counter">{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
            <button ref={closeRef} className="icon-button dialog-close" type="button" onClick={onClose} aria-label={t.dialog.close} autoFocus>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={`dialog-hero${project.screenshot ? ' dialog-hero--with-image' : ''}`}>
          <div>
            <div className="project-categories">
              {project.categories.slice(0, 3).map((category) => <span key={category}>{categoryLabels[category][language]}</span>)}
            </div>
            <h2 id="project-dialog-title">{project.name}</h2>
            <p id="project-dialog-description" className="dialog-lead">{project.description[language]}</p>
            <div className="dialog-actions">
              {project.demo && (
                <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} aria-hidden="true" />{t.actions.demo}<ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              <a className="button button-ghost" href={project.repo} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />{t.actions.repository}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <button className="button button-ghost" type="button" onClick={copyLink}>
                <Copy size={16} aria-hidden="true" />{t.dialog.copyLink}
              </button>
            </div>
            <p className="dialog-share-status" role="status">
              {copiedProject?.id === project.id && (copiedProject.success ? t.dialog.copiedLink : t.dialog.copyFailed)}
            </p>
          </div>
          {project.screenshot && <div className="dialog-preview"><ProjectScreenshot screenshot={project.screenshot} /></div>}
        </div>

        {study && <section className="case-study" aria-labelledby="case-study-title">
          <h3 id="case-study-title">{t.dialog.caseStudy}</h3>
          <dl>
            <div><dt>{study.team ? 'What we built' : t.dialog.contribution}</dt><dd>{study.contribution[language]}</dd></div>
            <div><dt>{t.dialog.decision}</dt><dd>{study.decision[language]}</dd></div>
            {study.impact && <div><dt>{t.dialog.impact}</dt><dd>{study.impact[language]}</dd></div>}
            <div><dt>{t.dialog.tryIt}</dt><dd>{study.tryIt[language]}</dd></div>
          </dl>
        </section>}

        {project.gallery && <section className="project-gallery" aria-labelledby="project-gallery-title">
          <h3 id="project-gallery-title">{t.dialog.screenshots}</h3>
          <div className={`project-gallery__images${project.gallery.every((image) => (image.height ?? 0) > (image.width ?? 0)) ? ' project-gallery__images--portrait' : ''}`}>
            {project.gallery.map((image) => (
              <figure key={image.file}>
                <a
                  href={`${import.meta.env.BASE_URL}projects/${image.file}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.dialog.openScreenshot} — ${image.caption[language]}`}
                >
                  <ProjectScreenshot screenshot={image} />
                </a>
                <figcaption>{image.caption[language]}</figcaption>
              </figure>
            ))}
          </div>
        </section>}

        <div className="dialog-content">
          <section className="dialog-overview">
            <p className="dialog-label"><Layers3 size={16} aria-hidden="true" />{t.dialog.overview}</p>
            <p>{project.overview[language]}</p>
          </section>
          <section className="dialog-problem">
            <p className="dialog-label"><Lightbulb size={16} aria-hidden="true" />{t.dialog.problem}</p>
            <p>{project.problem[language]}</p>
          </section>
          <section className="dialog-features">
            <p className="dialog-label"><ListChecks size={16} aria-hidden="true" />{t.dialog.features}</p>
            <ul>{project.features[language].map((feature) => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul>
          </section>
          <section className="dialog-technical">
            <p className="dialog-label">{t.dialog.technical}</p>
            <ol>{project.technical[language].map((item, itemIndex) => <li key={item}><span>0{itemIndex + 1}</span>{item}</li>)}</ol>
          </section>
          <section className="dialog-technologies">
            <p className="dialog-label">{t.dialog.technologies}</p>
            <ul>{project.technologies.map((technology) => <li key={technology}><TechnologyLogo name={technology} size={16} />{technology}</li>)}</ul>
          </section>
          {project.credit && <aside className="dialog-credit"><strong>{t.dialog.credit}</strong><p>{project.credit[language]}</p></aside>}
        </div>

        <div className="dialog-footer">
          <a href={project.repo} target="_blank" rel="noreferrer">github.com/felipinhobxd/{project.repoName}<ArrowUpRight size={14} aria-hidden="true" /></a>
          {onNavigate && (
            <div className="dialog-nav">
              <button type="button" className="dialog-nav__button" onClick={() => onNavigate(previous)} aria-label={`${t.actions.previous}: ${previous.name}`}>
                <ArrowLeft size={16} aria-hidden="true" /><span>{previous.name}</span>
              </button>
              <button type="button" className="dialog-nav__button" onClick={() => onNavigate(next)} aria-label={`${t.actions.next}: ${next.name}`}>
                <span>{next.name}</span><ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
