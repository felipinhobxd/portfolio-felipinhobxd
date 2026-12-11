import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

export function SectionHeading({ id, eyebrow, index, title, intro, aside }: {
  id?: string;
  eyebrow?: string;
  index?: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
}) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div className="section-heading" data-reveal ref={ref}>
      <div className="section-heading__main">
        {eyebrow && (
          <p className="eyebrow">
            {index && <span className="eyebrow__index">{index}</span>}
            <span>{eyebrow}</span>
          </p>
        )}
      <h2 id={id} tabIndex={-1}>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
      {aside && <div className="section-heading__aside">{aside}</div>}
    </div>
  );
}
