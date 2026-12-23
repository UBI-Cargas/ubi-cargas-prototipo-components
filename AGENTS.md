# Instruções para agentes de IA

Este repositório é o padrão de interface do UBI Cargas.

- Antes de criar qualquer interface, procure o componente em `docs-site/catalog.ts`. Lá estão o resumo, quando usar e quando evitar.
- Siga [docs/PADRAO.md](docs/PADRAO.md).
- Cores, raios e sombras só por token. Os valores ficam em `tokens/tokens.json`. Não edite `src/styles/tokens.css`, `src/tokens.ts` nem `tokens/tailwind.css`: rode `npm run tokens`.
- Componente novo exige: interface `NomeProps` com um comentário `/** */` por propriedade, exemplo em `docs-site/examples/`, entrada em `docs-site/catalog.ts` e teste quando houver comportamento. Os testes cobram os três primeiros.
- Rode `npm run check` antes de concluir.
- Textos em português do Brasil, frase normal, começando pelo verbo.
- Não use logo, cores ou código de outros sistemas.
- Este repositório é público. A branch `codigo-fonte` guarda o código e a `main` é o site no ar. Nunca envie o código para a `main` nem documentos internos para nenhuma das duas.

Para os repositórios dos produtos, copie o bloco "Para colar no produto" de `docs/PADRAO.md`.
