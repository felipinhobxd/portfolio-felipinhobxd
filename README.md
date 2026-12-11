# Felipe Veçoski — Portfolio

I am a Systems Development student, and I use this site to bring together what I have been building, from chess analysis to livestream tools. The portfolio is a React SPA with an English interface, light and dark themes, and an interaction layer designed to explore the content without losing focus on what matters: the projects.

![Dark home page with Felipe Veçoski's large name, circular portrait and smooth animated ring](docs/screenshots/home.webp)

## What the site includes

- A concise resume-style opening with Felipe Veçoski's name, role, short profile and a large circular portrait with nothing overlaid on the photo.
- Project search by name, description or technology, category filters and a featured card with key features.
- A details drawer with overview, problem, features, technical decisions, technologies and links, navigable through the previous and next projects.
- A stack explorer with tabs by area and the full list of tools used.
- A GitHub dashboard with repositories, stars, forks, language distribution and latest push. Data comes from the public API, with a local cache and a verified fallback for when the API does not respond.
- A command palette on **Ctrl+K** or **⌘K**, reading progress, back-to-top button, email copying and notifications.
- Entrance, tilt and spotlight animations on cards, animated counters and a technology marquee, always respecting `prefers-reduced-motion`.
- Accessibility verified with axe (WCAG A/AA) in both themes, in the drawer, the palette and the mobile menu.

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

The ORIGAMI, Move by Move and NoMeuBairro images were captured from the public demos. The other projects use an abstract visual with the category color and icon. The portfolio features seven original projects, plus studies and experiments listed on the page.

## Portfolio screenshots

![Projects section in the light theme, with filters, search and the featured ORIGAMI card](docs/screenshots/projects.webp)

| Mobile home page | NoMeuBairro details |
| --- | --- |
| <img src="docs/screenshots/mobile.webp" width="270" alt="Mobile home page with the circular portrait, typed text, buttons and statistics"> | <img src="docs/screenshots/details.webp" width="600" alt="Open NoMeuBairro details drawer with links, a map screenshot and technical information"> |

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

The static build is written to `dist/`. For deployment, set `VITE_SITE_URL` to the site's HTTPS origin. Use `VITE_BASE_PATH` if it lives in a subdirectory, such as `/portfolio-felipinhobxd/` on GitHub Pages. The [`.env.example`](.env.example) file shows both options. Public GitHub data is queried without a token and has a local fallback for when the API is unavailable.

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
