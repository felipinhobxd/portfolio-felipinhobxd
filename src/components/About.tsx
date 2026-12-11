import { Boxes, Cpu, GitBranch, ScanSearch, Telescope, UserRound } from 'lucide-react';
import { useLanguage } from '../i18n';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const icons = [UserRound, Boxes, Cpu, GitBranch, Telescope];

export function About() {
  const { language, t } = useLanguage();
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="about-title" kicker={t.about.kicker} title={t.about.title} intro={t.about.intro} />
        </Reveal>
        <div className="about-grid">
          {t.about.blocks.map((block, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={block.number} className={`about-card about-card--${index + 1}`} delay={index * 70}>
                <article>
                  <div className="about-card__top"><span>{block.number}</span><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></div>
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                  {index === 0 && <div className="about-signature" aria-hidden="true">FV<span>—</span>dev</div>}
                  {index === 2 && (
                    <ul className="interest-tags" aria-label="Interesses">
                      {(language === 'pt-BR' ? ['Software', 'Algoritmos', 'Automação', 'Hardware', 'Xadrez'] : ['Software', 'Algorithms', 'Automation', 'Hardware', 'Chess']).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
          <Reveal className="about-principle" delay={350}>
            <div><ScanSearch size={24} strokeWidth={1.4} aria-hidden="true" /><span>{t.about.principle}</span></div>
            <p>{t.about.principleText}</p>
            <div className="principle-track" aria-hidden="true"><span /><span /><span /><span /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
