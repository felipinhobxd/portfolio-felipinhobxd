<p align="center">
  <img src="public/favicon.svg" alt="Felipe Veçoski Logo" width="96" height="96" />
</p>

<h1 align="center">Felipe Veçoski — Portfólio</h1>

<p align="center">
  <strong>Portfólio pessoal bilíngue</strong> de <strong>Felipe Veçoski</strong>, estudante de Desenvolvimento de Sistemas.<br>
  Uma experiência editorial em <em>Midnight Blue</em> com projetos reais, integração pública com GitHub, terminal funcional e Command Palette.
</p>

<p align="center">
  <!-- Badges -->
  <a href="https://github.com/felipinhobxd/portfolio-felipinhobxd/actions"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/felipinhobxd/portfolio-felipinhobxd/ci.yml?label=CI&logo=githubactions&style=flat-square" /></a>
  <a href="https://github.com/felipinhobxd/portfolio-felipinhobxd/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/github/license/felipinhobxd/portfolio-felipinhobxd?style=flat-square" /></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript&logoColor=white&style=flat-square" /></a>
  <a href="https://react.dev/"><img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square" /></a>
  <a href="https://vitejs.dev/"><img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=flat-square" /></a>
  <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-1.66-2EAD33?logo=playwright&logoColor=white&style=flat-square" /></a>
  <a href="https://vitest.dev/"><img alt="Vitest" src="https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white&style=flat-square" /></a>
  <a href="https://axe-core.org/"><img alt="axe-core" src="https://img.shields.io/badge/axe--core-4.14-8A2BE2?logo=axe&logoColor=white&style=flat-square" /></a>
  <a href="https://vercel.com/"><img alt="Deploy Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel&logoColor=white&style=flat-square" /></a>
  <a href="https://pages.github.com/"><img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-ready-222?logo=github&logoColor=white&style=flat-square" /></a>
</p>

---

## ✨ Destaques

| Funcionalidade | Descrição |
|---|---|
| **Bento Grid** | 6 projetos em destaque + área separada de Estudos, spans 4–8 colunas |
| **Project Drawer** | `<dialog>` nativo com visão geral, problema, features, stack, créditos |
| **GitHub Live** | API pública, cache 6h no `localStorage`, fallback estático verificado |
| **Terminal** | `help`, `about`, `projects`, `skills`, `github`, `contact`, `clear`, histórico |
| **Command Palette** | <kbd>Ctrl</kbd>+<kbd>K</kbd> / <kbd>⌘</kbd>+<kbd>K</kbd>, busca, setas, ações |
| **Busca & Filtros** | Instantânea + categorias Web, Desktop, Android, Automação, Estudos |
| **i18n** | Português 🇧🇷 / English 🇺🇸 persistente |
| **Tema** | Dark 🌙 / Light ☀️ persistente, `prefers-color-scheme` |
| **Acessibilidade** | Skip link, foco visível, `aria-*`, `<dialog>`, `prefers-reduced-motion` |
| **SEO** | Meta PT/EN, Open Graph, Twitter Cards, sitemap, robots, canonical |
| **Fonts** | Space Grotesk, Inter, JetBrains Mono — WOFF2 local, licenças OFL |

---

## 🖼️ Capturas de Tela

| Tema Escuro | Tema Claro |
|---|---|
| ![Home Dark](docs/screenshots/home-dark.png) | ![Home Light](docs/screenshots/home-light.png) |

| Projetos | Terminal | Command Palette |
|---|---|---|
| ![Projects](docs/screenshots/projects.png) | ![Terminal](docs/screenshots/terminal.png) | ![Palette](docs/screenshots/palette.png) |

| Mobile Nav | Project Drawer |
|---|---|
| ![Mobile](docs/screenshots/mobile-nav.png) | ![Drawer](docs/screenshots/drawer.png) |

---

## 🏗️ Stack

| Camada | Tecnologias |
|---|---|
| **Runtime** | Vite 8, React 19, TypeScript 6 |
| **Estilo** | CSS moderno, Grid 12-col, tokens, `clamp()` |
| **Dados** | GitHub API pública, cache `localStorage` 6h, fallback estático |
| **Qualidade** | Vitest + RTL (26), Playwright (15), axe-core (WCAG A/AA), ESLint, tsc strict |
| **Deploy** | Build estático → Vercel ou GitHub Pages |
| **Fonts** | Space Grotesk, Inter, JetBrains Mono — WOFF2 local (OFL) |

---

## 🚀 Executar Localmente

**Requisitos:** Node.js ≥ 20.19 (recomendado 24+), npm.

```bash
# Instala dependências exatas do lockfile
npm ci

# Dev server com HMR
npm run dev
# → http://localhost:5173
```

### Build & Preview de Produção

```bash
# Build otimizado + geração de SEO (sitemap, robots, canonical, OG)
npm run build

# Preview do build final
npm run preview
# → http://127.0.0.1:4173
```

> O script `postbuild` roda `scripts/generate-seo.mjs` automaticamente.  
> `VITE_SITE_URL` define URLs absolutas no sitemap/canonical/OG.  
> `VITE_BASE_PATH` ajusta o base path (ex.: `/portfolio-felipinhobxd/` no GitHub Pages).

---

## ✅ Verificações (Quality Gate)

```bash
# Tipo + Lint + Unit + Build (usado no CI)
npm run check

# Individualmente
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint
npm run test        # Vitest (26 testes)
npm run test:watch  # Vitest watch mode

# E2E + Acessibilidade
npx playwright install chromium   # primeira vez
npm run test:e2e                  # 15 fluxos reais no Chromium
npm run test:a11y                 # axe-core nos estados principais
```

### Cobertura Atual

| Suite | Testes | Status |
|---|---|---|
| Unit (Vitest + RTL) | 26 | ✅ |
| E2E (Playwright) | 15 | ✅ |
| Acessibilidade (axe-core) | 3 cenários × 2 temas | ✅ WCAG A/AA |
| Lint | 0 warnings | ✅ |
| TypeScript | Strict, noEmit | ✅ |

---

## 🌐 Publicação

### Vercel (Recomendado)

1. Importe o repositório no painel da Vercel
2. **Build Command:** `npm run build`  
   **Output Directory:** `dist`
3. Configure `VITE_SITE_URL=https://seu-dominio.dev` (sem barra final)
4. Deploy — pronto.

### GitHub Pages

```bash
# Build com base path do repositório
VITE_BASE_PATH=/portfolio-felipinhobxd/ npm run build

# Publique a pasta dist/ via Settings → Pages → GitHub Actions
# Ou use um workflow (ex.: peaceiris/actions-gh-pages)
```

> O projeto usa **navegação por âncoras** (`#about`, `#projects`…), sem rotas SPA adicionais.

---

## 🔧 Configuração (`.env.local`)

Copie `.env.example` → `.env.local` **apenas se precisar sobrescrever**.

| Variável | Obrigatória? | Uso |
|---|---|---|
| `VITE_SITE_URL` | Só após ter domínio | Canonical, OG absolute URLs, sitemap |
| `VITE_BASE_PATH` | Não | `/` (Vercel) ou `/repo-name/` (GH Pages) |

```env
# Exemplo — NÃO use esta URL, coloque a sua
VITE_SITE_URL=https://felipevecoski.dev
VITE_BASE_PATH=/
```

**Nenhuma variável contém segredo.** A integração GitHub usa API pública sem token.

---

## 📁 Estrutura

```
├── public/           # fonts (WOFF2/OFL), projects/, favicon, og-image, robots
├── src/
│   ├── components/   # sections, drawers, palette, terminal, previews
│   ├── data/         # projects.ts, technologies, github-fallback
│   ├── hooks/        # useGithub, useTheme
│   ├── lib/          # terminal, contact, github helpers
│   ├── styles/       # tokens, base, sections, projects, interactive, responsive
│   ├── App.tsx, i18n.tsx, main.tsx, types.ts
├── scripts/          # generate-seo.mjs, generate-og.mjs
├── tests/            # unit/, *.spec.ts (playwright+axe), helpers.ts
├── docs/             # DESIGN_SYSTEM, PROJECT_AUDIT, TESTING, GITHUB_*
├── .github/workflows/ci.yml
└── config files
```

---

## 🔗 GitHub Integration

- **Endpoint:** `api.github.com/users/felipinhobxd/repos` (público, sem token)
- **Cache:** `localStorage` 6h · **Fallback:** `github-fallback.ts` (verificado 11/12/2026)
- **Curadoria fixa:** 6 projetos + Estudos; forks não viram destaques; ascendara = fork

---

## ♿ Acessibilidade (validado axe-core)

- HTML semântico, 1 `h1`, skip link, foco visível, `aria-*`
- `<dialog>` nativo (inert, Escape, focus trap)
- Palette: `combobox` + `activedescendant` · Terminal: `role=log` + `live=polite`
- Contraste WCAG AA **em ambos os temas**
- Touch targets ≥ 48px · `prefers-reduced-motion` respeitado
- Zero overflow horizontal (360–1920 px)

---

## 📄 Licença

MIT · Fonts OFL (`public/fonts/*.txt`) · Assets dos projetos pertencem aos autores.

## 🤝 Contato

| GitHub | E-mail |
|---|---|
| [@felipinhobxd](https://github.com/felipinhobxd) | [felipinhovecoski@gmail.com](mailto:felipinhovecoski@gmail.com) |

> E-mail confirmado no README do perfil `felipinhobxd/felipinhobxd`.

## 📚 Docs

- [`DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) · [`PROJECT_AUDIT.md`](docs/PROJECT_AUDIT.md) · [`TESTING.md`](docs/TESTING.md)
- [`GITHUB_PROFILE_README.md`](docs/GITHUB_PROFILE_README.md) · [`GITHUB_BIO_SUGGESTION.md`](docs/GITHUB_BIO_SUGGESTION.md)

---

<p align="center"><sub>Feito com curiosidade, método e código — por <a href="https://github.com/felipinhobxd">Felipe Veçoski</a>.</sub></p>