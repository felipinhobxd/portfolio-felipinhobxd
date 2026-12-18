import type { Language, Project, ProjectCategory } from '../types';

const github = (repo: string) => `https://github.com/felipinhobxd/${repo}`;

export const projects: Project[] = [
  {
    id: 'origami',
    repoName: 'ORIGAMI',
    name: 'ORIGAMI',
    screenshot: {
      file: 'origami.webp',
      width: 1360,
      height: 810,
      alt: { 'pt-BR': 'Replay do Bubble Sort no ORIGAMI com dois valores destacados, código e linha do tempo', en: 'ORIGAMI Bubble Sort replay showing two highlighted values alongside the source code and timeline' },
    },
    gallery: [{
      file: 'origami-editor.webp',
      width: 1380,
      height: 860,
      alt: { 'pt-BR': 'Editor do ORIGAMI com a lista de arquivos e o exemplo Bubble Sort', en: 'ORIGAMI editor with the file list and Bubble Sort example' },
      caption: { 'pt-BR': 'Editor antes de executar', en: 'The editor before running the example' },
    }],
    categories: ['web'],
    description: {
      'pt-BR': 'Um laboratório visual de Python: execute o código, pause a reprodução e veja o que mudou em cada passo.',
      en: 'A visual Python lab. Run your code, pause the replay, and see what changed at each step.',
    },
    overview: {
      'pt-BR': 'ORIGAMI combina um editor CodeMirror com um runtime Python no navegador e um painel visual para acompanhar estruturas de dados durante a execução.',
      en: 'ORIGAMI combines a CodeMirror editor with an in-browser Python runtime and a visual panel that follows data structures while the program runs.',
    },
    problem: {
      'pt-BR': 'Tornar visível o que acontece dentro de um algoritmo, em vez de depender apenas da saída final do terminal.',
      en: 'Make what happens inside an algorithm visible, instead of relying only on the final terminal output.',
    },
    caseStudy: {
      contribution: {
        'pt-BR': 'Criei o editor, a reprodução passo a passo e as visualizações das estruturas de dados.',
        en: 'I built the editor, the step-by-step replay, and the views that show how arrays, queues and the call stack change during a run.',
      },
      decision: {
        'pt-BR': 'Usei Pyodide em um Web Worker para o código Python rodar sem travar o editor.',
        en: 'I put the Python runtime in a Web Worker so a running example can leave the editor responsive. The trace records changes for replay at the reader’s pace.',
      },
      impact: {
        'pt-BR': 'O resultado transforma uma saída invisível em uma experiência que estudantes podem pausar, inspecionar e entender no próprio ritmo.',
        en: 'The result turns invisible execution into an experience students can pause, inspect and understand at their own pace.',
      },
      tryIt: {
        'pt-BR': 'Abra a demo, execute Bubble Sort e avance um passo por vez para ver as comparações e trocas.',
        en: 'Open the demo, run Bubble Sort, then step through the replay to follow a comparison and the resulting swap.',
      },
    },
    features: {
      'pt-BR': ['Reprodução passo a passo com pausa e avanço', 'Visualizações de array, pilha, fila, lista ligada e pilha de chamadas', 'Exemplos como Bubble Sort, Quicksort, factorial e BFS', 'Arquivos salvos localmente no navegador'],
      en: ['Step-by-step replay with pause and scrub controls', 'Array, stack, queue, linked list and call stack visualizations', 'Examples including Bubble Sort, Quicksort, factorial and BFS', 'Files saved locally in the browser'],
    },
    technical: {
      'pt-BR': ['React e TypeScript com Vite', 'Editor CodeMirror e Pyodide em Web Worker', 'Persistência local com IndexedDB', 'Testes com Vitest e Playwright'],
      en: ['React and TypeScript with Vite', 'CodeMirror editor and Pyodide in a Web Worker', 'Local persistence with IndexedDB', 'Vitest and Playwright tests'],
    },
    technologies: ['React', 'TypeScript', 'Vite', 'CodeMirror', 'Pyodide'],
    repo: github('ORIGAMI'),
    demo: 'https://origami-sand-eight.vercel.app/',
    status: { 'pt-BR': 'Demo pública · código aberto', en: 'Live demo · open source' },
  },
  {
    id: 'move-by-move',
    repoName: 'FreeChessAnalysis',
    name: 'Move by Move',
    screenshot: {
      file: 'move-by-move.webp',
      alt: { 'pt-BR': 'Tabuleiro e resultado da revisão de uma partida de exemplo no Move by Move', en: 'Board and review results for a sample game in Move by Move' },
    },
    categories: ['web'],
    description: {
      'pt-BR': 'Análise e revisão de partidas de xadrez com Stockfish 19, jogada por jogada.',
      en: 'Chess game analysis and review with Stockfish 19, move by move.',
    },
    overview: {
      'pt-BR': 'Uma aplicação web para estudar partidas com avaliação do Stockfish, classificação de jogadas e recursos de revisão. O projeto transforma uma sequência de lances em uma experiência de aprendizado navegável.',
      en: 'A web application for studying games with Stockfish evaluations, move classification and review tools. The project turns a sequence of moves into a navigable learning experience.',
    },
    problem: {
      'pt-BR': 'Entender onde uma partida mudou de rumo e quais decisões merecem revisão, sem depender apenas do resultado final.',
      en: 'Understand where a game changed course and which decisions deserve review, without relying only on the final result.',
    },
    caseStudy: {
      contribution: {
        'pt-BR': 'Criei uma interface de revisão que reúne tabuleiro, gráfico de avaliação e classificação de lances.',
        en: 'I built a review flow that brings the board, evaluation graph and move classifications together so you can find a turning point and inspect the position.',
      },
      decision: {
        'pt-BR': 'Mantive o Stockfish no navegador para permitir a análise local da partida.',
        en: 'I run Stockfish in the browser so the game can be analyzed locally. The interface translates engine evaluations into a review you can navigate move by move.',
      },
      impact: {
        'pt-BR': 'A análise deixa de ser apenas uma sequência de números e vira um caminho claro para encontrar momentos decisivos e estudar alternativas.',
        en: 'The analysis becomes more than a stream of numbers: it gives players a clear path to find turning points and study alternatives.',
      },
      tryIt: {
        'pt-BR': 'Abra a demo, analise uma partida e volte ao lance em que a avaliação mais mudou.',
        en: 'Open the demo and analyze a game. Jump to a move where the evaluation changes sharply, then compare the played move with the suggested line.',
      },
    },
    features: {
      'pt-BR': ['Análise e classificação de jogadas', 'Avaliação de precisão e oportunidades perdidas', 'Gráficos de avaliação e variações', 'Puzzles e treinamento', 'Perfis do Stockfish e suporte a múltiplos idiomas'],
      en: ['Move analysis and classification', 'Accuracy evaluation and missed opportunities', 'Evaluation graphs and variations', 'Puzzles and training', 'Stockfish profiles and multilingual support'],
    },
    technical: {
      'pt-BR': ['Stockfish 19 executado localmente no navegador', 'Testes automatizados e metodologia documentada', 'Interface web com visualizações de avaliação'],
      en: ['Stockfish 19 running locally in the browser', 'Automated tests and documented methodology', 'Web interface with evaluation visualizations'],
    },
    technologies: ['JavaScript', 'Stockfish 19', 'chess.js', 'HTML', 'CSS', 'Playwright', 'Vercel'],
    repo: github('FreeChessAnalysis'),
    demo: 'https://freechessanalysis.vercel.app/',
    status: { 'pt-BR': 'Aplicação web pública', en: 'Public web application' },
  },
  {
    id: 'no-meu-bairro',
    repoName: 'NoMeuBairro',
    name: 'NoMeuBairro',
    screenshot: {
      file: 'no-meu-bairro.webp',
      alt: { 'pt-BR': 'Mapa comunitário de Curitiba com filtros de relatos, eventos e empregos', en: 'Community map of Curitiba with filters for reports, events and jobs' },
    },
    categories: ['web'],
    description: {
      'pt-BR': 'Plataforma comunitária que conecta relatos, eventos, oportunidades e empresas locais.',
      en: 'A community platform connecting reports, events, opportunities and local businesses.',
    },
    overview: {
      'pt-BR': 'Uma plataforma de participação local com feed, mapa interativo, perfis e diferentes formatos de publicação. Reúne experiência de interface, dados relacionais e regras de moderação em um mesmo produto.',
      en: 'A local participation platform with a feed, interactive map, profiles and multiple publication formats. It brings interface work, relational data and moderation rules into one product.',
    },
    problem: {
      'pt-BR': 'Centralizar informações da comunidade que normalmente ficam dispersas: relatos, comentários, eventos, vagas e negócios locais.',
      en: 'Centralize community information that is usually scattered: reports, comments, events, jobs and local businesses.',
    },
    caseStudy: {
      team: true,
      contribution: {
        'pt-BR': 'Em equipe, reunimos relatos, eventos e vagas em um feed e um mapa de Curitiba.',
        en: 'Our team built a community feed and map where people can find local reports, events and job opportunities. The project credits name all five contributors.',
      },
      decision: {
        'pt-BR': 'Usamos Supabase e PostgreSQL para reunir tipos de publicação e manter regras de acesso no banco.',
        en: 'We used Supabase and PostgreSQL to support several kinds of posts with shared profiles, while keeping access rules in the database.',
      },
      impact: {
        'pt-BR': 'O produto reúne cinco colaboradores e diferentes necessidades locais em uma experiência pública única para Curitiba.',
        en: 'The product brings five contributors and several local needs together in one public experience for Curitiba.',
      },
      tryIt: {
        'pt-BR': 'Abra a versão pública, vá ao mapa e alterne entre relatos, eventos e vagas.',
        en: 'Open the public site, go to the map and switch between reports, events and jobs to see how each category is presented.',
      },
    },
    features: {
      'pt-BR': ['Feed comunitário, relatos e comentários', 'Mapa interativo, eventos e vagas', 'Empresas, perfis, notificações e busca global', 'Administração e moderação', 'PWA e monitoramento da aplicação'],
      en: ['Community feed, reports and comments', 'Interactive map, events and jobs', 'Businesses, profiles, notifications and global search', 'Administration and moderation', 'PWA and application monitoring'],
    },
    technical: {
      'pt-BR': ['React e TypeScript com Supabase', 'Segurança e regras de banco de dados', 'Arquitetura para múltiplos domínios da comunidade'],
      en: ['React and TypeScript with Supabase', 'Database security and access rules', 'Architecture spanning multiple community domains'],
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Leaflet', 'PWA', 'Vercel'],
    repo: github('NoMeuBairro'),
    demo: 'https://nomeubairro.vercel.app/',
    status: { 'pt-BR': 'Versão publicada · em evolução', en: 'Published version · evolving' },
    credit: {
      'pt-BR': 'Projeto desenvolvido por Felipe, Gustavo, Jonathan, Sophia e Maria. Créditos registrados no README do repositório.',
      en: 'Project developed by Felipe, Gustavo, Jonathan, Sophia and Maria. Credits are recorded in the repository README.',
    },
  },
  {
    id: 'sindrome-overlay',
    repoName: 'Sindrome-Chat-Overlay',
    name: 'Síndrome Chat Overlay',
    screenshot: {
      file: 'sindrome-overlay.webp',
      width: 1152,
      height: 720,
      alt: { 'pt-BR': 'Chat do Twitch e YouTube em dois modos do Síndrome Chat Overlay no Windows', en: 'Twitch and YouTube chat side by side in two display modes of Síndrome Chat Overlay for Windows' },
    },
    gallery: [
      {
        file: 'sindrome-overlay-transparent.webp',
        width: 434,
        height: 644,
        alt: { 'pt-BR': 'Mensagens do Twitch e YouTube sobrepostas a um fundo de ondas', en: 'Twitch and YouTube messages over a dark wave background' },
        caption: { 'pt-BR': 'Overlay transparente', en: 'Transparent overlay' },
      },
      {
        file: 'sindrome-overlay-dark.webp',
        width: 440,
        height: 654,
        alt: { 'pt-BR': 'Painel escuro do chat com mensagens, emotes e selos', en: 'Dark chat panel with messages, emotes and badges' },
        caption: { 'pt-BR': 'Painel com fundo escuro', en: 'Dark chat panel' },
      },
    ],
    categories: ['desktop', 'android', 'automation'],
    description: {
      'pt-BR': 'Chat transparente da Twitch e YouTube sobre jogos, no Windows e Android.',
      en: 'Transparent Twitch and YouTube chat over games, on Windows and Android.',
    },
    overview: {
      'pt-BR': 'Aplicativo multiplataforma para manter mensagens visíveis durante uma transmissão ou sessão de jogo. Combina integração com plataformas de chat, apresentação de emotes e badges e comportamento de janela transparente.',
      en: 'A cross-platform application that keeps messages visible during a stream or game session. It combines chat platform integrations, emote and badge rendering, and transparent window behavior.',
    },
    problem: {
      'pt-BR': 'Acompanhar a conversa sem alternar de janela ou ocupar o espaço de uma segunda tela.',
      en: 'Follow the conversation without switching windows or requiring a second screen.',
    },
    features: {
      'pt-BR': ['Mensagens da Twitch e YouTube', 'Emotes, badges e sons', 'Transparência e click-through', 'Controles para jogos e perfis de configuração', 'Instalador Windows, versão portátil e APK Android'],
      en: ['Twitch and YouTube messages', 'Emotes, badges and sounds', 'Transparency and click-through', 'In-game controls and configuration profiles', 'Windows installer, portable version and Android APK'],
    },
    technical: {
      'pt-BR': ['Builds para Windows e Android', 'Integração com serviços externos de chat', 'Verificação SHA-256 e build automatizado'],
      en: ['Windows and Android builds', 'Integration with external chat services', 'SHA-256 verification and automated builds'],
    },
    technologies: ['Python', 'PySide6', 'Java', 'Twitch IRC', 'YouTube Data API', 'Inno Setup', 'GitHub Actions'],
    repo: github('Sindrome-Chat-Overlay'),
    status: { 'pt-BR': 'Windows + Android', en: 'Windows + Android' },
    credit: {
      'pt-BR': 'Implementação independente em Python. Experiência inspirada por Transparent Twitch Chat Overlay (baffler) e Ghost Chat (Enubia), conforme os créditos do projeto.',
      en: 'Independent Python implementation. Experience inspired by Transparent Twitch Chat Overlay (baffler) and Ghost Chat (Enubia), as credited by the project.',
    },
  },
  {
    id: 'chat-plays',
    repoName: 'ChatPlays',
    name: 'ChatPlays',
    screenshot: {
      file: 'chat-plays.webp',
      width: 1152,
      height: 440,
      alt: { 'pt-BR': 'Seleção de jogo no ChatPlays, com os detalhes das janelas locais ocultos', en: 'ChatPlays game selection with local window details hidden' },
    },
    gallery: [
      {
        file: 'chat-plays-profiles.webp',
        width: 1280,
        height: 316,
        alt: { 'pt-BR': 'Lista de perfis do ChatPlays com Minecraft e Pokémon', en: 'ChatPlays game profile list showing Minecraft and Pokémon' },
        caption: { 'pt-BR': 'Perfis por jogo', en: 'Game profiles' },
      },
      {
        file: 'chat-plays-connections.webp',
        width: 1280,
        height: 397,
        alt: { 'pt-BR': 'Formulário de conexão do ChatPlays para Twitch e YouTube Live', en: 'ChatPlays connection form for Twitch and YouTube Live' },
        caption: { 'pt-BR': 'Conexões com Twitch e YouTube', en: 'Twitch and YouTube connections' },
      },
    ],
    categories: ['desktop', 'automation'],
    description: {
      'pt-BR': 'Controle de jogos e emuladores pelo chat, com comandos direcionados à janela certa.',
      en: 'Control games and emulators through chat, with commands sent to the intended window.',
    },
    overview: {
      'pt-BR': 'Aplicativo desktop nativo em Python que transforma mensagens do chat em entradas de teclado configuráveis. A seleção explícita da janela e as proteções de envio fazem parte central da proposta.',
      en: 'A native Python desktop application that turns chat messages into configurable keyboard input. Explicit window selection and delivery safeguards are central to its design.',
    },
    problem: {
      'pt-BR': 'Permitir participação coletiva em jogos controlados por teclado sem enviar comandos acidentalmente a outros programas.',
      en: 'Enable collective participation in keyboard-driven games without accidentally sending commands to other programs.',
    },
    features: {
      'pt-BR': ['Seleção da janela de destino', 'Perfis por jogo e comandos configuráveis', 'Fila de entrada', 'Integração com Twitch e YouTube', 'Proteções contra envio para outros programas'],
      en: ['Target window selection', 'Per-game profiles and configurable commands', 'Input queue', 'Twitch and YouTube integration', 'Safeguards against sending input to other programs'],
    },
    technical: {
      'pt-BR': ['Automação de entrada direcionada por janela', 'Configuração reutilizável para diferentes jogos', 'Aplicativo desktop nativo com Tkinter e PostMessage do Windows'],
      en: ['Window-targeted input automation', 'Reusable configuration for different games', 'Native Tkinter desktop application with Windows PostMessage'],
    },
    technologies: ['Python', 'Tkinter', 'Twitch IRC', 'YouTube', 'Windows PostMessage'],
    repo: github('ChatPlays'),
    status: { 'pt-BR': 'Aplicativo desktop público', en: 'Public desktop application' },
    credit: {
      'pt-BR': 'Partes da conexão Twitch/YouTube e do mapeamento de teclas adaptadas do projeto TwitchPlays de DougDoug e de versões anteriores do ChatPlays, sob licença MIT.',
      en: 'Parts of the Twitch/YouTube connection and keyboard mapping adapted from DougDoug’s TwitchPlays project and earlier ChatPlays versions, under the MIT license.',
    },
  },
  {
    id: 'leilao-pokemon',
    repoName: 'leilao-Pokemon',
    name: 'Pokémon Auction',
    screenshot: {
      file: 'leilao-pokemon.webp',
      alt: { 'pt-BR': 'Assistente de criação de leilão com dados fictícios', en: 'Pokémon Auction creation wizard in the local preview with fictional data' },
    },
    categories: ['web', 'automation'],
    description: {
      'pt-BR': 'Gestão administrativa de leilões de cartas com automação de eventos e WhatsApp.',
      en: 'Administrative card auction management with event automation and WhatsApp integration.',
    },
    overview: {
      'pt-BR': 'Sistema administrativo para organizar leilões de cartas, combinar votações e arremates e automatizar comunicações. A aplicação web trabalha em conjunto com um worker Node.js.',
      en: 'A system for managing card auctions, combining votes and winning bids, and automating communication. The web application works alongside a Node.js worker.',
    },
    problem: {
      'pt-BR': 'Organizar eventos do leilão, persistir operações e acompanhar entregas de mensagens em um fluxo administrativo único.',
      en: 'Organize auction events, persist operations and track message deliveries in one administrative flow.',
    },
    features: {
      'pt-BR': ['Gestão de leilões, votações e arremates', 'Integração com WhatsApp via Baileys', 'Processamento de eventos por worker', 'Persistência transacional', 'Monitoramento de entregas'],
      en: ['Auction, voting and winning-bid management', 'WhatsApp integration through Baileys', 'Worker-based event processing', 'Transactional persistence', 'Delivery monitoring'],
    },
    technical: {
      'pt-BR': ['Next.js, Supabase e PostgreSQL', 'Worker Node.js desacoplado da interface', 'Automação de WhatsApp orientada a eventos'],
      en: ['Next.js, Supabase and PostgreSQL', 'Node.js worker decoupled from the interface', 'Event-driven WhatsApp automation'],
    },
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Baileys'],
    repo: github('leilao-Pokemon'),
    demo: 'https://leilaopokemon.vercel.app/',
    status: { 'pt-BR': 'Web + worker de automação', en: 'Web + automation worker' },
    credit: {
      'pt-BR': 'Projeto independente, sem associação oficial com The Pokémon Company ou Nintendo.',
      en: 'Independent project, not officially affiliated with The Pokémon Company or Nintendo.',
    },
  },
  {
    id: 'chat-deus',
    repoName: 'ChatDeusApp',
    name: 'ChatDeusApp',
    screenshot: {
      file: 'chat-deus.webp',
      alt: { 'pt-BR': 'Painel local do ChatDeusApp com três jogadores e controles de voz', en: 'Local ChatDeusApp control panel with three player slots and voice controls' },
    },
    categories: ['desktop', 'automation'],
    description: {
      'pt-BR': 'Personagens animados, TTS e comandos da Twitch integrados ao OBS.',
      en: 'Animated characters, TTS and Twitch commands integrated with OBS.',
    },
    overview: {
      'pt-BR': 'Aplicação Windows que combina chat, voz e elementos visuais para transmissões. O projeto reúne personagens animados, síntese de voz e integração com OBS.',
      en: 'A Windows application combining chat, voice and visual elements for broadcasts. The project brings together animated characters, speech synthesis and OBS integration.',
    },
    problem: {
      'pt-BR': 'Dar forma audiovisual às interações do chat e controlar sua apresentação em uma cena de transmissão.',
      en: 'Give chat interactions an audiovisual form and control how they appear in a broadcast scene.',
    },
    features: {
      'pt-BR': ['Personagens animados', 'Vozes neurais e TTS', 'Integração com OBS', 'Comandos do chat e configurações de jogadores', 'Integração com Twitch'],
      en: ['Animated characters', 'Neural voices and TTS', 'OBS integration', 'Chat commands and player settings', 'Twitch integration'],
    },
    technical: {
      'pt-BR': ['Fluxo entre Twitch, aplicação desktop e OBS', 'Síntese de texto em fala', 'Configuração de personagens e jogadores'],
      en: ['Flow between Twitch, desktop application and OBS', 'Text-to-speech synthesis', 'Character and player configuration'],
    },
    technologies: ['Python', 'Twitch API', 'OBS', 'Edge TTS', 'gTTS'],
    repo: github('ChatDeusApp'),
    status: { 'pt-BR': 'Aplicação Windows pública', en: 'Public Windows application' },
    credit: {
      'pt-BR': 'Baseado no conceito de DougDougGithub/ChatGodApp. A licença MIT e os avisos do projeto original são preservados no repositório.',
      en: 'Based on the concept of DougDougGithub/ChatGodApp. The MIT license and original project notices are preserved in the repository.',
    },
  },
  {
    id: 'sindrome-site',
    repoName: 'SindromeSite',
    name: 'Síndrome Site',
    categories: ['web', 'studies'],
    description: { 'pt-BR': 'Página de links do Síndrome Games com partículas interativas e recursos de PWA.', en: 'A Síndrome Games link page with interactive particles and PWA features.' },
    overview: { 'pt-BR': 'Site de links desenvolvido em HTML, CSS e JavaScript puro, com identidade visual gamer, Canvas interativo, manifest para instalação e metadados de compartilhamento.', en: 'A link page built with plain HTML, CSS and JavaScript, featuring a gamer visual identity, interactive Canvas, install manifest and sharing metadata.' },
    problem: { 'pt-BR': 'Explorar construção de páginas, estilos e comportamento no navegador.', en: 'Explore page construction, styling and browser behavior.' },
    features: { 'pt-BR': ['Partículas em Canvas que respondem a mouse e toque', 'Microinterações e efeito ripple', 'Manifest para PWA', 'Web Share API e metadados de compartilhamento'], en: ['Canvas particles responding to mouse and touch', 'Microinteractions and ripple effect', 'PWA manifest', 'Web Share API and sharing metadata'] },
    technical: { 'pt-BR': ['JavaScript, CSS e HTML sem framework', 'Canvas e Web Share API'], en: ['JavaScript, CSS and HTML without a framework', 'Canvas and Web Share API'] },
    technologies: ['JavaScript', 'CSS', 'HTML', 'Canvas', 'PWA'],
    repo: github('SindromeSite'),
    status: { 'pt-BR': 'Experimento web', en: 'Web experiment' },
    secondary: true,
  },
  {
    id: 'python-course',
    repoName: 'Python-course',
    name: 'Python Course',
    categories: ['studies'],
    description: { 'pt-BR': 'Exercícios e registros de estudo em Python.', en: 'Python exercises and study records.' },
    overview: { 'pt-BR': 'Repositório dedicado à prática de Python e consolidação de fundamentos por exercícios.', en: 'A repository dedicated to Python practice and consolidating fundamentals through exercises.' },
    problem: { 'pt-BR': 'Praticar sintaxe, lógica e resolução de problemas com implementações executáveis.', en: 'Practice syntax, logic and problem solving with executable implementations.' },
    features: { 'pt-BR': ['Exercícios organizados em Python-100days', 'Registros práticos dos dias 1 a 5', 'Prática de lógica e fundamentos'], en: ['Exercises organized in Python-100days', 'Practical records for days 1 through 5', 'Logic and fundamentals practice'] },
    technical: { 'pt-BR': ['Código Python organizado em diretórios diários'], en: ['Python code organized in daily directories'] },
    technologies: ['Python'],
    repo: github('Python-course'),
    status: { 'pt-BR': 'Repositório de estudos', en: 'Study repository' },
    secondary: true,
  },
  {
    id: 'visualg-course',
    repoName: 'VisuALG-logic-course',
    name: 'Logic with VisuALG',
    categories: ['studies'],
    description: { 'pt-BR': 'Exercícios e desafios de lógica de programação em Portugol.', en: 'Programming logic exercises and challenges in Portugol.' },
    overview: { 'pt-BR': 'Coleção de exercícios desenvolvidos durante o curso de Algoritmos de Nelio Alves, com foco em fundamentos.', en: 'A collection of exercises developed during Nelio Alves’ Algorithms course, focused on fundamentals.' },
    problem: { 'pt-BR': 'Desenvolver raciocínio algorítmico antes de adicionar camadas de frameworks e infraestrutura.', en: 'Develop algorithmic reasoning before adding frameworks and infrastructure layers.' },
    features: { 'pt-BR': ['Algoritmos em Portugol', 'Exercícios e desafios de lógica'], en: ['Algorithms in Portugol', 'Logic exercises and challenges'] },
    technical: { 'pt-BR': ['VisuALG e fundamentos de algoritmos'], en: ['VisuALG and algorithm fundamentals'] },
    technologies: ['Portugol', 'VisuALG'],
    repo: github('VisuALG-logic-course'),
    status: { 'pt-BR': 'Repositório de estudos', en: 'Study repository' },
    secondary: true,
  },
];

export const featuredProjects = projects.filter((project) => !project.secondary);
export const studyProjects = projects.filter((project) => project.secondary);

export const categoryLabels: Record<ProjectCategory | 'all', Record<Language, string>> = {
  all: { 'pt-BR': 'Todos', en: 'All' },
  web: { 'pt-BR': 'Web', en: 'Web' },
  desktop: { 'pt-BR': 'Desktop', en: 'Desktop' },
  android: { 'pt-BR': 'Android', en: 'Android' },
  automation: { 'pt-BR': 'Automação', en: 'Automation' },
  studies: { 'pt-BR': 'Estudos', en: 'Studies' },
};

export function getProjectByRepo(repoName: string) {
  return projects.find((project) => project.repoName === repoName);
}

export function filterProjects(query: string, category: ProjectCategory | 'all', includeStudies = true) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return projects.filter((project) => {
    if (!includeStudies && project.secondary) return false;
    const categoryMatch = category === 'all' || project.categories.includes(category);
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;
    const searchable = [
      project.name,
      project.repoName,
      project.description['pt-BR'],
      project.description.en,
      ...project.technologies,
    ].join(' ').toLocaleLowerCase();
    return searchable.includes(normalizedQuery);
  });
}
