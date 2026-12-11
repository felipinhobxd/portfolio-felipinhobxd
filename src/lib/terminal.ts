export const terminalCommands = ['help', 'about', 'projects', 'skills', 'github', 'contact', 'clear'] as const;
export type TerminalCommand = typeof terminalCommands[number];

export interface TerminalMessages {
  help: string;
  about: string;
  projects: string;
  skills: string;
  github: string;
  contact: string;
  invalid: (command: string) => string;
}

export type TerminalAction =
  | { type: 'clear' }
  | { type: 'section'; id: string }
  | { type: 'external'; url: string }
  | { type: 'projects' }
  | { type: 'none' };

export interface TerminalResult {
  output: string;
  kind: 'output' | 'error' | 'projects' | 'contact';
  action: TerminalAction;
}

export function normalizeTerminalCommand(input: string) {
  return input.trim().toLocaleLowerCase().split(/\s+/)[0] || '';
}

export function executeTerminalCommand(input: string, messages: TerminalMessages): TerminalResult {
  const command = normalizeTerminalCommand(input);
  switch (command) {
    case 'help': return { output: messages.help, kind: 'output', action: { type: 'none' } };
    case 'about': return { output: messages.about, kind: 'output', action: { type: 'section', id: 'about' } };
    case 'projects': return { output: messages.projects, kind: 'projects', action: { type: 'projects' } };
    case 'skills': return { output: messages.skills, kind: 'output', action: { type: 'none' } };
    case 'github': return { output: messages.github, kind: 'output', action: { type: 'external', url: 'https://github.com/felipinhobxd' } };
    case 'contact': return { output: messages.contact, kind: 'contact', action: { type: 'none' } };
    case 'clear': return { output: '', kind: 'output', action: { type: 'clear' } };
    default: return { output: messages.invalid(command || ' '), kind: 'error', action: { type: 'none' } };
  }
}
