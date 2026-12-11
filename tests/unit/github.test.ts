import { describe, expect, it } from 'vitest';
import { fallbackRepos } from '../../src/data/github-fallback';
import { aggregateLanguages, formatRepositoryDate, getGithubStats, isGithubRepoList } from '../../src/lib/github';

describe('GitHub data calculations', () => {
  it('calculates statistics only from returned repositories', () => {
    const stats = getGithubStats(fallbackRepos);
    expect(stats.repositories).toBe(12);
    expect(stats.stars).toBe(10);
    expect(stats.forks).toBe(3);
    expect(stats.latestPush).toBe('2026-12-11T08:45:09Z');
  });

  it('aggregates bytes without treating them as proficiency', () => {
    const result = aggregateLanguages({ one: { TypeScript: 100, Python: 50 }, two: { TypeScript: 100 } });
    expect(result[0]).toEqual({ name: 'TypeScript', bytes: 200, percentage: 80 });
    expect(result[1]).toEqual({ name: 'Python', bytes: 50, percentage: 20 });
  });

  it('validates remote list shape and handles invalid dates', () => {
    expect(isGithubRepoList(fallbackRepos)).toBe(true);
    expect(isGithubRepoList([{ name: 'incomplete' }])).toBe(false);
    expect(formatRepositoryDate('invalid', 'pt-BR')).toBe('—');
    expect(formatRepositoryDate(null, 'en')).toBe('—');
  });
});
