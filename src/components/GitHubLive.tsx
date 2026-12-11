import { Activity, ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import type { GithubData } from '../types';
import { aggregateLanguages, formatRepositoryDate, getGithubStats, GITHUB_PROFILE_URL } from '../lib/github';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const languageColors: Record<string, string> = {
  TypeScript: '#60A5FA', JavaScript: '#7DD3FC', Python: '#3B82F6', PLpgSQL: '#2563EB', Java: '#8AB4F8', CSS: '#60A5FA', HTML: '#7DD3FC',
};

export function GitHubLive({ data }: { data: GithubData }) {
  const { language, t } = useLanguage();
  const stats = getGithubStats(data.repos);
  const languages = aggregateLanguages(data.languages).slice(0, 6);
  const recent = [...data.repos].filter((repo) => repo.name !== 'felipinhobxd').sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).slice(0, 3);
  const sourceLabel = data.source === 'live' ? t.github.live : data.source === 'cache' ? t.github.cache : data.source === 'fallback' ? t.github.fallback : t.github.loading;

  return (
    <section className="section github-section" id="github-data" aria-labelledby="github-title">
      <div className="github-grid-bg" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            id="github-title"
            kicker={t.github.kicker}
            title={t.github.title}
            intro={t.github.intro}
            aside={<button className="data-source" type="button" onClick={data.refresh} disabled={data.refreshing} title={t.actions.refresh}><span className={`status-dot ${data.source === 'fallback' ? 'is-muted' : ''}`} /><span>{data.refreshing ? t.github.loading : sourceLabel}</span><RefreshCw size={14} className={data.refreshing ? 'is-spinning' : ''} aria-hidden="true" /></button>}
          />
        </Reveal>
        {data.error && <p className="data-error" role="status">{t.github.error}</p>}
        <div className="github-stats">
          <Reveal delay={0}><div className="stat-card"><span><Github size={17} aria-hidden="true" />01</span><strong>{String(stats.repositories).padStart(2, '0')}</strong><p>{t.github.repositories}</p></div></Reveal>
          <Reveal delay={70}><div className="stat-card"><span><Star size={17} aria-hidden="true" />02</span><strong>{String(stats.stars).padStart(2, '0')}</strong><p>{t.github.stars}</p></div></Reveal>
          <Reveal delay={140}><div className="stat-card"><span><GitFork size={17} aria-hidden="true" />03</span><strong>{String(stats.forks).padStart(2, '0')}</strong><p>{t.github.forks}</p></div></Reveal>
          <Reveal delay={210}><div className="stat-card stat-card--date"><span><Activity size={17} aria-hidden="true" />04</span><strong>{formatRepositoryDate(stats.latestPush, language)}</strong><p>{t.github.latest}</p></div></Reveal>
        </div>
        <div className="github-data-grid">
          <Reveal className="language-panel">
            <div className="panel-heading"><div><span>API / LANGUAGES</span><h3>{t.github.languages}</h3></div><Github size={20} strokeWidth={1.4} aria-hidden="true" /></div>
            <div className="language-chart">
              <div className="language-stacked-bar" role="img" aria-label={languages.map((item) => `${item.name}: ${item.percentage.toFixed(1)}%`).join(', ')}>
                {languages.map((item) => <span key={item.name} style={{ width: `${item.percentage}%`, backgroundColor: languageColors[item.name] || '#12366A' }} />)}
              </div>
              <ul>{languages.map((item, index) => <li key={item.name}><span className="language-rank">0{index + 1}</span><i style={{ backgroundColor: languageColors[item.name] || '#12366A' }} /><strong>{item.name}</strong><span>{item.percentage.toFixed(1)}%</span></li>)}</ul>
            </div>
            <p className="panel-note">{t.github.languagesNote}</p>
          </Reveal>
          <Reveal className="recent-panel" delay={100}>
            <div className="panel-heading"><div><span>API / RECENT</span><h3>{t.github.recent}</h3></div><Activity size={20} strokeWidth={1.4} aria-hidden="true" /></div>
            <ul className="recent-repos">
              {recent.map((repo) => <li key={repo.id}><a href={repo.html_url} target="_blank" rel="noreferrer"><span className="repo-indicator" aria-hidden="true" /><div><strong>{repo.name}</strong><span>{repo.language || 'Markdown'}{repo.fork ? ` · ${t.github.forkLabel}` : ''}</span></div><time dateTime={repo.pushed_at}>{formatRepositoryDate(repo.pushed_at, language)}</time><ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
            </ul>
            <a className="text-link" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">{t.github.viewAll}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </Reveal>
        </div>
        <p className="data-timestamp" aria-live="polite">{data.refreshing ? t.github.loading : `${sourceLabel} · ${data.updatedAt ? formatRepositoryDate(data.updatedAt, language) : ''}`}</p>
      </div>
    </section>
  );
}
