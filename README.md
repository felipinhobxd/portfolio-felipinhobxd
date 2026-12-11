# Felipe Veçoski · Portfolio

I'm a high school student from Curitiba, Brazil. I build small software experiments, enjoy figuring out how computer hardware works, and want to become an electrician.

**[Visit the portfolio](https://felipeve.vercel.app/)** · [Browse projects](https://felipeve.vercel.app/#projects) · [Open the ORIGAMI case study](https://felipeve.vercel.app/projects/origami/)

![Portfolio homepage in dark mode, with Felipe's portrait framed by an animated accretion disk](docs/screenshots/home.webp)

## Explore the site

- **Projects.** Search by name or technology, filter by category, and open a project to see screenshots, demos and source code. ORIGAMI, Move by Move and NoMeuBairro include short case studies.
- **Tech stack and GitHub.** Browse tools through examples from my projects. The activity panel labels live, cached and fallback data.
- **Visuals and accessibility.** The portrait uses a WebGL2 accretion disk with a static fallback. The hero respects reduced motion, and the site works in light and dark themes. Open the command palette with **Ctrl+K** or **⌘K**.

## Selected projects

| Project | What it does | Open |
| --- | --- | --- |
| **ORIGAMI** | Run Python and step through changes to data structures. | [Case study](https://felipeve.vercel.app/projects/origami/) · [Code](https://github.com/felipinhobxd/ORIGAMI) |
| **Move by Move** | Review chess games with Stockfish running in the browser. | [Case study](https://felipeve.vercel.app/projects/move-by-move/) · [Code](https://github.com/felipinhobxd/FreeChessAnalysis) |
| **NoMeuBairro** | Explore community reports, local events and jobs on a map of Curitiba. | [Case study](https://felipeve.vercel.app/projects/no-meu-bairro/) · [Code](https://github.com/felipinhobxd/NoMeuBairro) |
| **Síndrome Chat Overlay** | Display Twitch and YouTube chat on Windows and Android. | [Gallery](https://felipeve.vercel.app/projects/sindrome-overlay/) · [Code](https://github.com/felipinhobxd/Sindrome-Chat-Overlay) |
| **ChatPlays** | Send game commands from live chat to a selected window. | [Gallery](https://felipeve.vercel.app/projects/chat-plays/) · [Code](https://github.com/felipinhobxd/ChatPlays) |
| **Pokémon Auction** | Manage card auctions and automate WhatsApp notifications. | [Details](https://felipeve.vercel.app/projects/leilao-pokemon/) · [Code](https://github.com/felipinhobxd/leilao-Pokemon) |
| **ChatDeusApp** | Animate livestream characters from chat and voice. | [Details](https://felipeve.vercel.app/projects/chat-deus/) · [Code](https://github.com/felipinhobxd/ChatDeusApp) |

## Screenshots

![Project list in light mode showing the filters, search and featured ORIGAMI replay](docs/screenshots/projects.webp)

| Mobile home | ORIGAMI case study |
| :---: | :---: |
| <img src="docs/screenshots/mobile.webp" width="260" alt="Mobile home with the project buttons and portrait inside the black hole"> | <img src="docs/screenshots/details.webp" width="640" alt="ORIGAMI case study with a Bubble Sort comparison and links to the demo and source code"> |

## Run locally

The portfolio uses **React, TypeScript, Vite and CSS**. Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/).

| Command | Purpose |
| --- | --- |
| `npm run check` | Check types and lint, run unit tests, and build the site. |
| `npm run test:e2e` | Run browser and accessibility checks in Chromium. |
| `node scripts/capture-docs.mjs 5173` | Refresh the four README screenshots while the local server is running. |

Install Chromium with `npx playwright install chromium` before running browser tests or refreshing screenshots.

The build writes the static site to `dist/`, including an HTML entry for every project address. Set `VITE_SITE_URL` to the public HTTPS origin for canonical URLs, social previews and the sitemap. Use `VITE_BASE_PATH` when deploying under a subdirectory. See [the environment example](.env.example).

[Project catalog](src/data/projects.ts) · [Design notes](docs/DESIGN_SYSTEM.md) · [GitHub profile](https://github.com/felipinhobxd) · [Email](mailto:felipinhovecoski@gmail.com)
