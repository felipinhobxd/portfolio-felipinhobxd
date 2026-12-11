# Felipe Veçoski — Portfólio

Portfólio pessoal bilíngue de **Felipe Veçoski**, estudante de Desenvolvimento de Sistemas. Uma experiência editorial em Midnight Blue com projetos reais, integração pública com GitHub, terminal funcional e Command Palette.

## Destaques

- Bento Grid com seis projetos selecionados e área separada de estudos.
- Detalhes em drawer acessível com visão geral, problema, funcionalidades, tecnologia e créditos.
- Dados reais da API pública do GitHub, cache local de 6 horas e snapshot estático de fallback.
- Terminal com `help`, `about`, `projects`, `skills`, `github`, `contact` e `clear`.
- Command Palette com `Ctrl + K` / `Cmd + K`, pesquisa e navegação por teclado.
- Busca instantânea e filtros Web, Desktop, Android, Automação e Estudos.
- Português e inglês, tema escuro/claro e preferências persistentes.
- Contato público confirmado, com `mailto` e cópia para a área de transferência.
- Layout responsivo, foco visível, `prefers-reduced-motion` e dialogs nativos.
- Metadados PT/EN, Open Graph, Twitter Cards, favicon, robots e geração de sitemap.

## Stack

**Vite 8 · React 19 · TypeScript 6 · CSS moderno · Lucide · Vitest · Playwright · axe-core**

As três famílias tipográficas são servidas localmente em WOFF2, com licenças OFL incluídas em `public/fonts/`; não há chamadas ao Google Fonts em produção.

Não há backend, tokens secretos, serviços pagos ou dependências de animação. O build é estático e funciona na camada gratuita da Vercel e no GitHub Pages.

## Executar localmente

Requisito: **Node.js 20.19+** (Node.js 24 recomendado) e npm.

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

### Build e preview

```bash
npm run build
npm run preview
```

O resultado fica em `dist/`. O script `postbuild` gera sitemap e a linha `Sitemap:` no robots quando a URL pública estiver configurada.

## Verificações

```bash
npm run typecheck     # TypeScript sem emissão
npm run lint          # ESLint
npm run test          # testes unitários e de componentes
npm run build         # build de produção + SEO condicional
npx playwright install chromium
npm run test:e2e      # fluxos reais no Chromium
npm run test:a11y     # axe-core em temas, drawers e menus
npm run check         # typecheck + lint + unitários + build
```

Os testes de navegador iniciam automaticamente o build e o preview em `127.0.0.1:4173`. A API do GitHub é mockada nos testes para resultados determinísticos; há um teste específico de falha e fallback. Capturas e relatórios ficam em `test-results/`.

## Configuração de publicação

Copie `.env.example` para `.env.local` somente se precisar testar outra configuração. Nenhuma variável contém segredo.

| Variável | Obrigatória | Uso |
| --- | --- | --- |
| `VITE_SITE_URL` | Somente após o domínio existir | Canonical, URLs absolutas de Open Graph e sitemap |
| `VITE_BASE_PATH` | Não | `/` na Vercel; `/NOME-DO-REPOSITORIO/` no GitHub Pages de projeto |

Exemplo de formato, **não** uma URL publicada por este projeto:

```env
VITE_SITE_URL=https://seu-dominio.dev
VITE_BASE_PATH=/
```

Sem `VITE_SITE_URL`, canonical e sitemap não recebem um domínio fictício. Os links `hreflang` usam a origem real da página em execução.

### Vercel

1. Importe o repositório manualmente no painel da Vercel.
2. Use `npm run build` como Build Command e `dist` como Output Directory.
3. Após confirmar o domínio, configure `VITE_SITE_URL=https://dominio-real` sem barra final.
4. Faça um novo deploy somente quando autorizado.

Nenhum deploy foi executado junto com este código.

### GitHub Pages

Defina `VITE_BASE_PATH=/NOME-DO-REPOSITORIO/` no build e publique o conteúdo de `dist/` usando o fluxo escolhido pelo proprietário. Para o domínio definitivo, configure também `VITE_SITE_URL`. O projeto usa apenas navegação por âncoras, sem rotas SPA adicionais.

## Integração GitHub

Endpoint principal:

```text
https://api.github.com/users/felipinhobxd/repos?per_page=100&sort=updated
```

Em uma consulta sem cache válido, o site também solicita linguagens dos seis projetos em destaque. As respostas são agregadas por bytes e apresentadas como composição de código — nunca como nível de habilidade.

- Nenhum token é enviado pelo navegador.
- Cache em `localStorage` por 6 horas.
- Timeout de 10 segundos e tratamento de respostas inválidas/HTTP erro.
- Snapshot verificado em `src/data/github-fallback.ts` quando API e cache falham.
- A curadoria visual não muda com a ordem da API; forks não viram projetos autorais.
- `OrganizaEstudo` não é destacado porque seu README descreve outro projeto.

## Estrutura

```text
src/
├── components/       # seções, drawers, palette, terminal e previews
├── data/             # curadoria, tecnologias e fallback verificado
├── hooks/            # tema e integração GitHub resiliente
├── lib/              # cálculos, terminal e contato
├── styles/           # tokens, seções, projetos, interações e responsivo
├── App.tsx
├── i18n.tsx
└── main.tsx
public/               # favicon, avatar, logos reais, OG e robots
scripts/              # geração de OG e SEO
 tests/
├── unit/             # Vitest + Testing Library
└── *.spec.ts         # Playwright + axe-core
docs/                 # design system, auditoria e rascunhos GitHub
```

## Recursos visuais

Os previews em HTML/CSS são identificados como **conceituais** e não fingem ser capturas dos aplicativos. Avatar e logotipos usados vêm dos assets públicos reais dos projetos. Créditos de equipe, inspiração e licenças permanecem nos detalhes dos projetos.

## Contato público

- GitHub: [@felipinhobxd](https://github.com/felipinhobxd)
- E-mail publicado no README especial do perfil: [felipinhovecoski@gmail.com](mailto:felipinhovecoski@gmail.com)

## Documentação complementar

- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)
- [`docs/PROJECT_AUDIT.md`](docs/PROJECT_AUDIT.md)
- [`docs/TESTING.md`](docs/TESTING.md)
- [`docs/GITHUB_PROFILE_README.md`](docs/GITHUB_PROFILE_README.md)
- [`docs/GITHUB_BIO_SUGGESTION.md`](docs/GITHUB_BIO_SUGGESTION.md)
