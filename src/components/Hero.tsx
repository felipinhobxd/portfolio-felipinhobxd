import { ArrowDown, ArrowUpRight, Mail, Zap } from 'lucide-react';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { CONTACT_EMAIL } from '../lib/contact';
import { Constellation } from './Constellation';
import { Github } from './GithubIcon';
import { BlackHoleCanvas } from './BlackHoleCanvas';
import { ElectricianEffect } from './ElectricianEffect';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero hero--resume" id="top" aria-labelledby="hero-title">
      <Constellation />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-badge">
            <Zap size={14} aria-hidden="true" />
            <span>{t.hero.badgeLead} ·</span>
            <ElectricianEffect variant="badge">{t.hero.badgeAccent}</ElectricianEffect>
          </p>
          <h1 id="hero-title" className="hero-title" tabIndex={-1}>
            Felipe <span>Veçoski</span>
          </h1>
          <p className="hero-tagline">{t.hero.headline} <span>{t.hero.headlineAccent}</span></p>
          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {t.hero.projects}<ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost hero-github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />{t.hero.github}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <a className="hero-contact-link" href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={15} aria-hidden="true" />
            {t.hero.contact}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div className="hero-proof" aria-label={t.hero.proofLabel}>
            <span><strong>7</strong>{t.hero.proof.projects}</span>
            <span><strong>16</strong>{t.hero.proof.repositories}</span>
            <span><strong>CI + A11y</strong>{t.hero.proof.quality}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <BlackHoleCanvas />
            <img
              className="hero-profile-photo"
              src={`${import.meta.env.BASE_URL}avatar.png`}
              width="300"
              height="300"
              fetchPriority="high"
              decoding="async"
              alt="Portrait of Felipe Veçoski"
            />
          </div>
          <div className="hero-profile-facts" aria-label={t.about.factsTitle}>
            <p className="hero-profile-facts__title">{t.about.factsTitle}</p>
            <dl>
              {t.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.label === 'Ambition' ? <ElectricianEffect>{fact.value}</ElectricianEffect> : fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
