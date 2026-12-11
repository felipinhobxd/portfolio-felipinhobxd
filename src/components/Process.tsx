import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowRight, Check, TerminalSquare } from 'lucide-react';
import { useLanguage } from '../i18n';
import { SectionHeading } from './SectionHeading';

export function Process() {
  const { t } = useLanguage();
  const steps = t.process.steps;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (index: number) => {
    setActive(index);
    tabs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = steps.length - 1;
    let next: number;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    focusTab(next);
  };

  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" eyebrow={t.process.eyebrow} index="03" title={t.process.title} intro={t.process.intro} />

        <div className="process-layout">
          <div className="process-tabs" role="tablist" aria-label={t.process.stepsLabel} aria-orientation="vertical">
            {steps.map((step, index) => (
              <button
                key={step.title}
                ref={(element) => { tabs.current[index] = element; }}
                id={`process-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls={`process-panel-${index}`}
                tabIndex={active === index ? 0 : -1}
                className={`process-tab${active === index ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span className="process-tab__index">0{index + 1}</span>
                <span className="process-tab__body">
                  <span className="process-tab__title">{step.title}</span>
                  <span className="process-tab__summary">{step.summary}</span>
                </span>
                <ArrowRight size={16} className="process-tab__arrow" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="process-panels">
            {steps.map((step, index) => (
              <div
                key={step.title}
                id={`process-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${index}`}
                hidden={active !== index}
                tabIndex={0}
                className="process-panel"
              >
                <span className="process-panel__number" aria-hidden="true">0{index + 1}</span>
                <div className="process-panel__head">
                  <code className="process-panel__file">{step.output}</code>
                  <h3>{step.title}</h3>
                  <p className="process-panel__detail">{step.detail}</p>
                </div>
                <ul className="process-panel__list">
                  {step.bullets.map((bullet) => (
                    <li key={bullet}><Check size={15} aria-hidden="true" />{bullet}</li>
                  ))}
                </ul>
                <div className="process-panel__footer">
                  <span><TerminalSquare size={14} aria-hidden="true" />{step.output}</span>
                  <span className="process-panel__step">{index + 1} / {steps.length}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
