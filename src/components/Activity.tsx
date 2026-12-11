import { ArrowUpRight, GitCommitHorizontal, GitFork } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { GithubRepo } from '../types';
import { formatRepositoryDate } from '../lib/github';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Activity({ repos }: { repos: GithubRepo[] }) {
  const { language, t } = useLanguage();
  const updates = [...repos]
    .filter((repo) => repo.name !== 'felipinhobxd')
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 6);

  return (
    <section className="section activity-section" id="activity" aria-labelledby="activity-title">
      <div className="container activity-layout">
        <Reveal className="activity-heading"><SectionHeading id="activity-title" kicker={t.activity.kicker} title={t.activity.title} intro={t.activity.intro} /><p className="activity-source"><GitCommitHorizontal size={16} aria-hidden="true" />{t.activity.source}</p></Reveal>
        <div className="activity-timeline">
          {updates.map((repo, index) => (
            <Reveal key={repo.id} delay={index * 60}>
              <article className="timeline-item">
                <div className="timeline-marker"><span /><i /></div>
                <time dateTime={repo.pushed_at}>{formatRepositoryDate(repo.pushed_at, language)}</time>
                <div className="timeline-content">
                  <div><span className="timeline-index">{String(index + 1).padStart(2, '0')}</span><h3>{repo.name}</h3>{repo.fork && <span className="fork-badge"><GitFork size={11} aria-hidden="true" />{t.github.forkLabel}</span>}</div>
                  <p>{repo.description || t.github.noDescription}</p>
                  <span className="timeline-meta">{repo.language || 'Text'} · {t.activity.push}</span>
                </div>
                <a className="icon-button" href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`${t.activity.viewRepo}: ${repo.name}`}><ArrowUpRight size={17} aria-hidden="true" /></a>
              </article>
            </Reveal>
          ))}
          <p className="timeline-note">{t.activity.profileNote}</p>
        </div>
      </div>
    </section>
  );
}
