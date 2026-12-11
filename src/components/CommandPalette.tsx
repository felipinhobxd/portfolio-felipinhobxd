import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Braces, Code2, Copy, CornerDownLeft, ExternalLink, FolderGit2, Home, Languages, Mail, Moon, Route, Search, Sun, TerminalSquare, UserRound, X } from 'lucide-react';
import { Github } from './GithubIcon';
import type { ComponentType, SVGProps } from 'react';
import { useLanguage } from '../i18n';
import { projects } from '../data/projects';
import type { Project, Theme } from '../types';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { CONTACT_EMAIL, copyTextToClipboard } from '../lib/contact';
import { notify } from '../lib/toast';

interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: string;
  keywords: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  action: () => void;
}

interface CommandPaletteProps {
  theme: Theme;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenProject: (project: Project) => void;
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
}

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function CommandPalette({ theme, onClose, onToggleTheme, onOpenProject }: CommandPaletteProps) {
  const { language, setLanguage, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const items = useMemo<CommandItem[]>(() => {
    const navigation = [
      { id: 'top', label: 'Home', description: 'Felipe Veçoski', icon: Home },
      { id: 'about', label: t.nav.about, description: t.about.title, icon: UserRound },
      { id: 'projects', label: t.nav.projects, description: t.projects.title, icon: FolderGit2 },
      { id: 'process', label: t.nav.process, description: t.process.title, icon: Route },
      { id: 'technologies', label: t.nav.stack, description: t.technologies.title, icon: Braces },
      { id: 'activity', label: t.nav.activity, description: t.activity.title, icon: Code2 },
      { id: 'terminal', label: 'Terminal', description: t.terminal.intro, icon: TerminalSquare },
    ].map((item): CommandItem => ({
      ...item,
      group: t.palette.navigation,
      keywords: `${item.id} ${item.description}`,
      action: () => navigate(item.id),
    }));

    const projectCommands = projects.flatMap((project): CommandItem[] => {
      const details: CommandItem = {
        id: `project-${project.id}`,
        label: project.name,
        description: project.description[language],
        group: t.palette.projects,
        keywords: `${project.repoName} ${project.technologies.join(' ')}`,
        icon: FolderGit2,
        action: () => onOpenProject(project),
      };
      if (!project.demo) return [details];
      return [details, {
        id: `demo-${project.id}`,
        label: `${t.actions.demo} — ${project.name}`,
        description: project.demo,
        group: t.palette.projects,
        keywords: `demo live ${project.repoName}`,
        icon: ExternalLink,
        action: () => openExternal(project.demo!),
      }];
    });

    const actions: CommandItem[] = [
      { id: 'github', label: t.actions.github, description: '@felipinhobxd', group: t.palette.actions, keywords: 'profile perfil repository repositório', icon: Github, action: () => openExternal(GITHUB_PROFILE_URL) },
      { id: 'email', label: CONTACT_EMAIL, description: t.footer.title, group: t.palette.actions, keywords: 'email e-mail contato contact mail', icon: Mail, action: () => { window.location.href = `mailto:${CONTACT_EMAIL}`; } },
      { id: 'copy-email', label: t.palette.copyEmail, description: CONTACT_EMAIL, group: t.palette.actions, keywords: 'copiar clipboard email e-mail', icon: Copy, action: () => { void copyTextToClipboard(CONTACT_EMAIL).then((copied) => { if (copied) notify(t.palette.emailCopied); }); } },
      { id: 'theme', label: theme === 'dark' ? t.palette.light : t.palette.dark, description: t.actions.theme, group: t.palette.actions, keywords: 'dark light tema claro escuro', icon: theme === 'dark' ? Sun : Moon, action: onToggleTheme },
      { id: 'language', label: language === 'pt-BR' ? t.palette.english : t.palette.portuguese, description: 'Português / English', group: t.palette.actions, keywords: 'idioma language english português pt en', icon: Languages, action: () => setLanguage(language === 'pt-BR' ? 'en' : 'pt-BR') },
    ];
    return [...navigation, ...actions, ...projectCommands];
  }, [language, onOpenProject, onToggleTheme, setLanguage, t, theme]);

  const filtered = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    if (!normalizedQuery) return items;
    return items.filter((item) => normalize(`${item.label} ${item.description} ${item.keywords}`).includes(normalizedQuery));
  }, [items, query]);

  const groupedCommands: { name: string; items: { item: CommandItem; index: number }[] }[] = [];
  filtered.forEach((item, index) => {
    const lastGroup = groupedCommands.at(-1);
    if (!lastGroup || lastGroup.name !== item.group) groupedCommands.push({ name: item.group, items: [] });
    groupedCommands.at(-1)?.items.push({ item, index });
  });

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selected]);

  const execute = (item: CommandItem | undefined) => {
    if (!item) return;
    onClose();
    item.action();
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setSelected((current) => filtered.length ? (current + 1) % filtered.length : 0); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setSelected((current) => filtered.length ? (current - 1 + filtered.length) % filtered.length : 0); }
    else if (event.key === 'Home') { event.preventDefault(); setSelected(0); }
    else if (event.key === 'End') { event.preventDefault(); setSelected(Math.max(0, filtered.length - 1)); }
    else if (event.key === 'Enter') { event.preventDefault(); execute(filtered[selected]); }
  };

  return (
    <dialog ref={dialogRef} className="command-dialog" aria-labelledby="command-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="command-panel">
        <h2 id="command-title" className="sr-only">{t.palette.title}</h2>
        <div className="command-search"><Search size={20} aria-hidden="true" /><input ref={inputRef} role="combobox" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list" aria-activedescendant={filtered[selected] ? `command-${filtered[selected].id}` : undefined} aria-label={t.palette.label} value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }} onKeyDown={onInputKeyDown} placeholder={t.palette.placeholder} autoComplete="off" /><button className="icon-button" type="button" onClick={onClose} aria-label={t.actions.close}><X size={18} aria-hidden="true" /></button></div>
        <div className="command-context"><span>{t.palette.title}</span><kbd>ESC</kbd></div>
        {filtered.length ? (
          <div className="command-results" id="command-results" role="listbox" ref={listRef} aria-label={t.palette.title}>
            {groupedCommands.map((group) => (
              <div className="command-result-group" role="group" aria-label={group.name} key={`${group.name}-${group.items[0].item.id}`}>
                <span className="command-group-label" aria-hidden="true">{group.name}</span>
                {group.items.map(({ item, index }) => {
                  const Icon = item.icon;
                  return (
                    <button id={`command-${item.id}`} key={item.id} type="button" role="option" aria-selected={selected === index} className={selected === index ? 'is-selected' : ''} onMouseEnter={() => setSelected(index)} onClick={() => execute(item)}>
                      <span className="command-icon"><Icon size={17} aria-hidden="true" /></span><span className="command-copy"><strong>{item.label}</strong><small>{item.description}</small></span>{selected === index ? <CornerDownLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ) : <div className="command-empty"><Search size={24} aria-hidden="true" /><p>{t.palette.empty}</p></div>}
        <div className="command-footer"><span><ArrowUp size={12} aria-hidden="true" /><ArrowDown size={12} aria-hidden="true" />{t.palette.hint}</span><span><CornerDownLeft size={12} aria-hidden="true" />{t.palette.open}</span><span><kbd>esc</kbd>{t.palette.close}</span></div>
      </div>
    </dialog>
  );
}
