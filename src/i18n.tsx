/* eslint-disable react-refresh/only-export-components -- Provider e hook formam a mesma API pública de contexto. */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from './types';

const pt = {
  skip: 'Pular para o conteúdo',
  nav: { contact: 'Contato', mainLabel: 'Navegação principal', mobileLabel: 'Navegação móvel', about: 'Sobre', projects: 'Projetos', process: 'Processo', stack: 'Stack', activity: 'Atividade', github: 'GitHub', menu: 'Abrir menu', closeMenu: 'Fechar menu' },
  actions: { clearSearch: 'Limpar busca', openDemo: 'Abrir demo', details: 'Ver detalhes', demo: 'Abrir demonstração', repository: 'Repositório', github: 'GitHub', close: 'Fechar', search: 'Pesquisar', theme: 'Alternar tema', language: 'Mudar para English', top: 'Voltar ao topo', refresh: 'Atualizar dados', openProject: 'Abrir projeto', copy: 'Copiar', retry: 'Tentar novamente', next: 'Próximo projeto', previous: 'Projeto anterior' },
  hero: {
    badge: 'Estudante de Desenvolvimento de Sistemas',
    role: 'Estudante de Desenvolvimento de Sistemas',
    typedPrefix: 'Eu construo',
    typed: ['aplicações web', 'ferramentas desktop', 'automações para lives', 'experiências interativas'],
    typedLabel: 'Eu construo aplicações web, ferramentas desktop, automações para lives e experiências interativas.',
    description: 'Faço ferramentas para revisar partidas de xadrez, interagir pelo chat de lives e mapear relatos da comunidade. Código aberto, testado e pensado para uso real.',
    github: 'Ver no GitHub',
    projects: 'Ver projetos',
    avatar: 'Avatar de Felipe Veçoski no GitHub',
    scroll: 'Role para explorar',
    stats: { projects: 'projetos autorais', repos: 'repositórios públicos', tech: 'tecnologias', platforms: 'plataformas' },
    card: { file: 'felipe.ts', status: 'construindo', focus: 'foco', stack: 'stack', learning: 'estudando' },
    float: { web: 'interfaces', desktop: 'desktop', automation: 'automação' },
  },
  marquee: { label: 'Tecnologias usadas nos projetos' },
  about: {
    title: 'Sobre mim',
    eyebrow: 'Sobre',
    paragraphs: ['Gosto de trabalhar em projetos que eu mesmo usaria. Foi assim que fui parar em ferramentas de análise de xadrez, automação para lives e aplicativos web.', 'Começo com uma versão pequena que funciona. Depois testo e ajusto o que ainda dá trabalho para usar. Também me interesso por algoritmos, hardware e desenvolvimento de jogos.'],
    factsTitle: 'Ficha rápida',
    facts: [
      { label: 'Interesses', value: 'Algoritmos · Hardware · Jogos' },
      { label: 'Foco', value: 'Web · Desktop · Automação' },
      { label: 'Stack', value: 'TypeScript · React · Python' },
      { label: 'Código', value: '@felipinhobxd' },
    ],
    principlesTitle: 'Como penso',
    principles: [
      { title: 'Versões pequenas', text: 'Prefiro colocar algo simples para funcionar e evoluir com uso real do que planejar por meses.' },
      { title: 'Testar cedo', text: 'Testes automatizados e verificação de build fazem parte do fluxo, não do final.' },
      { title: 'Aprender construindo', text: 'Cada projeto novo é uma desculpa para estudar uma tecnologia ou um problema diferente.' },
    ],
  },
  process: {
    title: 'Como eu trabalho',
    eyebrow: 'Processo',
    intro: 'Um fluxo curto entre a ideia e algo que as pessoas conseguem usar.',
    stepsLabel: 'Etapas do processo',
    steps: [
      {
        title: 'Entender',
        summary: 'Reduzo o problema até algo que caiba em uma primeira versão.',
        detail: 'Antes de escrever código, listo quem usa, o que precisa funcionar e o que fica para depois. Um escopo pequeno e verificável evita semanas de trabalho na direção errada.',
        bullets: ['Fluxo principal mapeado', 'Escopo pequeno e verificável', 'Decisões registradas'],
        output: 'escopo.md',
      },
      {
        title: 'Construir',
        summary: 'Coloco uma versão pequena funcionando de ponta a ponta.',
        detail: 'Começo pela interface e pelo caminho principal. A partir daí, o código cresce em componentes, tipos e testes, sem perder a versão que já funciona.',
        bullets: ['Interface primeiro', 'Componentes reutilizáveis', 'TypeScript e dados tipados'],
        output: 'v0.1.0',
      },
      {
        title: 'Testar',
        summary: 'Testo cedo, automatizo o que se repete e documento o método.',
        detail: 'Testes de interface com Playwright, verificações de acessibilidade e builds no GitHub Actions mostram o que quebrou antes de qualquer pessoa ver.',
        bullets: ['Testes de interface com Playwright', 'Checagens automatizadas no CI', 'Acessibilidade como requisito'],
        output: 'npm run check',
      },
      {
        title: 'Publicar',
        summary: 'Coloco no ar com deploy automatizado e acompanho o uso.',
        detail: 'Demos na Vercel, instaladores para Windows, APKs verificados por SHA-256 e builds automatizados. Publicar faz parte do projeto, não é a etapa esquecida.',
        bullets: ['Deploy na Vercel', 'Builds no GitHub Actions', 'Instaladores e APKs verificados'],
        output: 'deploy ✓',
      },
    ],
  },
  projects: {
    title: 'Projetos selecionados',
    eyebrow: 'Projetos',
    intro: 'Aplicações, ferramentas e experimentos com código público. Seis projetos autorais, cada um resolvendo um problema concreto.',
    search: 'Buscar projetos',
    searchLabel: 'Pesquisar projetos',
    filtersLabel: 'Filtrar projetos por categoria',
    showingSingle: 'projeto',
    showing: 'projetos',
    noResults: 'Nenhum projeto corresponde a essa busca.',
    clear: 'Limpar busca e filtros',
    studies: 'Estudos e experimentos',
    studiesEyebrow: 'Extras',
    studiesText: 'Exercícios e projetos menores que fiz enquanto estudava.',
    exploreStudy: 'Explorar estudo',
    featured: 'Destaque',
    browseAll: 'Explorar todos os repositórios',
    browseAllText: 'Mais de dez repositórios públicos no GitHub, entre projetos autorais, estudos e forks identificados.',
    emptyHint: 'Tente outro termo ou remova o filtro de categoria.',
  },
  dialog: {
    overview: 'Visão geral',
    problem: 'Problema que resolve',
    features: 'Funcionalidades',
    technical: 'Detalhes técnicos',
    technologies: 'Tecnologias utilizadas',
    links: 'Links do projeto',
    credit: 'Créditos e observações',
    close: 'Fechar detalhes do projeto',
    stack: 'Stack',
    status: 'Status',
  },
  github: {
    title: 'Repositórios em números',
    eyebrow: 'Dados ao vivo',
    intro: 'Estatísticas dos meus repositórios públicos, atualizadas direto da API do GitHub.',
    repositories: 'Repositórios públicos',
    stars: 'Estrelas recebidas',
    forks: 'Forks',
    latest: 'Último push público',
    live: 'Ao vivo',
    cache: 'Cache local',
    fallback: 'Snapshot verificado',
    loading: 'Consultando GitHub',
    error: 'A API não respondeu. Exibindo o último snapshot verificado; a navegação continua disponível.',
    languages: 'Linguagens nos projetos em destaque',
    languagesNote: 'Proporção de código por linguagem, medida em bytes nos seis projetos em destaque.',
    viewAll: 'Ver todos no GitHub',
    refreshed: 'Dados atualizados do GitHub.',
    noDescription: 'Descrição disponível no repositório.',
    forkLabel: 'Fork',
    latestRepo: 'Atividade mais recente',
    latestRepoText: 'O último repositório que recebeu um push público.',
    pushed: 'Push em',
    openRepo: 'Abrir repositório',
  },
  technologies: {
    title: 'Tecnologias que uso',
    eyebrow: 'Stack',
    intro: 'Linguagens e ferramentas que aparecem nos meus projetos, organizadas por onde são usadas.',
    tabsLabel: 'Grupos de tecnologias',
    all: 'Todas as ferramentas',
    usedIn: 'nos projetos',
    counter: 'itens',
  },
  activity: {
    title: 'Atividade no GitHub',
    eyebrow: 'Timeline',
    intro: 'Repositórios ordenados pelo último push.',
    source: 'Datas fornecidas pela API pública do GitHub',
    viewRepo: 'Abrir repositório',
    profileNote: 'Forks aparecem identificados e não entram na curadoria de projetos autorais.',
    stars: 'estrelas',
    language: 'Linguagem',
  },
  terminal: {
    title: 'Terminal',
    eyebrow: 'Playground',
    intro: 'Comandos reais para navegar pelo conteúdo. Use o teclado ou toque em um comando rápido.',
    label: 'Terminal interativo do portfólio',
    inputLabel: 'Digite um comando no terminal',
    placeholder: 'Digite um comando…',
    welcome: 'Terminal FV · portfólio interativo. Explore com o teclado ou pelos atalhos.',
    quick: 'Comandos rápidos',
    history: 'Histórico do terminal',
    clearLabel: 'Limpar terminal',
    execute: 'Executar comando',
  },
  palette: {
    title: 'Central de comandos',
    placeholder: 'Busque páginas, projetos ou ações…',
    label: 'Pesquisar comandos',
    navigation: 'Navegação',
    projects: 'Projetos',
    actions: 'Ações',
    empty: 'Nenhum comando encontrado.',
    hint: 'para navegar',
    open: 'para abrir',
    close: 'para fechar',
    openPalette: 'Abrir central de comandos',
    dark: 'Usar tema escuro',
    light: 'Usar tema claro',
    portuguese: 'Mudar para português',
    english: 'Switch to English',
    copyEmail: 'Copiar e-mail',
    copiedEmail: 'E-mail copiado',
    emailCopied: 'O e-mail foi copiado para a área de transferência.',
  },
  footer: {
    title: 'Contato',
    eyebrow: 'Contato',
    ctaTitle: 'Vamos construir algo juntos?',
    text: 'Quer conversar sobre um projeto, trocar uma ideia ou me chamar para colaborar? Me encontre no GitHub ou escreva por e-mail.',
    emailLabel: 'E-mail',
    githubLabel: 'GitHub',
    source: 'Código do portfólio',
    builtWith: 'Feito com React, TypeScript e Vite',
    backToTop: 'Voltar ao topo',
    location: 'Brasil',
  },
};

const en: typeof pt = {
  skip: 'Skip to content',
  nav: { contact: 'Contact', mainLabel: 'Main navigation', mobileLabel: 'Mobile navigation', about: 'About', projects: 'Projects', process: 'Process', stack: 'Stack', activity: 'Activity', github: 'GitHub', menu: 'Open menu', closeMenu: 'Close menu' },
  actions: { clearSearch: 'Clear search', openDemo: 'Open demo', details: 'View details', demo: 'Open live demo', repository: 'Repository', github: 'GitHub', close: 'Close', search: 'Search', theme: 'Toggle theme', language: 'Mudar para Português', top: 'Back to top', refresh: 'Refresh data', openProject: 'Open project', copy: 'Copy', retry: 'Try again', next: 'Next project', previous: 'Previous project' },
  hero: {
    badge: 'Systems Development student',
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
    card: { file: 'felipe.ts', status: 'building', focus: 'focus', stack: 'stack', learning: 'learning' },
    float: { web: 'interfaces', desktop: 'desktop', automation: 'automation' },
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
    intro: 'Applications, tools and experiments with public source code. Six authored projects, each solving a concrete problem.',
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
    languages: 'Languages in featured projects',
    languagesNote: 'Share of code by language, measured in bytes across the six featured projects.',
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
    portuguese: 'Mudar para português',
    english: 'Switch to English',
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

export const translations: Record<Language, typeof pt> = { 'pt-BR': pt, en };

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof pt;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get('lang');
  if (query === 'en' || query === 'pt-BR') return query;
  try {
    return localStorage.getItem('fv-language') === 'en' ? 'en' : 'pt-BR';
  } catch {
    return 'pt-BR';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: (next) => setLanguageState(next),
    t: translations[language],
  }), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem('fv-language', language); } catch { /* Storage é opcional. */ }
    const isEnglish = language === 'en';
    const title = isEnglish ? 'Felipe Veçoski — Systems Development' : 'Felipe Veçoski — Desenvolvimento de Sistemas';
    const description = isEnglish
      ? 'Felipe Veçoski’s portfolio. Web applications, desktop tools, automation and real software projects.'
      : 'Portfólio de Felipe Veçoski, estudante de Desenvolvimento de Sistemas. Aplicações web, ferramentas desktop, automação e projetos reais.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', isEnglish ? 'en_US' : 'pt_BR');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
