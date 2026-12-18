export type Language = 'pt-BR' | 'en';
export type Theme = 'dark' | 'light';
export type Localized = Record<Language, string>;

export type ProjectCategory = 'web' | 'desktop' | 'android' | 'automation' | 'studies';

export interface ProjectImage {
  file: string;
  alt: Localized;
  width?: number;
  height?: number;
}

export interface Project {
  id: string;
  repoName: string;
  name: string;
  categories: ProjectCategory[];
  screenshot?: ProjectImage;
  gallery?: (ProjectImage & { caption: Localized })[];
  description: Localized;
  overview: Localized;
  problem: Localized;
  caseStudy?: { contribution: Localized; decision: Localized; impact?: Localized; tryIt: Localized; team?: boolean };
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
  savedLanguages: boolean;
  source: GithubSource;
  updatedAt: string | null;
  error: boolean;
  refresh: () => void;
  refreshing: boolean;
}
