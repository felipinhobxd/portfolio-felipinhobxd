import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { useReveal } from '../hooks/useReveal';
import { Constellation } from './Constellation';
import { Github } from './GithubIcon';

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
            <span className="hero-photo__ring" aria-hidden="true" />
            <span className="hero-photo__orbit hero-photo__orbit--one" aria-hidden="true" />
            <span className="hero-photo__orbit hero-photo__orbit--two" aria-hidden="true" />
            <img
              src={`${import.meta.env.BASE_URL}avatar.png`}
              width="418"
              height="418"
              fetchPriority="high"
              decoding="async"
              alt={t.hero.avatar}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
