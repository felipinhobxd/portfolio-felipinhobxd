export type Language = 'pt-BR' | 'en';
export type Theme = 'dark' | 'light';
export type Localized = Record<Language, string>;

export type ProjectCategory = 'web' | 'desktop' | 'android' | 'automation' | 'studies';
export type PreviewKind = 'chess' | 'community' | 'overlay' | 'controller' | 'auction' | 'characters' | 'website' | 'code' | 'logic';
export type ProjectSize = 'hero' | 'large' | 'medium' | 'compact';

export interface Project {
  id: string;
  repoName: string;
  name: string;
  number: string;
  categories: ProjectCategory[];
  size: ProjectSize;
  preview: PreviewKind;
  description: Localized;
  overview: Localized;
  problem: Localized;
  features: Record<Language, string[]>;
  technical: Record<Language, string[]>;
  technologies: string[];
  repo: string;
  demo?: string;
  status: Localized;
  credit?: Localized;
  secondary?: boolean;
}

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  archived: boolean;
  default_branch: string;
  languages_url: string;
}

export type GithubLanguages = Record<string, Record<string, number>>;
export type GithubSource = 'loading' | 'live' | 'cache' | 'fallback';

export interface GithubData {
  repos: GithubRepo[];
  languages: GithubLanguages;
  source: GithubSource;
  updatedAt: string | null;
  error: boolean;
  refresh: () => void;
  refreshing: boolean;
}
