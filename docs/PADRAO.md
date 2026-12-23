# Padrão de desenvolvimento do UBI Cargas

Vale para painel, admin, site e app, feitos por pessoa ou por IA.

## Regras

1. **Procure antes de criar.** Se o componente existe, use. Se falta algo, amplie a biblioteca em vez de criar uma versão no produto.
2. **Só tokens.** Nenhuma cor, raio ou sombra fixa no produto.
3. **Uma ação principal.** Um `Button` primary por área da tela.
4. **Cada cor tem um papel.** Verde é ação. Amarelo é item ativo, destino, reputação e salvos. Roxo é conteúdo de IA. Vermelho é erro ou exclusão. O verde do WhatsApp só abre conversa.
5. **Cor nunca fala sozinha.** Toda situação tem texto. Todo botão só com ícone tem `aria-label`.
6. **Símbolos fixos.** Quadrado é coleta, círculo dourado é entrega. Marcador é salvo. Estrela é reputação.
7. **Todos os estados.** Toda tela com dados prevê carregando (`Skeleton`), vazio e erro (`StateBox`) e sem internet (`OfflineBar`).
8. **Teclado e toque.** Tudo funciona por teclado, com foco visível. No app, use botões `lg` (48 px).
9. **Texto direto.** Fale com "você", comece pelo verbo e evite caixa alta. No erro, diga como resolver.
10. **Formato brasileiro.** Valor, peso, data e documento passam pelos formatadores. Sem valor é "A combinar", nunca R$ 0.

## Qual componente usar

| Preciso de | Use |
| --- | --- |
| Listar fretes | `FreightCard` (`driver` ou `company`) |
| Mostrar a situação do frete | `FreightStatusBadge` |
| Escolher entre 2 e 5 opções | `RadioGroup` |
| Escolher em lista curta | `Select` |
| Escolher cidade, cliente ou lista longa | `Combobox` |
| Ligar algo na hora | `Toggle` |
| Filtrar rápido | `ChipGroup` |
| Avisar que deu certo | `Toast` |
| Avisar algo que precisa ficar na tela | `Alert` |
| Confirmar algo irreversível | `ConfirmDialog` |
| Tarefa curta sem sair da tela | `Modal` (`drawer` no painel, `sheet` no app) |
| Comparar meses | `ColumnChart` |
| Comparar rotas ou clientes | `RankingChart` |
| Comparar dois períodos | `VariationChart` |
| Pedir uma data ou um período | `DatePicker`, `DateRangePicker` |
| Agenda de coletas | `EventCalendar` |
| Listagem com filtros | `SearchPage` |
| Abertura do sistema | `Splash` |
| Espera com a marca | `AnimatedLogo` com `carregando` |
| Perguntar antes de agir, por código | `useConfirm` |
| Chamar o servidor | `createApi` |

## Componente novo

1. Confirme que nenhum existente resolve, nem com uma propriedade a mais.
2. Crie em `src/components/` (geral) ou `src/freight/` (próprio do negócio), com `NomeProps` comentada.
3. Estilize em `src/styles/components.css`, classe `uc-nome`, só com tokens.
4. Adicione exemplo e entrada no catálogo.
5. Teste o comportamento e rode `npm run check`.
6. Confira no navegador: claro, escuro, celular e teclado.

Mudou o nome ou o sentido de uma propriedade? Isso quebra os produtos: suba a versão e avise.

## Para colar no produto

Copie para o `AGENTS.md` ou `CLAUDE.md` de cada repositório do UBI:

```md
## Interface
- Use `@ubi-cargas/components`. Não crie botão, campo, cartão, tabela ou modal próprios.
- Cores, raios e sombras só por token (`var(--brand-primary)` ou `bg-brand-primary`).
- Valor, peso, data e documento passam por `@ubi-cargas/components/format`.
- Toda tela com dados prevê carregando, vazio, erro e sem internet.
- Falta um componente? Proponha na biblioteca, não no produto.
```

## Divergências na origem

O design system do UBI declara valores diferentes conforme o arquivo. A biblioteca segue `tokens.css`, salvo nas notas.

| Item | Valores encontrados | Adotado |
| --- | --- | --- |
| Texto secundário | `#46534c` (web), `#4E5C54` (app) | `#46534c` |
| Texto apagado | `#596760` (web), `#6B7870` (app) | `#596760`; o outro não atinge 4,5:1 sobre o fundo |
| Erro | `#b91c1c` (web), `#B42323` (app) | `#b91c1c` |
| WhatsApp | `#197a42` (web), `#1E7D4A` (app), `#287d50` (protótipo) | `#197a42` |
| Borda | `#d7dfd6` (web), `#DBE2D9` (app) | `#d7dfd6` |
| Fundo geral | `#EDF0EB` (em uso), `#F5F6F2` (citado) | `#edf0eb` |
| Hover do verde | `#103928` (web), `#103A29` (app) | `#103928` |
| Raio do cartão | 8 e 12 (tokens), 10 (protótipo) | 10 |

Acréscimos desta biblioteca, para aprovação:

- **Tema escuro.** O UBI só define o claro.
- **`border-control`.** Borda de campos com contraste 3:1. A original (`#b4bfb8`) é clara demais para identificar o campo.
- **`text-brand`.** Verde para texto e links, que clareia no tema escuro.

## Marca

A marca oficial é a "Serra adiante", versão 1.0. Os arquivos estão em `docs-site/public/marca`, com o manual, e saem no pacote em `dist/marca`. Copie a pasta para `public/marca` do produto.

| Fundo | Arquivo |
| --- | --- |
| Branco ou claro | `SVG/principal.svg` |
| Verde institucional #164B35 | `SVG/negativa.svg` |
| Outros fundos escuros e tema escuro | `SVG/branca.svg` |
| Impressão em uma tinta | `SVG/mono.svg` |
| App e avatar | `SVG/simbolo.svg` |
| Aba do navegador | `Icones/ubi-16.png` e `ubi-32.png` |

## Publicação em /design-system

`npm run build:prototipo -- ../ubi-cargas-prototipo` gera a página e copia para o repositório do protótipo (`design-system.html`, `design-system-assets/`, `exemplos/` e `marca/`). Depois, siga o `AGENTS.md` de lá: validar, enviar para `dev` e integrar em `main`.

O repositório `ubi-cargas-prototipo-components` tem duas branches: `codigo-fonte`, com este projeto, e `main`, que é o site no GitHub Pages. A `main` recebe só o conteúdo de `dist/` do protótipo (sem `_headers`, com um arquivo vazio `.nojekyll`). Ele é público: nunca envie para lá documentos internos, scripts ou credenciais.

Endereço: https://ubi-cargas.github.io/ubi-cargas-prototipo-components/design-system
