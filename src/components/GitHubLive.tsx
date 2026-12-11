import { useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { Activity, ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import type { GithubData } from '../types';
import { aggregateLanguages, formatRepositoryDate, getGithubStats } from '../lib/github';
import { useCountUp } from '../hooks/useCountUp';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const languageColors: Record<string, string> = {
  TypeScript: '#6b9eee', JavaScript: '#d5b548', Python: '#50978b', PLpgSQL: '#ae87c5', Java: '#ba7648', CSS: '#ad91db', HTML: '#d28467',
};

function StatCard({ icon: Icon, value, label, index }: {
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  value: number;
  label: string;
  index: number;
}) {
  const revealRef = useReveal<HTMLDivElement>(index * 70);
  const { ref: countRef, value: display } = useCountUp(value);

  return (
    <div className="stat-card" data-reveal ref={revealRef}>
      <span className="stat-card__top"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><Icon size={17} aria-hidden="true" /></span>
      <strong ref={countRef}>{String(display).padStart(2, '0')}</strong>
      <span className="stat-card__caption">{label}</span>
    </div>
  );
}

export function GitHubLive({ data }: { data: GithubData }) {
  const { language, t } = useLanguage();
  const [hovered, setHovered] = useState<string | null>(null);
  const stats = getGithubStats(data.repos);
  const languages = aggregateLanguages(data.languages).slice(0, 6);
  const sourceLabel = data.source === 'live' ? t.github.live : data.source === 'cache' ? t.github.cache : data.source === 'fallback' ? t.github.fallback : t.github.loading;
  const latestRepo = [...data.repos]
    .filter((repo) => repo.name !== 'felipinhobxd')
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0];
  const latestRef = useReveal<HTMLDivElement>(80);

  return (
    <section className="section github-section" id="github-data" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading
          id="github-title"
          eyebrow={t.github.eyebrow}
          index="04"
          title={t.github.title}
          intro={t.github.intro}
          aside={(
            <button className="data-source" type="button" onClick={data.refresh} disabled={data.refreshing} title={t.actions.refresh}>
              <span className={`status-dot ${data.source === 'fallback' ? 'is-muted' : ''}`} aria-hidden="true" />
              <span>{data.refreshing ? t.github.loading : sourceLabel}</span>
              <RefreshCw size={14} className={data.refreshing ? 'is-spinning' : ''} aria-hidden="true" />
            </button>
          )}
        />

        {data.error && <p className="data-error" role="status">{t.github.error}</p>}

        <div className="github-stats">
          <StatCard icon={Github} value={stats.repositories} label={t.github.repositories} index={0} />
          <StatCard icon={Star} value={stats.stars} label={t.github.stars} index={1} />
          <StatCard icon={GitFork} value={stats.forks} label={t.github.forks} index={2} />
          <div className="stat-card stat-card--date">
            <span className="stat-card__top"><span aria-hidden="true">04</span><Activity size={17} aria-hidden="true" /></span>
            <strong>{formatRepositoryDate(stats.latestPush, language)}</strong>
            <span className="stat-card__caption">{t.github.latest}</span>
          </div>
        </div>

        <div className="github-data-grid">
          <div className="language-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-heading__eyebrow">{t.github.eyebrow}</span>
                <h3>{t.github.languages}</h3>
              </div>
              <Github size={20} strokeWidth={1.4} aria-hidden="true" />
            </div>

            <div className="language-chart">
              <div className="language-stacked-bar" role="img" aria-label={languages.map((item) => `${item.name}: ${item.percentage.toFixed(1)}%`).join(', ')}>
                {languages.map((item, index) => (
                  <span
                    key={item.name}
                    className={hovered && hovered !== item.name ? 'is-dimmed' : ''}
                    style={{ width: `${item.percentage}%`, backgroundColor: languageColors[item.name] || '#6b9eee', animationDelay: `${index * 80}ms` }}
                  />
                ))}
              </div>
              <ul>
                {languages.map((item) => (
                  <li
                    key={item.name}
                    className={hovered === item.name ? 'is-active' : ''}
                    onMouseEnter={() => setHovered(item.name)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <i style={{ backgroundColor: languageColors[item.name] || '#6b9eee' }} aria-hidden="true" />
                    <strong>{item.name}</strong>
                    <span>{item.percentage.toFixed(1)}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="panel-note">{t.github.languagesNote}</p>
          </div>

          {latestRepo && (
            <div className="latest-repo" data-reveal ref={latestRef}>
              <span className="latest-repo__eyebrow">{t.github.latestRepo}</span>
              <h3>{latestRepo.name}</h3>
              <p>{latestRepo.description || t.github.noDescription}</p>
              <div className="latest-repo__meta">
                <span>{t.github.pushed} {formatRepositoryDate(latestRepo.pushed_at, language)}</span>
                {latestRepo.language && <span className="latest-repo__lang">{latestRepo.language}</span>}
                <span><Star size={13} aria-hidden="true" />{latestRepo.stargazers_count}</span>
              </div>
              <a className="latest-repo__link" href={latestRepo.html_url} target="_blank" rel="noreferrer">
                {t.github.openRepo}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div className="github-footer">
          <p className="data-timestamp" aria-live="polite">{data.refreshing ? t.github.loading : `${sourceLabel} · ${data.updatedAt ? formatRepositoryDate(data.updatedAt, language) : ''}`}</p>
          <a className="text-link" href="https://github.com/felipinhobxd?tab=repositories" target="_blank" rel="noreferrer">{t.github.viewAll}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
