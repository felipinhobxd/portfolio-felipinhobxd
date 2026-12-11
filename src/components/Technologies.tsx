import { useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Braces, Check, Database, Globe2, Workflow, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';
import { technologyGroups } from '../data/technologies';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

const icons = [Braces, Globe2, Database, Wrench, Workflow];

function monogram(name: string) {
  const words = name.split(/[^A-Za-z0-9]+/).filter((word) => word && word !== 'e');
  const letters = words.length > 1 ? words.map((word) => word[0]).join('') : name.replace(/[^A-Za-z0-9]/g, '');
  return letters.slice(0, 2).toUpperCase();
}

export function Technologies() {
  const { language, t } = useLanguage();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useReveal<HTMLDivElement>(60);
  const allRef = useReveal<HTMLDivElement>(120);
  const group = technologyGroups[active];
  const Icon = icons[active] ?? Braces;

  const allTechnologies = useMemo(
    () => [...new Set(technologyGroups.flatMap((item) => item.items.map((tech) => tech.name)))],
    [],
  );

  const focusTab = (index: number) => {
    setActive(index);
    tabs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = technologyGroups.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    focusTab(next);
  };

  return (
    <section className="section technologies-section" id="technologies" aria-labelledby="technologies-title">
      <div className="container">
        <SectionHeading id="technologies-title" eyebrow={t.technologies.eyebrow} index="04" title={t.technologies.title} intro={t.technologies.intro} />

        <div className="stack-tabs" role="tablist" aria-label={t.technologies.tabsLabel}>
          {technologyGroups.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => { tabs.current[index] = element; }}
              id={`stack-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={`stack-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              className={active === index ? 'is-active' : ''}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.title[language]}
              <span className="stack-tabs__count">{item.items.length}</span>
            </button>
          ))}
        </div>

        <div
          className="stack-panel"
          id={`stack-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`stack-tab-${active}`}
          data-reveal
          ref={panelRef}
          key={group.id}
        >
          <div className="stack-panel__head">
            <span className="stack-panel__icon"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span>
            <div>
              <h3>{group.title[language]}</h3>
              <p>{group.description[language]}</p>
            </div>
            <span className="stack-panel__count">{String(group.items.length).padStart(2, '0')} {t.technologies.counter}</span>
          </div>
          <ul className="stack-items">
            {group.items.map((item, index) => (
              <li key={item.name} style={{ '--i': index } as CSSProperties}>
                <span className="stack-badge" aria-hidden="true">{monogram(item.name)}</span>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.note[language]}</span>
                </div>
                <Check size={15} className="stack-check" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>

        <div className="stack-all" data-reveal ref={allRef}>
          <span className="stack-all__label">{t.technologies.all}</span>
          <ul>{allTechnologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
