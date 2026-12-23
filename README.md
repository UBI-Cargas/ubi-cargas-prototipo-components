# UBI Cargas Components

O padrão de interface do UBI Cargas: componentes React, tokens e regras. Tudo que for desenvolvido para o UBI parte daqui.

## Ver a documentação

No ar: https://ubi-cargas.github.io/ubi-cargas-prototipo-components/design-system

No computador:

```powershell
npm install
npm run dev
```

Abre em http://localhost:5190. Cada componente tem exemplos, código, API e quando usar.

## Usar em um produto

O pacote ainda não foi publicado. Aqui, gere o arquivo do pacote:

```powershell
npm run package
```

No projeto do produto:

```powershell
npm install ../ubi-cargas-components/ubi-cargas-components-0.2.0.tgz
```

Instale o `.tgz`, não a pasta: pela pasta, o projeto carrega dois Reacts e quebra.

No `globals.css` do Next.js:

```css
@import 'tailwindcss';
@import '@ubi-cargas/components/styles.css';
@import '@ubi-cargas/components/tailwind.css';
```

A configuração completa (fonte, links do Next.js, avisos) está em Fundamentos > Começar.

| Entrada | Conteúdo | Onde funciona |
| --- | --- | --- |
| `@ubi-cargas/components` | Componentes React | Web e admin |
| `@ubi-cargas/components/format` | Formatadores e validações | Web, servidor e React Native |
| `@ubi-cargas/components/tokens` | Cores, espaços, raios e textos em JS | React Native e web |

Os componentes são para web. O app em Expo usa os tokens e os formatadores.

## Desenvolver

| Comando | O que faz |
| --- | --- |
| `npm run tokens` | Gera CSS, Tailwind e JS a partir de `tokens/tokens.json` |
| `npm run check` | Tokens, tipos e testes |
| `npm run build` | Gera a biblioteca em `dist/` |
| `npm run package` | Gera a biblioteca e o `.tgz` para instalar |
| `npm run build:docs` | Gera o site em `dist-docs/` |

As regras estão em [docs/PADRAO.md](docs/PADRAO.md).
