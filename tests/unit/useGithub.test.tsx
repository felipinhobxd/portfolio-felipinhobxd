import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useGithub } from '../../src/hooks/useGithub';
import { fallbackRepos } from '../../src/data/github-fallback';
import { GITHUB_REPOS_URL } from '../../src/lib/github';

describe('GitHub integration resilience', () => {
  it('uses live repositories and language endpoints on success', async () => {
    const fetchMock = vi.fn().mockImplementation((url: string) => Promise.resolve(new Response(JSON.stringify(
      url === GITHUB_REPOS_URL ? [fallbackRepos[0]] : { JavaScript: 123 },
    ), { status: 200, headers: { 'Content-Type': 'application/json' } })));
    vi.stubGlobal('fetch', fetchMock);
    const { result } = renderHook(() => useGithub());
    await waitFor(() => expect(result.current.source).toBe('live'));
    expect(result.current.repos).toHaveLength(1);
    expect(result.current.languages.FreeChessAnalysis.JavaScript).toBe(123);
    expect(fetchMock).toHaveBeenCalledTimes(8);
    expect(result.current.languages.ORIGAMI.JavaScript).toBe(123);
    expect(localStorage.getItem('fv-github-v1')).not.toBeNull();
  });

  it('keeps verified fallback data when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const { result } = renderHook(() => useGithub());
    await waitFor(() => expect(result.current.source).toBe('fallback'));
    expect(result.current.error).toBe(true);
    expect(result.current.repos).toHaveLength(12);
  });

  it('uses a fresh cache without spending API requests', async () => {
    localStorage.setItem('fv-github-v1', JSON.stringify({ timestamp: Date.now(), repos: [fallbackRepos[0]], languages: { FreeChessAnalysis: { JavaScript: 1 } } }));
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const { result } = renderHook(() => useGithub());
    await waitFor(() => expect(result.current.source).toBe('cache'));
    expect(result.current.repos).toHaveLength(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
