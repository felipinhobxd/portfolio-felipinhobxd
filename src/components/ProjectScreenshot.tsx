import { useLanguage } from '../i18n';
import type { Project } from '../types';

export function ProjectScreenshot({ project }: { project: Project }) {
  const { language } = useLanguage();
  const screenshot = project.screenshot;
  if (!screenshot) return null;

  return (
    <img
      className="project-screenshot"
      src={`${import.meta.env.BASE_URL}projects/${screenshot.file}`}
      alt={screenshot.alt[language]}
      width={1360}
      height={850}
      loading="lazy"
      decoding="async"
    />
  );
}
