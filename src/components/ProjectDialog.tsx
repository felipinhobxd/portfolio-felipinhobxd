import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, ExternalLink, Layers3, Lightbulb, ListChecks, X } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import type { Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { language, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="project-dialog__panel">
        <div className="dialog-topbar">
          <span className="dialog-index">PROJECT / {project.number}</span>
          <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label={t.dialog.close} autoFocus><X size={20} aria-hidden="true" /></button>
        </div>
        <div className="dialog-hero">
          <div>
            <div className="project-categories">{project.categories.slice(0, 3).map((category) => <span key={category}>{category}</span>)}</div>
            <h2 id="project-dialog-title">{project.name}</h2>
            <p className="dialog-repo-name">{project.repoName}</p>
            <p id="project-dialog-description" className="dialog-lead">{project.description[language]}</p>
            <div className="dialog-actions">
              {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" />{t.actions.demo}<ArrowUpRight size={14} aria-hidden="true" /></a>}
              <a className="button button-secondary" href={project.repo} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" />{t.actions.repository}<ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="dialog-preview"><ProjectPreview kind={project.preview} /><span>{t.projects.preview}</span></div>
        </div>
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
            <ol>{project.technical[language].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
          </section>
          <section className="dialog-technologies">
            <p className="dialog-label">{t.dialog.technologies}</p>
            <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </section>
          {project.credit && <aside className="dialog-credit"><strong>{t.dialog.credit}</strong><p>{project.credit[language]}</p></aside>}
        </div>
        <div className="dialog-footer">
          <span>{project.status[language]}</span>
          <a href={project.repo} target="_blank" rel="noreferrer">github.com/felipinhobxd/{project.repoName}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </dialog>
  );
}
