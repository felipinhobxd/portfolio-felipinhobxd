import { Braces, Database, Globe2, Workflow, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';
import { technologyGroups } from '../data/technologies';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const icons = [Braces, Globe2, Database, Wrench, Workflow];

export function Technologies() {
  const { language, t } = useLanguage();
  return (
    <section className="section technologies-section" id="technologies" aria-labelledby="technologies-title">
      <div className="container">
        <Reveal><SectionHeading id="technologies-title" kicker={t.technologies.kicker} title={t.technologies.title} intro={t.technologies.intro} /></Reveal>
        <div className="technology-grid">
          {technologyGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.id} className={`technology-group technology-group--${index + 1}`} delay={index * 70}>
                <article>
                  <div className="technology-group__heading"><span><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></span><div><small>0{index + 1}</small><h3>{group.title[language]}</h3></div></div>
                  <p>{group.description[language]}</p>
                  <ul>{group.items.map((item) => <li key={item.name}><div><strong>{item.name}</strong><span>{item.note[language]}</span></div><span className="tech-node" aria-hidden="true" /></li>)}</ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
