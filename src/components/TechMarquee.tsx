import { useLanguage } from '../i18n';
import { technologyGroups } from '../data/technologies';

const items = [...new Set(technologyGroups.flatMap((group) => group.items.map((item) => item.name)))];
const loop = [...items, ...items];

export function TechMarquee() {
  const { t } = useLanguage();
  return (
    <div className="tech-marquee" role="img" aria-label={t.marquee.label}>
      <div className="tech-marquee__track" aria-hidden="true">
        {loop.map((item, index) => (
          <span className="tech-marquee__item" key={`${item}-${index}`}>
            <span className="tech-marquee__dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
