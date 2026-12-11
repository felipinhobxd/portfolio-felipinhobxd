import { useLanguage } from '../i18n';
import type { ProjectImage } from '../types';

export function ProjectScreenshot({ screenshot }: { screenshot: ProjectImage }) {
  const { language } = useLanguage();

  return (
    <img
      className="project-screenshot"
      src={`${import.meta.env.BASE_URL}projects/${screenshot.file}`}
      alt={screenshot.alt[language]}
      width={screenshot.width ?? 1360}
      height={screenshot.height ?? 850}
      loading="lazy"
      decoding="async"
    />
  );
}
