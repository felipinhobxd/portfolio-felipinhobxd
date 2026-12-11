# Felipe Veçoski — Portfólio

Sou estudante de Desenvolvimento de Sistemas e uso este site para reunir o que venho criando, de análise de xadrez a ferramentas para lives. O portfólio é uma SPA em React com versões em português e inglês, temas claro e escuro e uma camada de interação pensada para explorar o conteúdo sem perder o foco no que importa: os projetos.

![Página inicial escura com o nome Felipe Veçoski em gradiente, texto digitado, retrato ilustrado e estatísticas dos projetos](docs/screenshots/home.webp)

## O que tem no site

- Abertura com rede de partículas em canvas, título em gradiente, texto digitado, retrato em cartão e um cartão de código com a stack.
- Busca de projetos por nome, descrição ou tecnologia, filtros por categoria e um card de destaque com funcionalidades principais.
- Gaveta de detalhes com visão geral, problema, funcionalidades, decisões técnicas, tecnologias e links, navegável pelos projetos anteriores e seguintes.
- Processo de trabalho em quatro etapas, com abas acessíveis por teclado.
- Explorador de stack com abas por área e a lista completa de ferramentas usadas.
- Painel do GitHub com repositórios, estrelas, forks, distribuição de linguagens e último push. Os dados vêm da API pública, com cache local e uma cópia verificada para quando a API não responde.
- Linha do tempo de atividade e um terminal funcional com `help`, `about`, `projects`, `skills`, `github`, `contact` e `clear`.
- Central de comandos em **Ctrl+K** ou **⌘K**, progresso de leitura, botão de voltar ao topo, cópia do e-mail e notificações.
- Animações de entrada, inclinação e holofote nos cards, contadores animados e marquee de tecnologias, sempre respeitando `prefers-reduced-motion`.
- Acessibilidade verificada com axe (WCAG A/AA) nos dois temas, na gaveta, na paleta e no menu mobile.

## Projetos

| Projeto | O que faz | Links |
| --- | --- | --- |
| Move by Move | Revisa partidas de xadrez com Stockfish no navegador. | [Demo](https://freechessanalysis.vercel.app/) · [Código](https://github.com/felipinhobxd/FreeChessAnalysis) |
| NoMeuBairro | Reúne relatos comunitários e um mapa dos bairros de Curitiba. | [Demo](https://nomeubairro.vercel.app/) · [Código](https://github.com/felipinhobxd/NoMeuBairro) |
| Síndrome Chat Overlay | Mostra o chat de uma live em uma sobreposição para Windows e Android. | [Código](https://github.com/felipinhobxd/Sindrome-Chat-Overlay) |
| ChatPlays | Converte mensagens do chat em comandos para jogos. | [Código](https://github.com/felipinhobxd/ChatPlays) |
| Leilão Pokémon | Organiza leilões de cartas e automatiza avisos pelo WhatsApp. | [Painel](https://leilaopokemon.vercel.app/) · [Código](https://github.com/felipinhobxd/leilao-Pokemon) |
| ChatDeusApp | Usa mensagens e voz do chat para animar personagens em lives. | [Código](https://github.com/felipinhobxd/ChatDeusApp) |

As imagens de Move by Move e NoMeuBairro foram capturadas nas demos públicas. Os demais projetos usam um visual abstrato com a cor e o ícone da categoria. O portfólio reúne seis projetos autorais em destaque, além de estudos e experimentos listados na página.

## Capturas do portfólio

![Seção de projetos no tema claro, com filtros, busca e o card em destaque do Move by Move](docs/screenshots/projects.webp)

| Página inicial no celular | Detalhes do NoMeuBairro |
| --- | --- |
| <img src="docs/screenshots/mobile.webp" width="270" alt="Página inicial no celular com o nome, o texto digitado, os botões e as estatísticas"> | <img src="docs/screenshots/details.webp" width="600" alt="Gaveta de detalhes do NoMeuBairro aberta, com links, captura do mapa e informações técnicas"> |

## Rodar localmente

Use Node.js 24 e npm. O site é feito com React, TypeScript, Vite e CSS.

```sh
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173/). Rode `npm run check` para validar tipos, lint, testes unitários e build. Para os testes de navegador e acessibilidade, instale o Chromium na primeira vez.

```sh
npx playwright install chromium
npm run test:e2e
```

O build estático fica em `dist/`. Para publicação, configure `VITE_SITE_URL` com a origem HTTPS do site. Use `VITE_BASE_PATH` se ele ficar em um subdiretório, como `/portfolio-felipinhobxd/` no GitHub Pages. O arquivo [`.env.example`](.env.example) mostra as duas opções. Os dados públicos do GitHub são consultados sem token e têm uma cópia local para quando a API estiver indisponível.

As capturas de iteração e as imagens do README podem ser geradas com o servidor de desenvolvimento em execução:

```sh
node scripts/capture.mjs 5193 dark
node scripts/capture-docs.mjs 5193
```

## Sobre o repositório

- [Lista de projetos e capturas](src/data/projects.ts)
- [Design do portfólio](docs/DESIGN_SYSTEM.md)
- [Notas sobre os projetos públicos](docs/PROJECT_AUDIT.md)
- [Perfil do Felipe no GitHub](https://github.com/felipinhobxd) · [E-mail](mailto:felipinhovecoski@gmail.com)
