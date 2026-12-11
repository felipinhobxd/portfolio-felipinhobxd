import { describe, expect, it } from 'vitest';
import { executeTerminalCommand, normalizeTerminalCommand, terminalCommands } from '../../src/lib/terminal';

const messages = {
  help: 'help output', about: 'about output', projects: 'projects output', skills: 'skills output', github: 'github output', contact: 'contact output',
  invalid: (command: string) => `invalid: ${command}`,
};

describe('terminal command engine', () => {
  it('normalizes casing and whitespace', () => {
    expect(normalizeTerminalCommand('  HeLP  ')).toBe('help');
    expect(normalizeTerminalCommand('')).toBe('');
  });

  it.each(terminalCommands)('executes the %s command', (command) => {
    const result = executeTerminalCommand(command, messages);
    expect(result.kind).not.toBe('error');
  });

  it('returns real navigation and external actions', () => {
    expect(executeTerminalCommand('about', messages).action).toEqual({ type: 'section', id: 'about' });
    expect(executeTerminalCommand('github', messages).action).toEqual({ type: 'external', url: 'https://github.com/felipinhobxd' });
    expect(executeTerminalCommand('projects', messages).kind).toBe('projects');
    expect(executeTerminalCommand('clear', messages).action).toEqual({ type: 'clear' });
  });

  it('handles invalid commands without executing anything', () => {
    expect(executeTerminalCommand('rm -rf', messages)).toEqual({ output: 'invalid: rm', kind: 'error', action: { type: 'none' } });
  });
});
