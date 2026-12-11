import type { ReactNode } from 'react';

export function SectionHeading({ id, kicker, title, intro, aside }: { id?: string; kicker: string; title: string; intro?: string; aside?: ReactNode }) {
  return (
    <div className="section-heading">
      <div>
        <p className="kicker"><span aria-hidden="true" />{kicker}</p>
        <h2 id={id}>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
      {aside && <div className="section-heading__aside">{aside}</div>}
    </div>
  );
}
