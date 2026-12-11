import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { useReveal } from '../hooks/useReveal';
import { Github } from './GithubIcon';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { t } = useLanguage();
  const cardRef = useReveal<HTMLElement>(0);
  const copyRef = useReveal<HTMLDivElement>(80);

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <aside className="about-card" data-reveal ref={cardRef}>
          <div className="about-card__glow" aria-hidden="true" />
          <div className="about-card__head">
            <div>
              <strong>Felipe Veçoski</strong>
              <span>@felipinhobxd</span>
            </div>
          </div>
          <p className="about-card__role">{t.hero.role}</p>
          <p className="about-card__label">{t.about.factsTitle}</p>
          <dl className="about-facts">
            {t.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a className="about-card__link" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
            <Github size={17} aria-hidden="true" />
            <span>github.com/felipinhobxd</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </aside>

        <div className="about-copy" data-reveal ref={copyRef}>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} index="01" title={t.about.title} />
          {t.about.paragraphs.map((paragraph) => <p key={paragraph} className="about-paragraph">{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
