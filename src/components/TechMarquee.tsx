import { useLanguage } from '../i18n';
import { TechnologyLogo } from './BrandIcon';

const items = [
  'TypeScript',
  'Python',
  'SQL',
  'React',
  'Next.js',
  'HTML & CSS',
  'PWA',
  'Node.js',
  'Supabase',
  'PostgreSQL',
  'PL/pgSQL',
  'Git & GitHub',
  'Playwright',
  'Vercel',
  'GitHub Actions',
  'Twitch',
];

const loop = [...items, ...items];

export function TechMarquee() {
  const { t } = useLanguage();
  return (
    <div className="tech-marquee" role="img" aria-label={t.marquee.label}>
      <div className="tech-marquee__track" aria-hidden="true">
        {loop.map((item, index) => (
          <span className="tech-marquee__item" key={`${item}-${index}`}>
            <TechnologyLogo name={item} size={21} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
