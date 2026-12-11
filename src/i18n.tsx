/* eslint-disable react-refresh/only-export-components -- Provider and hook form one public context API. */
import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Language } from './types';

const content = {
  skip: 'Skip to content',
  nav: { contact: 'Contact', mainLabel: 'Main navigation', mobileLabel: 'Mobile navigation', about: 'About', projects: 'Projects', process: 'Process', stack: 'Tech Stack', activity: 'Activity', github: 'GitHub', streaming: 'Content', menu: 'Open menu', closeMenu: 'Close menu' },
  actions: { clearSearch: 'Clear search', openDemo: 'Open demo', details: 'View details', demo: 'Open live demo', repository: 'Repository', github: 'GitHub', close: 'Close', search: 'Search', theme: 'Toggle theme', top: 'Back to top', refresh: 'Refresh data', openProject: 'Open project', copy: 'Copy', retry: 'Try again', next: 'Next project', previous: 'Previous project' },
  hero: {
    badge: 'Systems Development student',
    headline: 'Software made for',
    headlineAccent: 'real use.',
    role: 'Systems Development student',
    typedPrefix: 'I build',
    typed: ['web applications', 'desktop tools', 'livestream automation', 'interactive experiences'],
    typedLabel: 'I build web applications, desktop tools, livestream automation and interactive experiences.',
    description: 'I build tools to review chess games, interact through livestream chat, and map community reports. Open source, tested, and made for real use.',
    github: 'View on GitHub',
    projects: 'View projects',
    avatar: 'Felipe Veçoski’s GitHub avatar',
    scroll: 'Scroll to explore',
    stats: { projects: 'authored projects', repos: 'public repositories', tech: 'technologies', platforms: 'platforms' },
  },
  marquee: { label: 'Technologies used across projects' },
  about: {
    title: 'About me',
    eyebrow: 'About',
    paragraphs: ['I like working on things I would use myself. That’s what led me to build tools for chess analysis, livestream automation and the web.', 'I start with a small working version, try it out and fix whatever still gets in the way. I’m also interested in algorithms, hardware and game development.'],
    factsTitle: 'Quick facts',
    facts: [
      { label: 'Interests', value: 'Algorithms · Hardware · Games' },
      { label: 'Focus', value: 'Web · Desktop · Automation' },
      { label: 'Stack', value: 'TypeScript · React · Python' },
      { label: 'Code', value: '@felipinhobxd' },
    ],
    principlesTitle: 'How I think',
    principles: [
      { title: 'Small versions', text: 'I would rather ship something simple and let it grow with real use than plan for months.' },
      { title: 'Test early', text: 'Automated tests and build checks are part of the flow, not the final step.' },
      { title: 'Learn by building', text: 'Every new project is an excuse to study a different technology or problem.' },
    ],
  },
  process: {
    title: 'How I work',
    eyebrow: 'Process',
    intro: 'A short path between an idea and something people can actually use.',
    stepsLabel: 'Process steps',
    steps: [
      {
        title: 'Understand',
        summary: 'I shrink the problem until it fits a first version.',
        detail: 'Before writing code, I list who uses it, what has to work and what can wait. A small, verifiable scope avoids weeks of work in the wrong direction.',
        bullets: ['Main flow mapped', 'Small, verifiable scope', 'Decisions written down'],
        output: 'scope.md',
      },
      {
        title: 'Build',
        summary: 'I get a small version working end to end.',
        detail: 'I start with the interface and the main path. From there the code grows in components, types and tests without losing the version that already works.',
        bullets: ['Interface first', 'Reusable components', 'Typed data with TypeScript'],
        output: 'v0.1.0',
      },
      {
        title: 'Test',
        summary: 'I test early, automate the repetitive parts and document the method.',
        detail: 'Playwright interface tests, accessibility checks and GitHub Actions builds show what broke before anyone else sees it.',
        bullets: ['Playwright interface tests', 'Automated checks in CI', 'Accessibility as a requirement'],
        output: 'npm run check',
      },
      {
        title: 'Ship',
        summary: 'I deploy with automated builds and watch how it is used.',
        detail: 'Vercel demos, Windows installers, SHA-256 verified APKs and automated builds. Shipping is part of the project, not the forgotten step.',
        bullets: ['Deploys on Vercel', 'Builds on GitHub Actions', 'Verified installers and APKs'],
        output: 'deploy ✓',
      },
    ],
  },
  projects: {
    title: 'Selected projects',
    eyebrow: 'Projects',
    intro: 'Applications, tools and experiments with public source code. Seven authored projects, each solving a concrete problem.',
    search: 'Find a project',
    searchLabel: 'Search projects',
    filtersLabel: 'Filter projects by category',
    showingSingle: 'project',
    showing: 'projects',
    noResults: 'No projects match this search.',
    clear: 'Clear search and filters',
    studies: 'Studies and experiments',
    studiesEyebrow: 'Extras',
    studiesText: 'Exercises and smaller projects from my time studying.',
    exploreStudy: 'Explore study',
    featured: 'Featured',
    browseAll: 'Browse all repositories',
    browseAllText: 'More than ten public repositories on GitHub, including authored projects, studies and identified forks.',
    emptyHint: 'Try another term or remove the category filter.',
  },
  dialog: {
    overview: 'Overview',
    problem: 'Problem it solves',
    features: 'Features',
    technical: 'Technical details',
    technologies: 'Technologies used',
    links: 'Project links',
    credit: 'Credits and notes',
    close: 'Close project details',
    stack: 'Stack',
    status: 'Status',
  },
  github: {
    title: 'Repositories in numbers',
    eyebrow: 'Live data',
    intro: 'Stats from my public repositories, updated straight from the GitHub API.',
    repositories: 'Public repositories',
    stars: 'Stars received',
    forks: 'Forks',
    latest: 'Latest public push',
    live: 'Live',
    cache: 'Local cache',
    fallback: 'Verified snapshot',
    loading: 'Contacting GitHub',
    error: 'The API did not respond. Showing the latest verified snapshot; navigation remains available.',
    languages: 'Languages in core projects',
    languagesNote: 'Share of code by language, measured in bytes across the six core repositories with language data.',
    viewAll: 'View all on GitHub',
    refreshed: 'Data updated from GitHub.',
    noDescription: 'Description available in the repository.',
    forkLabel: 'Fork',
    latestRepo: 'Most recent activity',
    latestRepoText: 'The last repository that received a public push.',
    pushed: 'Pushed on',
    openRepo: 'Open repository',
  },
  technologies: {
    title: 'Tools I use',
    eyebrow: 'Stack',
    intro: 'Languages and tools from my projects, organised by where they are used.',
    tabsLabel: 'Technology groups',
    all: 'All tools',
    usedIn: 'across projects',
    counter: 'items',
  },
  activity: {
    title: 'GitHub activity',
    eyebrow: 'Timeline',
    intro: 'Repositories sorted by their latest push.',
    source: 'Dates provided by GitHub’s public API',
    viewRepo: 'Open repository',
    profileNote: 'Forks are identified and excluded from the original project curation.',
    stars: 'stars',
    language: 'Language',
  },
  content: {
    title: 'Content & streaming',
    eyebrow: 'Twitch & YouTube',
    intro: 'Two platforms, one place to follow the channels and the chat-driven projects built around them.',
    twitch: { name: 'Twitch', handle: '@felipinhobxd', description: 'The Twitch channel and its live chat community.', cta: 'Open Twitch channel' },
    youtube: { name: 'YouTube', handle: '@felipinhobxd', description: 'The YouTube channel and its video community.', cta: 'Open YouTube channel' },
    integrationTitle: 'Chat-driven experiments',
    integrationText: 'ChatPlays connects Twitch and YouTube chat to keyboard and mouse controls in the game window you choose. It is the clearest example of how both platforms meet in my projects.',
    integrationCta: 'Explore ChatPlays',
    integrationNote: 'Twitch + YouTube chat · Windows input',
  },
  terminal: {
    title: 'Terminal',
    eyebrow: 'Playground',
    intro: 'Real commands to navigate the content. Use your keyboard or tap a quick command.',
    label: 'Interactive portfolio terminal',
    inputLabel: 'Type a command in the terminal',
    placeholder: 'Type a command…',
    welcome: 'FV Terminal · interactive portfolio. Explore with your keyboard or the shortcuts.',
    quick: 'Quick commands',
    history: 'Terminal history',
    clearLabel: 'Clear terminal',
    execute: 'Run command',
  },
  palette: {
    title: 'Command center',
    placeholder: 'Search pages, projects or actions…',
    label: 'Search commands',
    navigation: 'Navigation',
    projects: 'Projects',
    actions: 'Actions',
    empty: 'No commands found.',
    hint: 'to navigate',
    open: 'to open',
    close: 'to close',
    openPalette: 'Open command center',
    dark: 'Use dark theme',
    light: 'Use light theme',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied',
    emailCopied: 'The email address was copied to the clipboard.',
  },
  footer: {
    title: 'Contact',
    eyebrow: 'Contact',
    ctaTitle: 'Let’s build something together?',
    text: 'Want to talk about a project, swap ideas or invite me to collaborate? Find me on GitHub or send an email.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    source: 'Portfolio source code',
    builtWith: 'Built with React, TypeScript and Vite',
    backToTop: 'Back to top',
    location: 'Brazil',
  },
};

interface LanguageContextValue {
  language: Language;
  t: typeof content;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const value = useMemo<LanguageContextValue>(() => ({ language: 'en', t: content }), []);

  useEffect(() => {
    document.documentElement.lang = 'en';
    const title = 'Felipe Veçoski — Systems Development';
    const description = 'Felipe Veçoski’s portfolio. Web applications, desktop tools, automation and real software projects.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', 'en_US');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
  }, []);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
