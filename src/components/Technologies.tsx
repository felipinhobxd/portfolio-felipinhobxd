import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { ArrowUpRight, Braces, Database, Globe2, Workflow, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';
import { technologyGroups } from '../data/technologies';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';
import { TechnologyLogo } from './BrandIcon';
import { projects } from '../data/projects';
import type { Project } from '../types';

const icons = [Braces, Globe2, Database, Wrench, Workflow];
const exampleIds: Record<string, string> = {
  JavaScript: 'move-by-move', TypeScript: 'origami', Python: 'chat-plays', SQL: 'no-meu-bairro',
  React: 'origami', 'Next.js': 'leilao-pokemon', 'HTML & CSS': 'move-by-move', PWA: 'no-meu-bairro',
  'Node.js': 'leilao-pokemon', Supabase: 'no-meu-bairro', PostgreSQL: 'no-meu-bairro', 'PL/pgSQL': 'no-meu-bairro',
  'Git & GitHub': 'origami', Playwright: 'move-by-move', Vercel: 'origami', 'GitHub Actions': 'sindrome-overlay',
  'Twitch & YouTube': 'chat-plays', OBS: 'chat-deus', Baileys: 'leilao-pokemon', 'Windows API': 'chat-plays',
  Pyodide: 'origami',
};

export function Technologies({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const { language, t } = useLanguage();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useReveal<HTMLDivElement>(60);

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
        <SectionHeading id="technologies-title" eyebrow={t.technologies.eyebrow} index="03" title={t.technologies.title} intro={t.technologies.intro} />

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
            </button>
          ))}
        </div>

        <div ref={panelRef} data-reveal>
          {technologyGroups.map((group, groupIndex) => {
            const Icon = icons[groupIndex] ?? Braces;
            return (
              <div
                key={group.id}
                className="stack-panel"
                id={`stack-panel-${groupIndex}`}
                role="tabpanel"
                aria-labelledby={`stack-tab-${groupIndex}`}
                hidden={active !== groupIndex}
              >
                <div className="stack-panel__head">
                  <span className="stack-panel__icon"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span>
                  <div>
                    <h3>{group.title[language]}</h3>
                    <p>{group.description[language]}</p>
                  </div>
                </div>
                <ul className="stack-items">
                  {group.items.map((item, index) => {
                    const example = projects.find((project) => project.id === exampleIds[item.name]);
                    return (
                      <li key={item.name} style={{ '--i': index } as CSSProperties}>
                        <span className="stack-logo"><TechnologyLogo name={item.name} size={22} /></span>
                        <div>
                          <strong>{item.name}</strong>
                          <span>{item.note[language]}</span>
                          {example && <button className="stack-example" type="button" onClick={() => onOpenProject(example)} aria-label={`See ${item.name} in ${example.name}`}>
                            {example.name}<ArrowUpRight size={13} aria-hidden="true" />
                          </button>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
