import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../../src/i18n';
import { Hero } from '../../src/components/Hero';
import { Projects } from '../../src/components/Projects';
import { Terminal } from '../../src/components/Terminal';
import { CopyEmailButton } from '../../src/components/CopyEmailButton';
import { fallbackRepos } from '../../src/data/github-fallback';
import { CONTACT_EMAIL } from '../../src/lib/contact';

function renderWithLanguage(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe('interactive components', () => {
  it('runs the hero code and exposes the real GitHub link', async () => {
    renderWithLanguage(<Hero />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/felipinhobxd');
    fireEvent.click(screen.getByRole('button', { name: 'Executar' }));
    expect(await screen.findByText(/Software construído/)).toBeInTheDocument();
  });

  it('filters projects and calls the details action', async () => {
    const user = userEvent.setup();
    const openProject = vi.fn();
    renderWithLanguage(<Projects repos={fallbackRepos} onOpenProject={openProject} />);
    await user.type(screen.getByRole('searchbox', { name: 'Pesquisar projetos' }), 'stockfish');
    expect(screen.getByRole('heading', { name: 'Move by Move' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'NoMeuBairro' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver detalhes: Move by Move' }));
    expect(openProject).toHaveBeenCalledWith(expect.objectContaining({ repoName: 'FreeChessAnalysis' }));
  });

  it('executes terminal commands, opens project details and clears history', async () => {
    const user = userEvent.setup();
    const openProject = vi.fn();
    renderWithLanguage(<Terminal onOpenProject={openProject} />);
    const input = screen.getByRole('textbox', { name: 'Digite um comando no terminal' });
    await user.type(input, 'projects{enter}');
    await user.click(screen.getByRole('button', { name: /ChatPlaysChatPlays/ }));
    expect(openProject).toHaveBeenCalledWith(expect.objectContaining({ id: 'chat-plays' }));
    await user.type(input, 'invalido{enter}');
    expect(screen.getByText(/Comando não encontrado: invalido/)).toBeInTheDocument();
    await user.type(input, 'clear{enter}');
    expect(screen.queryByText(/Comando não encontrado/)).not.toBeInTheDocument();
  });

  it('shows confirmed contact channels in the terminal', async () => {
    const user = userEvent.setup();
    renderWithLanguage(<Terminal onOpenProject={vi.fn()} />);
    await user.type(screen.getByRole('textbox', { name: 'Digite um comando no terminal' }), 'contact{enter}');
    expect(screen.getByRole('link', { name: new RegExp(CONTACT_EMAIL) })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
    expect(screen.getByRole('button', { name: 'Copiar e-mail' })).toBeInTheDocument();
  });

  it('copies the confirmed public email', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    renderWithLanguage(<CopyEmailButton />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'E-mail copiado' })).toBeInTheDocument());
    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
  });
});
