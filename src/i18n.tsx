/* eslint-disable react-refresh/only-export-components -- Provider e hook formam a mesma API pública de contexto. */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from './types';

const pt = {
  skip: 'Pular para o conteúdo',
  nav: { about: 'Sobre', projects: 'Projetos', stack: 'Tecnologias', activity: 'Atividade', github: 'GitHub', menu: 'Abrir menu', closeMenu: 'Fechar menu' },
  actions: { details: 'Ver detalhes', demo: 'Abrir demonstração', repository: 'Repositório', github: 'GitHub', close: 'Fechar', search: 'Pesquisar', theme: 'Alternar tema', language: 'Mudar para English', top: 'Voltar ao topo', refresh: 'Atualizar dados', openProject: 'Abrir projeto', copy: 'Copiar', retry: 'Tentar novamente' },
  hero: {
    availability: 'Estudante de Desenvolvimento de Sistemas',
    greeting: 'Olá, eu sou',
    headlineA: 'Transformando ideias',
    headlineB: 'em software.',
    description: 'Desenvolvendo aplicações, ferramentas e experiências interativas através de programação, lógica e experimentação.',
    primary: 'Explorar projetos',
    scroll: 'Role para descobrir',
    visualLabel: 'Ambiente de construção interativo',
    windowTitle: 'construindo.ts',
    windowStatus: 'em execução',
    codeComment: '// curiosidade vira prática',
    codeConst: 'const',
    codeVariable: 'felipe',
    codeFocus: 'foco',
    codeValue: 'resolver problemas reais',
    codeBuild: 'construir',
    codeWith: 'com',
    codeIterate: 'iterar',
    codeReady: 'pronto para o próximo desafio',
    run: 'Executar',
    rerun: 'Executar novamente',
    outputIdle: 'Saída pronta. Execute o pequeno programa.',
    outputRunning: 'Compilando curiosidade…',
    outputDone: 'Software construído com lógica + experimentação.',
    chipWeb: 'Aplicações web',
    chipTools: 'Ferramentas & automação',
    chipLogic: 'Algoritmos & lógica',
    portraitAlt: 'Avatar do perfil GitHub de Felipe Veçoski',
  },
  about: {
    kicker: '01 / Perfil',
    title: 'Curiosidade com método. Código com propósito.',
    intro: 'Mais do que uma lista de tecnologias: um jeito de aprender construindo, testar ideias e entender como cada parte do sistema funciona.',
    blocks: [
      { number: '01', title: 'Quem sou', text: 'Sou Felipe Veçoski, estudante de Desenvolvimento de Sistemas. Gosto de transformar perguntas em projetos e usar programação para construir soluções que possam ser usadas, testadas e aprimoradas.' },
      { number: '02', title: 'O que gosto de construir', text: 'Aplicações web, ferramentas desktop, sistemas de automação e experiências interativas. Projetos que conectam uma interface útil a uma lógica bem pensada.' },
      { number: '03', title: 'Interesses técnicos', text: 'Engenharia de software, algoritmos, matemática, hardware, xadrez, desenvolvimento de jogos e ferramentas que ampliam o que uma pessoa consegue fazer com o computador.' },
      { number: '04', title: 'Como aprendo', text: 'Começo por um problema concreto, divido o desafio em partes e construo uma versão funcional. Depois leio, testo, reviso decisões e refino. O projeto é parte do estudo — não apenas o resultado.' },
      { number: '05', title: 'Explorando atualmente', text: 'Novas formas de integrar aplicações a serviços externos, arquitetura de dados, análise de xadrez e automação multiplataforma, sempre acompanhando os projetos públicos no GitHub.' },
    ],
    principle: 'Aprender construindo',
    principleText: 'Problema → protótipo → teste → refinamento',
  },
  projects: {
    kicker: '02 / Projetos selecionados',
    title: 'Software que sai do papel.',
    intro: 'Uma seleção curada de aplicações, ferramentas e experimentos públicos. Cada detalhe foi descrito a partir do código e da documentação dos repositórios.',
    search: 'Buscar por nome, descrição ou tecnologia',
    searchLabel: 'Pesquisar projetos',
    filtersLabel: 'Filtrar projetos por categoria',
    showing: 'projetos encontrados',
    noResults: 'Nenhum projeto corresponde a essa busca.',
    clear: 'Limpar busca e filtros',
    preview: 'Preview conceitual',
    previewNote: 'Representação visual autoral — não é captura de tela.',
    featured: 'Projeto em destaque',
    studies: 'Experimentos & fundamentos',
    studiesText: 'Uma área menor para registros de aprendizado e exploração de interfaces.',
    exploreStudy: 'Explorar estudo',
    updated: 'Atualizado em',
    liveStats: 'Dados do GitHub',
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
  },
  github: {
    kicker: '03 / GitHub em dados',
    title: 'Código aberto, dados reais.',
    intro: 'Estatísticas calculadas a partir dos repositórios públicos retornados pela API do GitHub. Sem métricas inventadas.',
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
    languagesNote: 'Distribuição por bytes retornados pelos endpoints de linguagens. Não representa nível de domínio.',
    recent: 'Atualizações públicas recentes',
    viewAll: 'Ver todos no GitHub',
    refreshed: 'Dados atualizados do GitHub.',
    noDescription: 'Descrição disponível no repositório.',
    forkLabel: 'Fork',
  },
  technologies: {
    kicker: '04 / Caixa de ferramentas',
    title: 'Tecnologia é meio, não métrica.',
    intro: 'Ferramentas encontradas em projetos reais, agrupadas pelo papel que cumprem. Sem barras arbitrárias de domínio.',
  },
  activity: {
    kicker: '05 / Atividade & evolução',
    title: 'Aprender em público deixa rastros.',
    intro: 'Uma linha do tempo objetiva, ordenada pelos últimos pushes públicos registrados no GitHub.',
    push: 'Última atualização pública',
    source: 'Datas fornecidas pela API pública do GitHub',
    viewRepo: 'Abrir repositório',
    profileNote: 'Forks aparecem identificados e não entram na curadoria de projetos autorais.',
  },
  terminal: {
    kicker: '06 / Modo interativo',
    title: 'Explore pelo terminal.',
    intro: 'Comandos reais para navegar pelo conteúdo. Use o teclado ou toque em um comando rápido.',
    label: 'Terminal interativo do portfólio',
    inputLabel: 'Digite um comando no terminal',
    placeholder: 'Digite help e pressione Enter',
    welcome: 'Terminal FV pronto. Digite help para listar os comandos.',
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
  },
  footer: {
    title: 'Construindo aplicações, ferramentas e sistemas que resolvem problemas reais.',
    text: 'O próximo projeto começa com uma boa pergunta.',
    contact: 'Contato e colaboração pelo GitHub',
    note: 'E-mail público confirmado no README do perfil GitHub.',
    built: 'Projetado e desenvolvido com React, TypeScript e atenção aos detalhes.',
    source: 'Código deste portfólio',
  },
};

const en: typeof pt = {
  skip: 'Skip to content',
  nav: { about: 'About', projects: 'Projects', stack: 'Technologies', activity: 'Activity', github: 'GitHub', menu: 'Open menu', closeMenu: 'Close menu' },
  actions: { details: 'View details', demo: 'Open live demo', repository: 'Repository', github: 'GitHub', close: 'Close', search: 'Search', theme: 'Toggle theme', language: 'Mudar para Português', top: 'Back to top', refresh: 'Refresh data', openProject: 'Open project', copy: 'Copy', retry: 'Try again' },
  hero: {
    availability: 'Systems Development student',
    greeting: 'Hi, I’m',
    headlineA: 'Turning ideas',
    headlineB: 'into software.',
    description: 'Building applications, tools and interactive experiences through programming, logic and experimentation.',
    primary: 'Explore projects',
    scroll: 'Scroll to discover',
    visualLabel: 'Interactive building environment',
    windowTitle: 'building.ts',
    windowStatus: 'running',
    codeComment: '// curiosity becomes practice',
    codeConst: 'const',
    codeVariable: 'felipe',
    codeFocus: 'focus',
    codeValue: 'solving real problems',
    codeBuild: 'build',
    codeWith: 'with',
    codeIterate: 'iterate',
    codeReady: 'ready for the next challenge',
    run: 'Run',
    rerun: 'Run again',
    outputIdle: 'Output ready. Run this little program.',
    outputRunning: 'Compiling curiosity…',
    outputDone: 'Software built with logic + experimentation.',
    chipWeb: 'Web applications',
    chipTools: 'Tools & automation',
    chipLogic: 'Algorithms & logic',
    portraitAlt: 'Felipe Veçoski’s GitHub profile avatar',
  },
  about: {
    kicker: '01 / Profile',
    title: 'Curiosity with method. Code with purpose.',
    intro: 'More than a list of technologies: a way of learning by building, testing ideas and understanding how every part of a system works.',
    blocks: [
      { number: '01', title: 'Who I am', text: 'I’m Felipe Veçoski, a Systems Development student. I like turning questions into projects and using programming to build solutions that can be used, tested and improved.' },
      { number: '02', title: 'What I like to build', text: 'Web applications, desktop tools, automation systems and interactive experiences. Projects that connect a useful interface to thoughtful logic.' },
      { number: '03', title: 'Technical interests', text: 'Software engineering, algorithms, mathematics, hardware, chess, game development and tools that expand what people can do with a computer.' },
      { number: '04', title: 'How I learn', text: 'I start with a concrete problem, split the challenge into parts and build a working version. Then I read, test, revisit decisions and refine. The project is part of studying — not just the result.' },
      { number: '05', title: 'Currently exploring', text: 'New ways to integrate applications with external services, data architecture, chess analysis and cross-platform automation, while documenting public projects on GitHub.' },
    ],
    principle: 'Learning by building',
    principleText: 'Problem → prototype → test → refinement',
  },
  projects: {
    kicker: '02 / Selected projects',
    title: 'Software beyond the idea.',
    intro: 'A curated selection of public applications, tools and experiments. Every detail was described from repository code and documentation.',
    search: 'Search by name, description or technology',
    searchLabel: 'Search projects',
    filtersLabel: 'Filter projects by category',
    showing: 'projects found',
    noResults: 'No projects match this search.',
    clear: 'Clear search and filters',
    preview: 'Concept preview',
    previewNote: 'Original visual representation — not a screenshot.',
    featured: 'Featured project',
    studies: 'Experiments & fundamentals',
    studiesText: 'A smaller area for learning records and interface exploration.',
    exploreStudy: 'Explore study',
    updated: 'Updated on',
    liveStats: 'GitHub data',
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
  },
  github: {
    kicker: '03 / GitHub in data',
    title: 'Open code, real data.',
    intro: 'Statistics calculated from public repositories returned by the GitHub API. No made-up metrics.',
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
    languagesNote: 'Distribution by bytes returned by language endpoints. This does not represent proficiency.',
    recent: 'Recent public updates',
    viewAll: 'View all on GitHub',
    refreshed: 'Data updated from GitHub.',
    noDescription: 'Description available in the repository.',
    forkLabel: 'Fork',
  },
  technologies: {
    kicker: '04 / Toolbox',
    title: 'Technology is a means, not a metric.',
    intro: 'Tools found in real projects, grouped by the role they play. No arbitrary proficiency bars.',
  },
  activity: {
    kicker: '05 / Activity & evolution',
    title: 'Learning in public leaves a trail.',
    intro: 'An objective timeline ordered by the latest public pushes recorded on GitHub.',
    push: 'Latest public update',
    source: 'Dates provided by GitHub’s public API',
    viewRepo: 'Open repository',
    profileNote: 'Forks are identified and excluded from the original project curation.',
  },
  terminal: {
    kicker: '06 / Interactive mode',
    title: 'Explore through the terminal.',
    intro: 'Real commands to navigate the content. Use your keyboard or tap a quick command.',
    label: 'Interactive portfolio terminal',
    inputLabel: 'Type a command in the terminal',
    placeholder: 'Type help and press Enter',
    welcome: 'FV Terminal ready. Type help to list commands.',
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
  },
  footer: {
    title: 'Building applications, tools and systems that solve real problems.',
    text: 'The next project starts with a good question.',
    contact: 'Contact and collaboration through GitHub',
    note: 'Public email confirmed in the GitHub profile README.',
    built: 'Designed and built with React, TypeScript and attention to detail.',
    source: 'Portfolio source code',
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

    const baseUrl = new URL(window.location.href);
    baseUrl.search = '';
    baseUrl.hash = '';
    (['pt-BR', 'en', 'x-default'] as const).forEach((locale) => {
      let link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${locale}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = locale;
        document.head.appendChild(link);
      }
      const url = new URL(baseUrl);
      if (locale !== 'x-default') url.searchParams.set('lang', locale);
      link.href = url.toString();
    });
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
