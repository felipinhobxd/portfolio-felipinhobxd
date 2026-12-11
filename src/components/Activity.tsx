import { ArrowUpRight, GitCommitHorizontal, GitFork, Star } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { GithubRepo } from '../types';
import { formatRepositoryDate } from '../lib/github';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

function ActivityItem({ repo, index }: { repo: GithubRepo; index: number }) {
  const { language, t } = useLanguage();
  const ref = useReveal<HTMLElement>(Math.min(index, 6) * 70);

  return (
    <article className="timeline-item" data-reveal ref={ref}>
      <time dateTime={repo.pushed_at}>{formatRepositoryDate(repo.pushed_at, language)}</time>
      <div className="timeline-content">
        <div className="timeline-content__head">
          <h3>{repo.name}</h3>
          {repo.fork && <span className="fork-badge"><GitFork size={11} aria-hidden="true" />{t.github.forkLabel}</span>}
          {repo.language && <span className="timeline-lang">{repo.language}</span>}
        </div>
        <p>{repo.description || t.github.noDescription}</p>
        <div className="timeline-content__meta">
          <span><Star size={13} aria-hidden="true" />{repo.stargazers_count} {t.activity.stars}</span>
          <span><GitFork size={13} aria-hidden="true" />{repo.forks_count}</span>
        </div>
      </div>
      <a className="icon-button timeline-link" href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`${t.activity.viewRepo}: ${repo.name}`}>
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </article>
  );
}

export function Activity({ repos }: { repos: GithubRepo[] }) {
  const { t } = useLanguage();
  const updates = [...repos]
    .filter((repo) => repo.name !== 'felipinhobxd')
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 6);

  return (
    <section className="section activity-section" id="activity" aria-labelledby="activity-title">
      <div className="container activity-layout">
        <div className="activity-heading">
          <SectionHeading id="activity-title" eyebrow={t.activity.eyebrow} index="06" title={t.activity.title} intro={t.activity.intro} />
          <p className="activity-source"><GitCommitHorizontal size={16} aria-hidden="true" />{t.activity.source}</p>
        </div>
        <div className="activity-timeline">
          {updates.map((repo, index) => <ActivityItem key={repo.id} repo={repo} index={index} />)}
          <p className="timeline-note">{t.activity.profileNote}</p>
        </div>
      </div>
    </section>
  );
}
