# Design do portfólio

O site é uma página única com uma abertura de impacto e seções que alternam ritmo visual: hero com rede de partículas, marquee de tecnologias, projetos, sobre, processo, stack, dados do GitHub, atividade, terminal e um fechamento com chamada para contato. A navegação é fixa, encolhe ao rolar e ganha um indicador que acompanha a seção ativa.

## Cores e tipografia

| Elemento | Tema escuro | Tema claro |
| --- | --- | --- |
| Fundo | `#05070e` | `#f4f7fc` |
| Fundo suave | `#080d18` | `#e9eff9` |
| Superfície sólida | `#0a1220` | `#ffffff` |
| Texto | `#eef4ff` | `#0a1526` |
| Texto secundário | `#b6c5dd` | `#3b4d69` |
| Ação e destaque | `#7fb2ff` | `#1d5cc8` |
| Apoio | `#7de2d1` (verde-água) e `#b9a7ff` (violeta) | `#0a8478` e `#6847d6` |

Space Grotesk nos títulos, Inter no texto corrido e JetBrains Mono em metadados, atalhos e terminal. As fontes são servidas localmente em `public/fonts`. O fundo tem ruído sutil, halos radiais e uma grade que aparece com máscara, sem atrapalhar a leitura.

## Layout e componentes

- O hero usa duas colunas (texto e composição visual) e passa para uma coluna abaixo de 900px. A composição tem retrato em cartão, cartão de código, chips flutuantes e órbita tracejada.
- As seções usam `SectionHeading` com sobrancelha, índice, título, introdução e um slot de ação (contador de projetos ou fonte dos dados).
- Os cards de projeto têm imagem ou visual abstrato com a cor da categoria, inclinação e holofote que seguem o ponteiro. O primeiro projeto ocupa a largura toda, com funcionalidades em destaque.
- A gaveta de detalhes é um `<dialog>` com navegação anterior/próximo, links reais e fechamento por Esc.
- O processo é um stepper vertical com abas, painel de detalhes e navegação por setas do teclado.
- A stack é um explorador com abas por área e uma lista completa de ferramentas.
- O painel do GitHub combina contadores animados, barra de linguagens com destaque no hover e o repositório atualizado mais recentemente.
- O terminal tem comandos reais, histórico com setas, projetos clicáveis e atalhos rápidos.
- A central de comandos (Ctrl+K) agrupa navegação, ações e projetos, com busca tolerante a acentos.
- O rodapé tem uma chamada grande em gradiente, e-mail copiável e links de navegação.

## Movimento

As entradas usam `IntersectionObserver` (`useReveal`) e a propriedade `translate`, para não competir com `transform` dos cards. Os contadores usam `useCountUp`. A rede de partículas pausa quando sai da tela e desenha menos nós em telas pequenas. Todas as animações são desligadas ou reduzidas em `prefers-reduced-motion: reduce`.

## Acessibilidade

- Contraste verificado com axe nos temas claro e escuro.
- Foco visível, atalho para o conteúdo, rótulos ARIA em botões icônicos e navegação por teclado em diálogos, paleta, abas e terminal.
- Diálogos com `aria-labelledby`, foco preso e retorno ao elemento que os abriu.
- Testes de layout garantem ausência de rolagem horizontal em 360, 390, 768, 1024, 1440 e 1920px.
