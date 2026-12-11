import { useMemo } from 'react';
import { ArrowDown, ArrowUpRight, Braces, MousePointer2, Sparkles, TerminalSquare } from 'lucide-react';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { featuredProjects, projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { Constellation } from './Constellation';
import { Typewriter } from './Typewriter';
import { Github } from './GithubIcon';

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="hero-stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export function Hero({ repos }: { repos?: number }) {
  const { t } = useLanguage();
  const techCount = useMemo(() => new Set(projects.flatMap((project) => project.technologies)).size, []);
  const platforms = 3;

  const badgeRef = useReveal<HTMLParagraphElement>(0);
  const titleRef = useReveal<HTMLHeadingElement>(70);
  const typedRef = useReveal<HTMLParagraphElement>(140);
  const descriptionRef = useReveal<HTMLParagraphElement>(200);
  const actionsRef = useReveal<HTMLDivElement>(260);
  const statsRef = useReveal<HTMLDListElement>(320);
  const visualRef = useReveal<HTMLDivElement>(180);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Constellation />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-badge" data-reveal ref={badgeRef}>
            <span className="status-dot" aria-hidden="true" />
            {t.hero.badge}
            <span className="hero-badge__meta">2026</span>
          </p>

          <h1 id="hero-title" data-reveal ref={titleRef}>Felipe <span>Veçoski</span></h1>

          <p className="hero-typed" aria-hidden="true" data-reveal ref={typedRef}>
            <span className="hero-typed__prompt">&gt;_</span> {t.hero.typedPrefix} <Typewriter words={t.hero.typed} />
          </p>
          <p className="sr-only">{t.hero.typedLabel}</p>

          <p className="hero-description" data-reveal ref={descriptionRef}>{t.hero.description}</p>

          <div className="hero-actions" data-reveal ref={actionsRef}>
            <a className="button button-primary" href="#projects">
              {t.hero.projects}<ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost hero-github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />{t.hero.github}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <dl className="hero-stats" data-reveal ref={statsRef}>
            <HeroStat value={String(featuredProjects.length).padStart(2, '0')} label={t.hero.stats.projects} />
            {typeof repos === 'number' && <HeroStat value={String(repos).padStart(2, '0')} label={t.hero.stats.repos} />}
            <HeroStat value={String(techCount).padStart(2, '0')} label={t.hero.stats.tech} />
            <HeroStat value={String(platforms).padStart(2, '0')} label={t.hero.stats.platforms} />
          </dl>
        </div>

        <div className="hero-visual" data-reveal ref={visualRef}>
          <div className="hero-visual__halo" aria-hidden="true" />
          <div className="hero-visual__orbit" aria-hidden="true"><span /><span /><span /></div>

          <figure className="portrait-card">
            <div className="window-bar">
              <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
              <code>{t.hero.card.file}</code>
              <span className="portrait-status"><i className="status-dot" aria-hidden="true" />{t.hero.card.status}</span>
            </div>
            <div className="portrait-card__image">
              <div className="portrait-card__grid" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}avatar.png`}
                width="256"
                height="256"
                fetchPriority="high"
                alt={t.hero.avatar}
              />
            </div>
            <figcaption>
              <span className="portrait-card__handle">@felipinhobxd</span>
              <span className="portrait-card__focus">{t.hero.card.focus}: web · desktop</span>
            </figcaption>
          </figure>

          <div className="code-card" aria-hidden="true">
            <div className="code-card__bar">
              <span className="window-dots"><i /><i /><i /></span>
              <code>~/felipe</code>
            </div>
            <pre><code>{`const felipe = {
  foco: ['web', 'desktop'],
  stack: ['React', 'TS', 'Python'],
  estudando: 'sempre',
}`}</code></pre>
          </div>

          <span className="float-chip float-chip--a" aria-hidden="true"><Braces size={13} />React</span>
          <span className="float-chip float-chip--b" aria-hidden="true"><TerminalSquare size={13} />Python</span>
          <span className="float-chip float-chip--c" aria-hidden="true"><Sparkles size={13} />TypeScript</span>
        </div>
      </div>

      <a className="hero-scroll" href="#projects">
        <span>{t.hero.scroll}</span>
        <span className="hero-scroll__track" aria-hidden="true"><span className="hero-scroll__dot" /></span>
        <MousePointer2 size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
