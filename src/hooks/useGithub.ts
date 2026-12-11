import { useEffect, useState } from 'react';
import { fallbackCapturedAt, fallbackLanguages, fallbackRepos } from '../data/github-fallback';
import type { GithubData, GithubLanguages, GithubRepo, GithubSource } from '../types';
import { GITHUB_REPOS_URL, isGithubRepoList } from '../lib/github';

const CACHE_KEY = 'fv-github-v1';
const CACHE_TIME = 6 * 60 * 60 * 1000;
const FEATURED_REPOS = ['FreeChessAnalysis', 'NoMeuBairro', 'Sindrome-Chat-Overlay', 'ChatPlays', 'leilao-Pokemon', 'ChatDeusApp'];
const featuredFallbackLanguages = Object.fromEntries(FEATURED_REPOS.map((name) => [name, fallbackLanguages[name] || {}]));

interface CachedGithub {
  timestamp: number;
  repos: GithubRepo[];
  languages: GithubLanguages;
}

interface GithubState {
  repos: GithubRepo[];
  languages: GithubLanguages;
  source: GithubSource;
  updatedAt: string | null;
  error: boolean;
  refreshing: boolean;
}

function readCache(): CachedGithub | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedGithub>;
    if (typeof parsed.timestamp !== 'number' || !isGithubRepoList(parsed.repos) || !parsed.languages || typeof parsed.languages !== 'object') return null;
    return parsed as CachedGithub;
  } catch {
    return null;
  }
}

function initialState(): GithubState {
  const cached = readCache();
  return {
    repos: cached?.repos || fallbackRepos,
    languages: cached?.languages || featuredFallbackLanguages,
    source: cached ? 'cache' : 'loading',
    updatedAt: cached ? new Date(cached.timestamp).toISOString() : fallbackCapturedAt,
    error: false,
    refreshing: false,
  };
}

async function fetchJson(url: string, signal: AbortSignal) {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal });
  if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
  return response.json() as Promise<unknown>;
}

export function useGithub(): GithubData {
  const [state, setState] = useState<GithubState>(initialState);
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    const cached = readCache();
    if (requestVersion === 0 && cached && Date.now() - cached.timestamp < CACHE_TIME) return;

    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    const load = async () => {
      try {
        const repoData = await fetchJson(GITHUB_REPOS_URL, controller.signal);
        if (!isGithubRepoList(repoData)) throw new Error('Unexpected GitHub repository response');
        const languageEntries = await Promise.all(FEATURED_REPOS.map(async (name) => {
          try {
            const data = await fetchJson(`https://api.github.com/repos/felipinhobxd/${name}/languages`, controller.signal);
            return [name, data && typeof data === 'object' ? data : {}] as const;
          } catch {
            return [name, cached?.languages[name] || fallbackLanguages[name] || {}] as const;
          }
        }));
        if (!active || controller.signal.aborted) return;
        const languages = Object.fromEntries(languageEntries) as GithubLanguages;
        const timestamp = Date.now();
        setState({ repos: repoData, languages, source: 'live', updatedAt: new Date(timestamp).toISOString(), error: false, refreshing: false });
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp, repos: repoData, languages } satisfies CachedGithub));
        } catch { /* Cache é opcional. */ }
      } catch {
        if (!active) return;
        const latestCache = readCache();
        setState({
          repos: latestCache?.repos || fallbackRepos,
          languages: latestCache?.languages || featuredFallbackLanguages,
          source: latestCache ? 'cache' : 'fallback',
          updatedAt: latestCache ? new Date(latestCache.timestamp).toISOString() : fallbackCapturedAt,
          error: true,
          refreshing: false,
        });
      } finally {
        window.clearTimeout(timeout);
      }
    };

    void load();
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [requestVersion]);

  const refresh = () => {
    setState((current) => ({ ...current, refreshing: true, error: false }));
    setRequestVersion((version) => version + 1);
  };

  return { ...state, refresh };
}
