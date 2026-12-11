import { useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowUpRight, ChevronRight, CircleHelp, Mail, RotateCcw, TerminalSquare } from 'lucide-react';
import { Github } from './GithubIcon';
import { CopyEmailButton } from './CopyEmailButton';
import { CONTACT_EMAIL } from '../lib/contact';
import { useLanguage } from '../i18n';
import { projects } from '../data/projects';
import { technologyGroups } from '../data/technologies';
import type { Project } from '../types';
import { executeTerminalCommand } from '../lib/terminal';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';

interface TerminalEntry {
  id: number;
  type: 'command' | 'output' | 'error' | 'projects' | 'contact';
  text: string;
}

function buildHelp() {
  return 'Available commands:\n  help       list commands\n  about      introduce Felipe and open the section\n  projects   list clickable projects\n  skills     show verified technologies\n  github     open GitHub profile\n  contact    show contact channel\n  clear      clear the terminal';
}

export function Terminal({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const { language, t } = useLanguage();
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    { id: 0, type: 'output', text: t.terminal.welcome },
    { id: -1, type: 'output', text: buildHelp() },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const shellRef = useReveal<HTMLDivElement>(40);

  const messages = useMemo(() => ({
    help: buildHelp(),
    about: t.about.paragraphs[0],
    projects: 'Select a project to open its details:',
    skills: technologyGroups.map((group) => `${group.title[language]}: ${group.items.map((item) => item.name).join(', ')}`).join('\n'),
    github: 'Opening github.com/felipinhobxd in a new tab…',
    contact: 'Confirmed public channels: felipinhovecoski@gmail.com and GitHub @felipinhobxd.',
    invalid: (command: string) => `Command not found: ${command}\nType help to see available commands.`,
  }), [language, t]);

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (!command) return;
    const result = executeTerminalCommand(command, messages);
    setHistory((current) => [...current.filter((item) => item !== command), command].slice(-50));
    setHistoryIndex(-1);
    setInput('');

    if (result.action.type === 'clear') {
      setEntries([]);
      return;
    }

    const commandEntry: TerminalEntry = { id: nextId.current++, type: 'command', text: command };
    const outputEntry: TerminalEntry = { id: nextId.current++, type: result.kind, text: result.output };
    setEntries((current) => [...current, commandEntry, outputEntry].slice(-80));
    requestAnimationFrame(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; });

    if (result.action.type === 'section') {
      document.getElementById(result.action.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else if (result.action.type === 'external') {
      window.open(result.action.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const index = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < 0) return;
      const index = historyIndex + 1;
      if (index >= history.length) { setHistoryIndex(-1); setInput(''); }
      else { setHistoryIndex(index); setInput(history[index]); }
    }
  };

  return (
    <section className="section terminal-section" id="terminal" aria-labelledby="terminal-title">
      <div className="container">
        <SectionHeading id="terminal-title" eyebrow={t.terminal.eyebrow} index="08" title={t.terminal.title} intro={t.terminal.intro} />

        <div className="terminal-shell" data-reveal ref={shellRef}>
          <div className="terminal-topbar">
            <div className="window-dots" aria-hidden="true"><span /><span /><span /></div>
            <span className="terminal-topbar__title"><TerminalSquare size={14} aria-hidden="true" />felipe@portfolio: ~/explore</span>
            <div className="terminal-topbar__actions">
              <span className="terminal-status"><i aria-hidden="true" />online</span>
              <button className="icon-button" type="button" onClick={() => setEntries([])} aria-label={t.terminal.clearLabel} title={t.terminal.clearLabel}>
                <RotateCcw size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="terminal-body" onClick={(event) => { if (!(event.target as HTMLElement).closest('button, a')) inputRef.current?.focus(); }}>
            <div className="terminal-log" ref={logRef} role="log" aria-live="polite" aria-label={t.terminal.history}>
              {entries.map((entry) => (
                <div key={entry.id} className={`terminal-entry terminal-entry--${entry.type}`}>
                  {entry.type === 'command' ? (
                    <><span className="terminal-prompt">felipe@fv <b>~</b> $</span><code>{entry.text}</code></>
                  ) : (
                    <div className="terminal-output">
                      <span>{entry.text}</span>
                      {entry.type === 'projects' && (
                        <div className="terminal-projects">
                          {projects.map((project) => (
                            <button key={project.id} type="button" onClick={() => onOpenProject(project)}>
                              <ChevronRight size={13} aria-hidden="true" />
                              <span>{project.name}</span>
                              <small>{project.repoName}</small>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      )}
                      {entry.type === 'contact' && (
                        <div className="terminal-contact-links">
                          <a href={`mailto:${CONTACT_EMAIL}`}><Mail size={14} aria-hidden="true" />{CONTACT_EMAIL}<ArrowUpRight size={13} aria-hidden="true" /></a>
                          <CopyEmailButton compact />
                          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer"><Github size={14} aria-hidden="true" />github.com/felipinhobxd<ArrowUpRight size={13} aria-hidden="true" /></a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <form className="terminal-input-row" onSubmit={(event) => { event.preventDefault(); runCommand(input); }}>
              <label className="terminal-prompt" htmlFor="terminal-input">felipe@fv <b>~</b> $</label>
              <input ref={inputRef} id="terminal-input" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder={t.terminal.placeholder} aria-label={t.terminal.inputLabel} autoComplete="off" autoCapitalize="off" spellCheck={false} />
              <button type="submit" aria-label={t.terminal.execute}><ChevronRight size={18} aria-hidden="true" /></button>
            </form>
          </div>
          <div className="terminal-quick">
            <span><CircleHelp size={13} aria-hidden="true" />{t.terminal.quick}</span>
            <div>{['help', 'projects', 'skills', 'contact'].map((command) => <button key={command} type="button" onClick={() => { runCommand(command); inputRef.current?.focus(); }}>{command}</button>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
