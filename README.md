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

> **Adicione aqui seus prints** (arraste os arquivos para o README no GitHub ou use URLs do `raw.githubusercontent.com`).

| Tema Escuro | Tema Claro |
|---|---|
| ![Home Dark](docs/screenshots/home-dark.png) | ![Home Light](docs/screenshots/home-light.png) |

| Projetos | Terminal | Command Palette |
|---|---|---|
| ![Projects](docs/screenshots/projects.png) | ![Terminal](docs/screenshots/terminal.png) | ![Palette](docs/screenshots/palette.png) |

| Mobile Nav | Project Drawer |
|---|---|
| ![Mobile](docs/screenshots/mobile-nav.png) | ![Drawer](docs/screenshots/drawer.png) |

> Pasta sugerida: `docs/screenshots/` — commite os PNGs lá e os caminhos acima funcionarão.

---

## 🏗️ Stack & Arquitetura

```mermaid
graph TB
  subgraph Runtime
    Vite[Vite 8] --> React[React 19]
    React --> TS[TypeScript 6]
  end

  subgraph Styling
    CSS[CSS Moderno] --> Tokens[Design Tokens]
    Tokens --> Grid[CSS Grid 12-col]
    Tokens --> Fluid[Fluid clamp()]
  end

  subgraph Data
    GH[GitHub API] --> Cache[(localStorage 6h)]
    Cache --> Fallback[github-fallback.ts]
    Projects[projects.ts] --> Curated[6 Destaques + Estudos]
  end

  subgraph Quality
    Vitest[Vitest + RTL] --> Unit[26 Unit Tests]
    Playwright[Playwright] --> E2E[15 E2E Tests]
    Axe[axe-core] --> A11y[WCAG A/AA]
    ESLint[ESLint] --> Lint[Zero Warnings]
    TSC[tsc -b] --> Types[Strict Mode]
  end

  subgraph Deploy
    Build[Build Estático] --> Vercel[Vercel / GitHub Pages]
    Build --> SEO[generate-seo.mjs]
    Build --> OG[generate-og.mjs]
  end
```

### Dependências Principais

| Categoria | Pacotes |
|---|---|
| **Core** | `react`, `react-dom`, `lucide-react` |
| **Build** | `vite`, `@vitejs/plugin-react`, `typescript` |
| **Test** | `vitest`, `@testing-library/react`, `@playwright/test`, `@axe-core/playwright`, `jsdom` |
| **Lint/Format** | `eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| **Fonts** | WOFF2 servidos localmente (`public/fonts/`) |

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

## 📁 Estrutura do Projeto

```text
portfolio-felipinhobxd/
├── public/                 # Assets estáticos servidos como estão
│   ├── fonts/              # WOFF2 + licenças OFL
│   ├── projects/           # Logos/avatares reais dos projetos
│   ├── favicon.svg
│   ├── og-image.png        # 1200×630 para Open Graph
│   └── robots.txt
├── src/
│   ├── components/         # Seções, drawers, palette, terminal, previews
│   ├── data/               # Curadoria (projects.ts), tecnologias, fallback GitHub
│   ├── hooks/              # useGithub, useTheme
│   ├── lib/                # Terminal logic, contato, GitHub helpers
│   ├── styles/             # Tokens, base, sections, projects, interactive, responsive
│   ├── App.tsx
│   ├── i18n.tsx            # PT/EN + LocaleContext
│   ├── main.tsx
│   └── types.ts
├── scripts/
│   ├── generate-seo.mjs    # sitemap.xml, robots.txt, canonical, meta OG
│   └── generate-og.mjs     # Gera og-image.png via HTML/CSS (Node + Puppeteer opcional)
├── tests/
│   ├── unit/               # Vitest + Testing Library
│   ├── *.spec.ts           # Playwright + axe-core
│   └── helpers.ts          # Mocks GitHub, navegação
├── docs/
│   ├── DESIGN_SYSTEM.md    # Tokens, tipografia, espaço, movimento, a11y
│   ├── PROJECT_AUDIT.md    # Evidências dos 6 projetos + estudos
│   ├── TESTING.md          # Estratégia, comandos, CI
│   ├── GITHUB_PROFILE_README.md
│   └── GITHUB_BIO_SUGGESTION.md
├── .github/workflows/      # CI (adicione ci.yml se quiser)
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
├── playwright.config.ts
└── README.md
```

---

## 🔗 Integração GitHub — Detalhes Técnicos

- **Endpoint:** `https://api.github.com/users/felipinhobxd/repos?per_page=100&sort=updated`
- **Linguagens:** Requisitadas apenas dos 6 projetos em destaque, agregadas por bytes
- **Cache:** `localStorage` por 6 horas (`github-cache-{repos,langs}`)
- **Timeout:** 10 s, tratamento de HTTP error / JSON inválido / rede
- **Fallback:** `src/data/github-fallback.ts` — snapshot verificado em 11/12/2026
- **Curadoria fixa:** A ordem da API **não** altera os 6 destaques; forks não viram projetos autorais
- **OrganizaEstudo** excluído (README descreve Leilão Pokémon)
- **ascendara** marcado como fork, nunca apresentado como original

---

## ♿ Acessibilidade — Checklist Validado

- [x] HTML semântico, **um `h1` por página**
- [x] Skip link funcional
- [x] Foco visível (`:focus-visible` com `--cyan`)
- [x] Labels e regiões nomeadas (`aria-label`, `aria-labelledby`)
- [x] `<dialog>` nativo → inert background, Escape, foco travado
- [x] Command Palette: `role="combobox"` + `aria-activedescendant` + setas
- [x] Terminal: `role="log"` + `aria-live="polite"`
- [x] Contraste WCAG AA **nos dois temas** (axe-core)
- [x] Alvos de toque ≥ 48×48 px no mobile
- [x] `prefers-reduced-motion` remove animações/transições/smooth-scroll
- [x] Sem overflow horizontal em 360, 390, 768, 1024, 1440, 1920 px

---

## 📄 Licença

MIT — veja [LICENSE](LICENSE) (adicione se quiser).  
**Fonts:** Space Grotesk, Inter, JetBrains Mono — licenças OFL em `public/fonts/*.txt`.  
**Assets de projetos:** Logos/avatares são propriedade dos respectivos autores/repositórios; usados apenas para identificação visual no portfólio.

---

## 🤝 Contato Público Confirmado

| Canal | Link |
|---|---|
| GitHub | [@felipinhobxd](https://github.com/felipinhobxd) |
| E-mail | [felipinhovecoski@gmail.com](mailto:felipinhovecoski@gmail.com) |

> O e-mail vem do README especial do perfil (`felipinhobxd/felipinhobxd`), portanto é público e confirmado.

---

## 📚 Documentação Complementar

| Documento | Descrição |
|---|---|
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Tokens, tipografia, grid, movimento, a11y |
| [`docs/PROJECT_AUDIT.md`](docs/PROJECT_AUDIT.md) | Evidências técnicas de cada projeto curado |
| [`docs/TESTING.md`](docs/TESTING.md) | Estratégia, comandos, CI, mocks, coverage |
| [`docs/GITHUB_PROFILE_README.md`](docs/GITHUB_PROFILE_README.md) | Sugestão de README de perfil do GitHub |
| [`docs/GITHUB_BIO_SUGGESTION.md`](docs/GITHUB_BIO_SUGGESTION.md) | Bio curta para o perfil |

---

<p align="center">
  <sub>Feito com curiosidade, método e código — por <a href="https://github.com/felipinhobxd">Felipe Veçoski</a>.</sub>
</p>