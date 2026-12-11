import type { GithubLanguages, GithubRepo, Language } from '../types';

export const GITHUB_REPOS_URL = 'https://api.github.com/users/felipinhobxd/repos?per_page=100&sort=updated';
export const GITHUB_PROFILE_URL = 'https://github.com/felipinhobxd';
export const GITHUB_AVATAR_URL = 'https://avatars.githubusercontent.com/u/85942255?v=4';

export function aggregateLanguages(languageMap: GithubLanguages) {
  const totals = new Map<string, number>();
  Object.values(languageMap).forEach((languages) => {
    Object.entries(languages).forEach(([name, bytes]) => {
      totals.set(name, (totals.get(name) || 0) + bytes);
    });
  });
  const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  return entries.map(([name, bytes]) => ({
    name,
    bytes,
    percentage: totalBytes ? (bytes / totalBytes) * 100 : 0,
  }));
}

export function getGithubStats(repos: GithubRepo[]) {
  const timestamps = repos.map((repo) => repo.pushed_at).filter(Boolean).sort();
  return {
    repositories: repos.length,
    stars: repos.reduce((total, repo) => total + repo.stargazers_count, 0),
    forks: repos.reduce((total, repo) => total + repo.forks_count, 0),
    latestPush: timestamps.at(-1) || null,
  };
}

export function formatRepositoryDate(value: string | null, language: Language) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const parts = new Intl.DateTimeFormat(language === 'pt-BR' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? '';
  const day = part('day');
  const month = part('month').replace('.', '');
  const year = part('year');
  return language === 'pt-BR' ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`;
}

export function isGithubRepoList(value: unknown): value is GithubRepo[] {
  return Array.isArray(value) && value.every((repo) => (
    typeof repo === 'object' && repo !== null &&
    typeof repo.id === 'number' && typeof repo.name === 'string' &&
    typeof repo.html_url === 'string' && typeof repo.pushed_at === 'string' &&
    typeof repo.stargazers_count === 'number' && typeof repo.forks_count === 'number'
  ));
}
