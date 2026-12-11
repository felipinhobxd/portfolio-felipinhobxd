# MIDNIGHT BLUE / DEVELOPER COMMAND CENTER

## Princípios

1. **Software em primeiro plano.** Projetos e evidências têm mais peso que adjetivos.
2. **Editorial, não administrativo.** Composição assimétrica, tipografia ampla e blocos de diferentes proporções.
3. **Luz controlada.** Azul luminoso marca ação e estado; não contorna cada superfície.
4. **Movimento com função.** Reveals discretos, feedback de execução e transições curtas. Nada essencial depende de animação.
5. **Honestidade visual.** Preview autoral é identificado; logos reais são distinguíveis de ilustrações.

## Tokens cromáticos

| Token | Hex | Uso |
| --- | --- | --- |
| Background principal | `#050914` | Base do tema escuro |
| Background secundário | `#081426` | Seções alternadas e terminal |
| Superfícies | `#0B1730` | Cards e drawers |
| Azul profundo | `#12366A` | Estruturas, grids e estados |
| Azul principal | `#2563EB` | Ação primária |
| Azul luminoso | `#3B82F6` | Hover e ênfase |
| Azul claro | `#60A5FA` | Links e detalhes |
| Ciano discreto | `#7DD3FC` | Sucesso e foco |
| Branco azulado | `#EAF2FF` | Texto principal |
| Texto secundário | `#9AABC4` | Conteúdo de apoio |

O tema claro deriva os mesmos papéis semânticos para `#F3F7FD`, `#E9F0F9`, branco e texto `#10203A`. Verde e roxo não são usados como destaque.

## Tipografia

- **Space Grotesk:** display, nomes, headings e números.
- **Inter:** texto, controles e descrição.
- **JetBrains Mono:** código, índices, metadados e terminal.

Escala fluida com `clamp()`, `text-wrap: balance` em headings e medida limitada para leitura. Não se usam pesos de habilidade ou métricas arbitrárias.

## Espaço e forma

- Container máximo: 1320 px; 1420 px em telas muito largas.
- Seções: 140 px desktop, 110 px notebook, 88/76 px mobile.
- Grid editorial: 12 colunas; bento com spans 4, 5, 6, 7 e 8.
- Raios: 8 px controles, 14 px cards, 22 px destaques.
- Bordas: `rgba(96,165,250,.14)` e variação forte apenas em foco/hover.

## Movimento

- Reveal: 700 ms, deslocamento de 24 px, executado uma vez por `IntersectionObserver`.
- Hover: 180–300 ms e no máximo 5 px de deslocamento.
- Drawer: 350 ms; palette: 220 ms.
- `prefers-reduced-motion`: remove animações, transições e smooth scroll.

## Acessibilidade

- HTML semântico e um `h1` por página.
- Skip link, foco visível, labels e regiões nomeadas.
- `<dialog>` nativo para inert background, Escape e contenção de foco.
- Command Palette com combobox/listbox, `aria-activedescendant` e setas.
- Terminal usa `role=log`; projetos e contatos são botões/links reais.
- Contraste validado automaticamente com axe-core nos principais estados.
- Alvos de toque ampliados em mobile e ausência de overflow nos seis viewports testados.
