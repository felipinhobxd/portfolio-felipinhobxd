import { describe, expect, it } from 'vitest';
import { filterProjects, getProjectByRepo, projects } from '../../src/data/projects';

 describe('project curation and filters', () => {
  it('keeps the seven curated projects and excludes OrganizaEstudo', () => {
    expect(filterProjects('', 'all', false)).toHaveLength(7);
    expect(projects.some((project) => project.repoName === 'OrganizaEstudo')).toBe(false);
    expect(projects.some((project) => project.repoName === 'ascendara')).toBe(false);
  });

  it('filters by real categories across languages', () => {
    expect(filterProjects('', 'android').map((project) => project.repoName)).toEqual(['Sindrome-Chat-Overlay']);
    expect(filterProjects('', 'desktop').map((project) => project.repoName)).toEqual(['Sindrome-Chat-Overlay', 'ChatPlays', 'ChatDeusApp']);
    expect(filterProjects('', 'studies').every((project) => project.secondary)).toBe(true);
  });

  it('searches names, descriptions and technologies case-insensitively', () => {
    expect(filterProjects('STOCKFISH', 'all').map((project) => project.id)).toEqual(['move-by-move']);
    expect(filterProjects('typescript', 'all').map((project) => project.id)).toContain('no-meu-bairro');
    expect(filterProjects('chess', 'all').map((project) => project.id)).toEqual(['move-by-move']);
    expect(filterProjects('not-a-project', 'all')).toEqual([]);
  });

  it('combines search and category', () => {
    expect(filterProjects('python', 'desktop').map((project) => project.id)).toEqual(['sindrome-overlay', 'chat-plays', 'chat-deus']);
    expect(filterProjects('python', 'web').map((project) => project.id)).toEqual(['origami']);
  });

  it('finds curated projects by repository name', () => {
    expect(getProjectByRepo('ChatPlays')?.name).toBe('ChatPlays');
    expect(getProjectByRepo('unknown')).toBeUndefined();
  });
});
