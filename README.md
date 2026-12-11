# Felipe Veçoski — Portfolio

I am Felipe Veçoski, a 16-year-old high school student from Curitiba, Brazil. I am interested in artificial intelligence, new technology, computer hardware and games, with the ambition of becoming an electrician. This React SPA keeps my personal profile and software experiments in one focused, English-language experience.

![Dark home page with Felipe Veçoski's large name and a real-time WebGL2 black hole](docs/screenshots/home.webp)

## What the site includes

- A concise resume-style opening with Felipe Veçoski's name, personal interests and a GPU-rendered black hole with gravitational lensing, a turbulent accretion disk and Doppler-inspired asymmetry.
- Project search by name, description or technology, category filters and a featured card with key features.
- Shareable project pages with a details drawer, case studies for the three main projects, and a copy-link action.
- A stack explorer with tabs by area and examples drawn from the projects.
- A GitHub dashboard that highlights recent activity and reports its data source. A local cache and a verified fallback keep the dashboard useful when an API request fails.
- A command palette on **Ctrl+K** or **⌘K**, reading progress, back-to-top button, email copying and notifications.
- Entrance, tilt and spotlight animations on cards, plus the portrait's WebGL disk and electric accents. The WebGL renderer pauses offscreen and when the tab is inactive, adapts resolution, and provides a static fallback without WebGL2. Reduced motion keeps the hero effects still.
- Accessibility verified with axe (WCAG A/AA) in both themes, in the drawer, the palette and the mobile menu.

## About Felipe

The opening profile lists Felipe's age, location, high-school status and ambition to become an electrician. The About section focuses on artificial intelligence, emerging technology, computer hardware, games and hands-on curiosity. The software repositories are personal experiments, not claims of professional development experience or electrical qualifications.

## Projects

| Project | What it does | Links |
| --- | --- | --- |
| ORIGAMI | A visual Python lab with step-by-step execution and data structure visualization. | [Demo](https://origami-sand-eight.vercel.app/) · [Code](https://github.com/felipinhobxd/ORIGAMI) |
| Move by Move | Reviews chess games with Stockfish in the browser. | [Demo](https://freechessanalysis.vercel.app/) · [Code](https://github.com/felipinhobxd/FreeChessAnalysis) |
| NoMeuBairro | Brings together community reports and a map of Curitiba's neighborhoods. | [Demo](https://nomeubairro.vercel.app/) · [Code](https://github.com/felipinhobxd/NoMeuBairro) |
| Síndrome Chat Overlay | Shows livestream chat in an overlay for Windows and Android. | [Code](https://github.com/felipinhobxd/Sindrome-Chat-Overlay) |
| ChatPlays | Turns chat messages into game commands. | [Code](https://github.com/felipinhobxd/ChatPlays) |
| Pokémon Auction | Organizes card auctions and automates WhatsApp notifications. | [Dashboard](https://leilaopokemon.vercel.app/) · [Code](https://github.com/felipinhobxd/leilao-Pokemon) |
| ChatDeusApp | Uses chat messages and voice to animate characters during livestreams. | [Code](https://github.com/felipinhobxd/ChatDeusApp) |

The ORIGAMI, Move by Move and NoMeuBairro images were captured from their public demos. Síndrome Chat Overlay and ChatPlays feature screenshots from Felipe, with local window details hidden in the ChatPlays cover. Pokémon Auction and ChatDeusApp show local previews. The Pokémon Auction preview uses fictional data. The portfolio features seven original projects, plus studies and experiments listed on the page.

## Portfolio screenshots

![Projects section in the light theme, with filters, search and the featured ORIGAMI card](docs/screenshots/projects.webp)

| Mobile home page | NoMeuBairro details |
| --- | --- |
| <img src="docs/screenshots/mobile.webp" width="270" alt="Mobile home page with the WebGL2 black hole visual, portrait and profile card"> | <img src="docs/screenshots/details.webp" width="600" alt="Open NoMeuBairro details drawer with links, a map screenshot and technical information"> |

## Run locally

Use Node.js 24 and npm. The site is built with React, TypeScript, Vite and CSS.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/). Run `npm run check` to validate types, lint, unit tests and the build. For browser and accessibility tests, install Chromium the first time.

```sh
npx playwright install chromium
npm run test:e2e
```

The static build is written to `dist/`, with an HTML entry for each `/projects/<id>/` URL. For deployment, set `VITE_SITE_URL` to the site's HTTPS origin so the canonical links, social previews and sitemap use the public address. Use `VITE_BASE_PATH` if it lives in a subdirectory, such as `/portfolio-felipinhobxd/` on GitHub Pages. The [`.env.example`](.env.example) file shows both options. Public GitHub data is queried without a token and has a local fallback for when the API is unavailable.

Iteration captures and README images can be generated with the development server running:

```sh
node scripts/capture.mjs 5193 dark
node scripts/capture-docs.mjs 5193
```

## About the repository

- [Project list and covers](src/data/projects.ts)
- [Portfolio design](docs/DESIGN_SYSTEM.md)
- [Notes on the public projects](docs/PROJECT_AUDIT.md)
- [Felipe's GitHub profile](https://github.com/felipinhobxd) · [Email](mailto:felipinhovecoski@gmail.com)
