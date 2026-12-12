<div align="center">

# Felipe Veçoski

**Curious about how things work.**

High school student from Curitiba, Brazil · Technology and hardware enthusiast · Future electrician

[**Explore the portfolio**](https://felipeve.vercel.app/) &nbsp; · &nbsp; [Projects](https://felipeve.vercel.app/#projects) &nbsp; · &nbsp; [GitHub](https://github.com/felipinhobxd) &nbsp; · &nbsp; [Email](mailto:felipinhovecoski@gmail.com)

<br>

[![Portfolio homepage with Felipe's portrait inside a glowing accretion disk](docs/screenshots/home.webp)](https://felipeve.vercel.app/)

<sub>Built with React, TypeScript, Vite and a little curiosity.</sub>

</div>

---

## A closer look

The portfolio brings together my software experiments, interests and the tools I use. Each project has its own page with screenshots, a description and links to its source code.

<table>
<tr>
<td align="center" width="31%"><strong>Made for mobile</strong><br><sub>A responsive view of the portfolio</sub><br><br><img src="docs/screenshots/mobile.webp?v=20261212" width="260" alt="Mobile portfolio homepage with Felipe's portrait in a black hole"></td>
<td align="center" width="69%"><strong>Inside a project</strong><br><sub>ORIGAMI, a visual Python lab</sub><br><br><img src="docs/screenshots/details.webp?v=20261212" width="640" alt="ORIGAMI case study showing a Bubble Sort replay and project links"></td>
</tr>
</table>

## Projects

| | Project | Explore |
| :---: | --- | --- |
| 🧩 | **ORIGAMI**<br><sub>Watch Python code unfold, one step at a time.</sub> | [Details](https://felipeve.vercel.app/projects/origami/) · [Code](https://github.com/felipinhobxd/ORIGAMI) |
| ♟️ | **Move by Move**<br><sub>Review chess games with Stockfish in the browser.</sub> | [Details](https://felipeve.vercel.app/projects/move-by-move/) · [Code](https://github.com/felipinhobxd/FreeChessAnalysis) |
| 📍 | **NoMeuBairro**<br><sub>Find community reports, events and jobs in Curitiba.</sub> | [Details](https://felipeve.vercel.app/projects/no-meu-bairro/) · [Code](https://github.com/felipinhobxd/NoMeuBairro) |
| 💬 | **Síndrome Chat Overlay**<br><sub>Bring Twitch and YouTube chat into an overlay.</sub> | [Gallery](https://felipeve.vercel.app/projects/sindrome-overlay/) · [Code](https://github.com/felipinhobxd/Sindrome-Chat-Overlay) |
| 🎮 | **ChatPlays**<br><sub>Turn live chat messages into game controls.</sub> | [Gallery](https://felipeve.vercel.app/projects/chat-plays/) · [Code](https://github.com/felipinhobxd/ChatPlays) |
| ⚡ | **Pokémon Auction**<br><sub>Manage card auctions and automate notifications.</sub> | [Details](https://felipeve.vercel.app/projects/leilao-pokemon/) · [Code](https://github.com/felipinhobxd/leilao-Pokemon) |
| 🎙️ | **ChatDeusApp**<br><sub>Animate livestream characters with chat and voice.</sub> | [Details](https://felipeve.vercel.app/projects/chat-deus/) · [Code](https://github.com/felipinhobxd/ChatDeusApp) |

<br>

[![Project section with filters, search and the featured ORIGAMI project](docs/screenshots/projects.webp?v=20261212)](https://felipeve.vercel.app/#projects)

## Behind the portfolio

**Explore.** Search and filter projects, browse tools by category, and open individual project pages. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open the command center.

**Visual details.** A WebGL2 accretion disk surrounds the portrait, and electric accents highlight my goal of becoming an electrician. The effects respect reduced motion, and the black hole has a static fallback.

**Live data.** The GitHub panel shows recent activity and labels data from the API, cache or saved fallback.

## Run locally

You'll need Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/). The app uses React, TypeScript, Vite and CSS.

<details>
<summary><strong>Checks, screenshots and deployment</strong></summary>

<br>

| Command | Purpose |
| --- | --- |
| `npm run check` | Type checking, linting, unit tests and production build |
| `npm run test:e2e` | Browser and accessibility tests |
| `node scripts/capture-docs.mjs 5173` | Refresh the README screenshots with the local server running |

Install Chromium first with `npx playwright install chromium`.

The build writes to `dist/` and generates an HTML entry for each project. Set `VITE_SITE_URL` to the public HTTPS origin for canonical URLs, social previews and the sitemap. Set `VITE_BASE_PATH` when deploying under a subdirectory. See [the environment example](.env.example).

</details>

---

<div align="center">

**Thanks for stopping by.**

[Portfolio](https://felipeve.vercel.app/) · [GitHub](https://github.com/felipinhobxd) · [Email](mailto:felipinhovecoski@gmail.com)

</div>
