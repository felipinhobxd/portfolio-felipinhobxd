import { ArrowDown, ArrowUpRight, Zap } from 'lucide-react';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { useReveal } from '../hooks/useReveal';
import { Constellation } from './Constellation';
import { Github } from './GithubIcon';
import { BlackHoleCanvas } from './BlackHoleCanvas';

export function Hero() {
  const { t } = useLanguage();
  const titleRef = useReveal<HTMLHeadingElement>(50);
  const descriptionRef = useReveal<HTMLParagraphElement>(120);
  const actionsRef = useReveal<HTMLDivElement>(180);
  const visualRef = useReveal<HTMLDivElement>(260);

  return (
    <section className="hero hero--resume" id="top" aria-labelledby="hero-title">
      <Constellation />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-badge electrician-glow"><Zap size={14} aria-hidden="true" />{t.hero.badge}</p>
          <p className="hero-role" data-reveal>{t.hero.role}</p>
          <h1 id="hero-title" className="hero-title" data-reveal ref={titleRef}>
            Felipe <span>Veçoski</span>
          </h1>
          <p className="hero-tagline">{t.hero.headline} <span>{t.hero.headlineAccent}</span></p>
          <p className="hero-description" data-reveal ref={descriptionRef}>{t.hero.description}</p>

          <div className="hero-actions" data-reveal ref={actionsRef}>
            <a className="button button-primary" href="#projects">
              {t.hero.projects}<ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost hero-github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />{t.hero.github}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual" data-reveal ref={visualRef}>
          <div className="hero-photo">
            <BlackHoleCanvas />
            <span className="hero-particle hero-particle--one" aria-hidden="true" />
            <span className="hero-particle hero-particle--two" aria-hidden="true" />
            <span className="hero-particle hero-particle--three" aria-hidden="true" />
            <span className="hero-particle hero-particle--four" aria-hidden="true" />
            <span className="hero-particle hero-particle--five" aria-hidden="true" />
            <span className="hero-particle hero-particle--six" aria-hidden="true" />
            <img
              className="hero-profile-photo"
              src={`${import.meta.env.BASE_URL}avatar.png`}
              width="300"
              height="300"
              fetchPriority="high"
              decoding="async"
              alt={t.hero.avatar}
            />
          </div>
          <div className="hero-profile-facts" aria-label={t.about.factsTitle}>
            <p className="hero-profile-facts__title">{t.about.factsTitle}</p>
            <dl>
              {t.about.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd className={fact.label === 'Ambition' ? 'electrician-glow' : undefined}>{fact.value}</dd></div>)}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
