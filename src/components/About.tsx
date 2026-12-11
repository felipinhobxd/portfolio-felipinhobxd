import { Bot, Cpu, Gamepad2, Sparkles, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const cardIcons = [Bot, Cpu, Gamepad2, Gamepad2, Wrench];

export function About() {
  const { t } = useLanguage();
  const copyRef = useReveal<HTMLDivElement>(80);

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-copy" data-reveal ref={copyRef}>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} index="01" title={t.about.title} />
          {t.about.paragraphs.map((paragraph) => <p key={paragraph} className="about-paragraph">{paragraph}</p>)}
          <div className="about-interest-grid" aria-label="Felipe's interests">
            {t.about.cards.map((card, index) => {
              const Icon = cardIcons[index] ?? Sparkles;
              return (
                <article className="about-interest" key={card.title}>
                  <span className="about-interest__icon"><Icon size={18} aria-hidden="true" /></span>
                  <div><h3>{card.title}</h3><p>{card.text}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
