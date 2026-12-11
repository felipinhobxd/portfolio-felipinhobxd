# Auditoria dos projetos públicos

Verificação manual de READMEs, dependências, estrutura pública e demonstrações em **11/12/2026**. Este documento registra evidências usadas na curadoria; não substitui os READMEs originais.

## Move by Move — FreeChessAnalysis

- README: Stockfish 19 local no navegador, análise, classificações, precisão, oportunidades, variações, puzzles, arquivos PGN/FEN e múltiplos idiomas.
- `package.json`: `stockfish@19.0.1`, `chess.js@1.4.0`, Playwright e testes Node.
- Asset real utilizado: `dist/favicon.svg`.
- Demo verificada: HTTP 200, título “Move by Move — Chess Analysis”.
- A interface evita apresentar estimativas do projeto como ratings oficiais de plataformas.

## NoMeuBairro

- README: React 19, TypeScript, Vite, Tailwind, Supabase Auth/PostgreSQL/RLS/Storage/Realtime/RPC/Edge Functions, Leaflet e PWA.
- Funcionalidades descritas incluem feed, mapa, empregos, mural, perfis, notificações, busca, administração, monitoramento e acessibilidade.
- Asset real utilizado: `public/logo.png`.
- Demo verificada: HTTP 200, título “No Meu Bairro”.
- Crédito obrigatório preservado: Felipe, Gustavo, Jonathan, Sophia e Maria. Não é apresentado como trabalho individual.

## Síndrome Chat Overlay

- README: Windows/Android, Twitch/YouTube, emotes/badges, sons, transparência, click-through, perfis por jogo, releases e checksums.
- `requirements.txt`: PySide6, requests, grpcio e protobuf. Há implementação Android em Java.
- Build: Inno Setup e GitHub Actions; APK Android documentado.
- Asset real utilizado: `assets/icon.svg`.
- Créditos preservados: experiência inspirada em `baffler/Transparent-Twitch-Chat-Overlay` e `Enubia/ghost-chat`; implementação independente em Python.

## ChatPlays

- README e estrutura: UI nativa Tkinter, parser de comandos, fila serializada/prioritária, perfis e seleção de janela.
- Entrada isolada com Windows `PostMessage`; não existe fallback global quando o alvo desaparece.
- `requirements.txt`: requests. A automação de janela está na implementação nativa.
- Créditos preservados: partes adaptadas do TwitchPlays de DougDoug e de versões anteriores do ChatPlays, sob MIT.

## Leilão Pokémon

- README: painel Next.js/Vercel, Supabase/PostgreSQL e worker Windows Node.js/Baileys.
- `package.json`: Next, React, Supabase, TypeScript e Playwright.
- `bot/package.json`: Baileys, BullMQ e Supabase.
- Documentação técnica confirma transações, idempotência, locks no arremate e estágios persistentes de entrega.
- Demo verificada: HTTP 200, título “Leilão Pokémon”.
- Observação exibida: projeto independente, sem associação oficial com The Pokémon Company ou Nintendo.

## ChatDeusApp

- README: Windows, Twitch Device Code Flow, 1–3 jogadores, personagens, OBS Browser Source e TTS.
- `requirements.txt`: Flask, edge-tts, gTTS, TwitchIO, OBS WebSocket e integrações opcionais.
- Funcionalidades opcionais são descritas como tais; não se afirma que Azure é obrigatório.
- Crédito preservado: conceito baseado em `DougDougGithub/ChatGodApp`, com MIT e avisos originais mantidos.

## Estudos e experimentos

- **SindromeSite:** página de links com HTML/CSS/JS, Canvas, PWA, Web Share API e SEO.
- **Python-course:** estrutura pública `Python-100days/day-1` até `day-5`; descrito apenas como registro de exercícios.
- **VisuALG-logic-course:** condicionais, loops, vetores e matrizes em Portugol durante curso de Nelio Alves.
- **OrganizaEstudo:** excluído da curadoria porque o README atual descreve Leilão Pokémon.
- **ascendara:** marcado como fork nos dados públicos e nunca apresentado como projeto original.

## Contato e perfil

- API pública do perfil não expõe e-mail no campo dedicado.
- O README especial público `felipinhobxd/felipinhobxd` publica explicitamente `felipinhovecoski@gmail.com`; por isso o contato foi considerado confirmado.
- Nenhuma idade, escola, empresa, cliente, prêmio ou tempo de experiência foi adicionado.
