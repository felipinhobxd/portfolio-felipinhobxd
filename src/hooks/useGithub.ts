import { useEffect, useState } from 'react';
import { fallbackCapturedAt, fallbackLanguages, fallbackRepos } from '../data/github-fallback';
import type { GithubData, GithubLanguages, GithubRepo, GithubSource } from '../types';
import { GITHUB_REPOS_URL, isGithubRepoList } from '../lib/github';
import { featuredProjects } from '../data/projects';

const CACHE_KEY = 'fv-github-v1';
const CACHE_TIME = 6 * 60 * 60 * 1000;
const FEATURED_REPOS = featuredProjects.map((project) => project.repoName);
const featuredFallbackLanguages = Object.fromEntries(FEATURED_REPOS.map((name) => [name, fallbackLanguages[name] || {}]));

interface CachedGithub {
  timestamp: number;
  repos: GithubRepo[];
  languages: GithubLanguages;
  savedLanguages?: boolean;
}

interface GithubState {
  repos: GithubRepo[];
  languages: GithubLanguages;
  savedLanguages: boolean;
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
    languages: { ...featuredFallbackLanguages, ...cached?.languages },
    savedLanguages: cached?.savedLanguages ?? true,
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

function isLanguageData(value: unknown): value is Record<string, number> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    && Object.values(value).every((bytes) => typeof bytes === 'number' && Number.isFinite(bytes) && bytes >= 0);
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
            if (isLanguageData(data)) return { name, data, saved: false };
          } catch {
            // A failed language request should not discard the live repository list.
          }
          return { name, data: cached?.languages[name] || fallbackLanguages[name] || {}, saved: true };
        }));
        if (!active) return;
        const languages = Object.fromEntries(languageEntries.map(({ name, data }) => [name, data]));
        const savedLanguages = languageEntries.some(({ saved }) => saved);
        const timestamp = Date.now();
        setState({ repos: repoData, languages, savedLanguages, source: 'live', updatedAt: new Date(timestamp).toISOString(), error: false, refreshing: false });
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp, repos: repoData, languages, savedLanguages } satisfies CachedGithub));
        } catch { /* Cache é opcional. */ }
      } catch {
        if (!active) return;
        const latestCache = readCache();
        setState({
          repos: latestCache?.repos || fallbackRepos,
          languages: { ...featuredFallbackLanguages, ...latestCache?.languages },
          savedLanguages: true,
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
