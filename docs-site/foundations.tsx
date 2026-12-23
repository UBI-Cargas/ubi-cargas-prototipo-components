import { Bookmark, FileText, MapPin, MessageCircle, Search, Sparkles, Star, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Alert, Breadcrumb, Card, DataTable, DownloadList, PageHeader, formatCEP, formatCNPJ, formatCPF, formatDate, formatDistance, formatMoney, formatPhone, formatPlate, formatWeight, maskCPF, plural } from '@ubi-cargas/components';
import tokens from '../tokens/tokens.json';
import { ENTRIES, TEMPLATES } from './catalog';
import { CHANGELOG } from './changelog';
import { Code } from './code';

const GROUPS: [string, RegExp][] = [
  ['Marca', /brand|logo/], ['Superfícies', /^surface/], ['Texto', /^text/], ['Bordas', /^border/], ['Significado', /^(success|warning|danger|info|wpp|ai)-/], ['Gráficos', /^chart/], ['Silhuetas', /^vehicle/],
];
const RULES: [string, string][] = [
  ['Procure antes de criar', 'Se o componente existe aqui, use. Se falta algo, amplie a biblioteca em vez de criar uma versão no produto.'],
  ['Só tokens', 'Nenhuma cor, raio ou sombra fixa no código do produto. Use var(--token) ou a classe do Tailwind.'],
  ['Uma ação principal', 'Um botão primary por área. As demais são outline ou ghost.'],
  ['Cada cor tem um papel', 'Verde é ação. Amarelo é item ativo, destino, reputação e salvos. Roxo é conteúdo de IA. Vermelho é erro ou exclusão.'],
  ['Cor nunca fala sozinha', 'Toda situação tem texto. Todo botão só com ícone tem aria-label.'],
  ['Símbolos fixos', 'Quadrado é coleta, círculo dourado é entrega. Marcador é salvo. Estrela é reputação.'],
  ['Todos os estados', 'Toda tela com dados prevê carregando, vazio, erro e sem internet.'],
  ['Teclado e toque', 'Tudo funciona por teclado, com foco visível. No app, alvos de 48 px.'],
  ['Texto direto', 'Fale com “você”, comece pelo verbo e use frase normal, sem caixa alta. No erro, diga como resolver.'],
  ['Formato brasileiro', 'Valor, peso, data e documento passam pelos formatadores. Sem valor é “A combinar”, nunca R$ 0.'],
];

function Cores() {
  return <><p>Verde institucional para agir, amarelo para destacar. Cada token muda sozinho entre claro e escuro.</p>
    <Alert tone="info" title="O tema escuro é uma proposta">O design system do UBI define só o tema claro. Aprove os tons escuros antes de usar em produção.</Alert>
    {GROUPS.map(([g, re]) => <section key={g}><h2>{g}</h2><ul className="swatches">{Object.entries(tokens.color).filter(([k]) => re.test(k)).map(([k, v]) => <li key={k}><i style={{ background: `var(--${k})` }} /><div><code>--{k}</code><small>{v.use}</small><small>{v.light} / {v.dark}</small></div></li>)}</ul></section>)}</>;
}

function Tipografia() {
  return <><p>Inter em quatro pesos: 400 para texto, 500 para apoio, 600 para títulos de bloco e 700 para títulos e valores. Números usam largura fixa.</p>
    <Card flush>{Object.entries(tokens.text).reverse().map(([k, v]) => <div className="type-row" key={k}><code>--text-{k}<small>{v}px</small></code><span style={{ fontSize: v, fontWeight: v > 16 ? 700 : v > 14 ? 600 : 400 }}>Dourados a Paranaguá, 37 t</span></div>)}</Card></>;
}

function Forma() {
  return <><p>Espaços em múltiplos de 4 px. Raios contidos: 8 px em controles, 10 px em cartões.</p>
    <h2>Espaço</h2><ul className="spaces">{Object.entries(tokens.space).map(([k, v]) => <li key={k}><code>--space-{k}</code><i style={{ width: v * 3 }} /><small>{v}px</small></li>)}</ul>
    <h2>Raio</h2><ul className="shapes">{Object.entries(tokens.radius).map(([k, v]) => <li key={k}><i style={{ borderRadius: v }} /><code>--radius-{k}</code><small>{v}px</small></li>)}</ul>
    <h2>Sombra</h2><ul className="shapes">{Object.keys(tokens.shadow).map((k) => <li key={k}><i style={{ boxShadow: `var(--shadow-${k})` }} /><code>--shadow-{k}</code></li>)}</ul></>;
}

const VERSOES = [
  { nome: 'Principal', uso: 'Fundo branco ou claro uniforme', arquivo: 'principal', fundo: '#fff' },
  { nome: 'Negativa', uso: 'Sobre o verde institucional #164B35', arquivo: 'negativa', fundo: '#164b35' },
  { nome: 'Uma cor', uso: 'Impressão com uma tinta', arquivo: 'mono', fundo: '#f2bd38' },
  { nome: 'Branca', uso: 'Fundos escuros, com a pista vazada', arquivo: 'branca', fundo: '#0c2b1e' },
];

function Marca() {
  return <><p>Marca “Serra adiante”, versão 1.0: a curva da rodovia vista da cabine, na base do U.</p>
    <ul className="versoes">{VERSOES.map((v) => <li key={v.nome}><div className="logo-box" style={{ background: v.fundo }}><img src={`./marca/SVG/${v.arquivo}.svg`} alt={`Logo UBI Cargas, versão ${v.nome.toLowerCase()}`} height={84} /></div><b>{v.nome}</b><small>{v.uso}</small></li>)}</ul>
    <h2>Símbolo</h2><p>Use no ícone do app e no avatar. No primeiro contato com o público, mostre o nome completo. Em 16 px, use o desenho simplificado.</p>
    <div className="uc-row" style={{ gap: 20, alignItems: 'flex-end' }}><img src="./marca/SVG/simbolo.svg" alt="Símbolo do UBI" width={112} style={{ borderRadius: 25 }} /><img src="./marca/SVG/simbolo.svg" alt="Símbolo em avatar redondo" width={64} style={{ borderRadius: '50%' }} /><img src="./marca/SVG/icone-16.svg" alt="Ícone simplificado" width={16} /></div>
    <h2>Como usar</h2><ul className="bullets"><li>No topo do sistema, 34 px de altura no componente Logo.</li><li>Deixe em volta pelo menos a largura da haste esquerda do U.</li><li>Redimensione pela altura. Não estique, gire, contorne nem troque as cores da pista.</li><li>Use os SVGs como imagem externa.</li></ul>
    <DownloadList items={[{ name: 'Manual de identidade visual', detail: 'PDF, 5 páginas', href: './marca/Manual-UBI-Cargas.pdf' }, { name: 'Logo principal', detail: 'SVG', href: './marca/SVG/principal.svg' }, { name: 'Símbolo', detail: 'SVG', href: './marca/SVG/simbolo.svg' }]} />
    <h2>Ícones</h2><p>Família Lucide, traço padrão, herdando a cor do texto. Alguns têm significado reservado:</p>
    <ul className="icons">{([[Bookmark, 'Salvo'], [Star, 'Reputação'], [Sparkles, 'Gerado por IA'], [MessageCircle, 'WhatsApp'], [Truck, 'Veículo'], [FileText, 'Documento'], [MapPin, 'Local'], [Search, 'Busca']] as const).map(([I, n]) => <li key={n}><I aria-hidden />{n}</li>)}</ul></>;
}

function Formatadores() {
  const rows = [
    ['formatMoney(15800)', formatMoney(15800)], ['formatWeight(37000)', formatWeight(37000)], ['formatDistance(1014)', formatDistance(1014)], ["formatDate('2026-12-28')", formatDate('2026-12-28')],
    ["formatCNPJ('12ABC34501DE35')", formatCNPJ('12ABC34501DE35')], ["formatCPF('52998224725')", formatCPF('52998224725')], ["maskCPF('52998224725')", maskCPF('52998224725')], ["formatPhone('67999990000')", formatPhone('67999990000')],
    ["formatCEP('79002000')", formatCEP('79002000')], ["formatPlate('abc1d23')", formatPlate('abc1d23')], ["plural(3, 'frete')", plural(3, 'frete')],
  ].map(([call, result]) => ({ call: call!, result: result! }));
  return <><p>Funções puras em <code>@ubi-cargas/components/format</code>. Funcionam no navegador, no servidor e no React Native.</p>
    <Card flush><DataTable caption="Formatadores" rows={rows} rowKey={(r) => r.call} columns={[{ key: 'call', header: 'Chamada', render: (r) => <code>{r.call}</code> }, { key: 'result', header: 'Resultado' }]} /></Card>
    <p>Para validar: <code>isValidCNPJ</code>, <code>isValidCPF</code> e <code>isValidPlate</code>. O CNPJ aceita o formato com letras.</p></>;
}

function Comecar() {
  return <><h2>1. Instale</h2><p>O pacote ainda não foi publicado. Rode <code>npm run package</code> neste projeto e instale o arquivo gerado no produto.</p><Code code="npm install ../ubi-cargas-components/ubi-cargas-components-0.2.0.tgz" />
    <h2>2. Ligue ao Next.js</h2><p>No <code>globals.css</code>:</p><Code code={`@import 'tailwindcss';\n@import '@ubi-cargas/components/styles.css';\n@import '@ubi-cargas/components/tailwind.css';`} />
    <p>No <code>layout.tsx</code>, a fonte Inter precisa estar carregada. Um arquivo cliente liga os links e os avisos:</p>
    <Code code={`'use client';\nimport Link from 'next/link';\nimport { ToastProvider, UbiProvider } from '@ubi-cargas/components';\n\nexport function Providers({ children }) {\n  return (\n    <UbiProvider link={Link}>\n      <ToastProvider>{children}</ToastProvider>\n    </UbiProvider>\n  );\n}`} />
    <Code code={`import { Inter } from 'next/font/google';\n\nconst inter = Inter({ subsets: ['latin'], variable: '--font-inter' });\n\n// <html lang="pt-BR" className={inter.variable} style={{ '--font-body': 'var(--font-inter)' }}>\n//   <body className="uc-root"><Providers>{children}</Providers></body>`} />
    <h2>3. Use</h2><Code code={`import { Button, FreightCard } from '@ubi-cargas/components';\n\n<FreightCard freight={frete} href={\`/fretes/\${frete.code}\`} />\n<Button>Publicar frete</Button>`} />
    <h2>App em React Native</h2><p>Os componentes são para web. No Expo, use os mesmos tokens e formatadores e construa a tela com os componentes nativos.</p>
    <Code code={`import { ubiColors, ubiRadius, ubiSpacing } from '@ubi-cargas/components/tokens';\nimport { formatMoney } from '@ubi-cargas/components/format';`} />
    <h2>Tema</h2><p>Claro é o padrão. Para o escuro, defina <code>data-mode="dark"</code> no <code>html</code>, ou <code>"auto"</code> para seguir o sistema.</p></>;
}

const PRODUTO: [string, string[]][] = [
  ['Fretes da empresa', ['Todos da empresa veem os fretes.', 'Só quem publicou edita, pausa ou encerra.', 'Quem publicou ou o administrador pode excluir. A exclusão é lógica e preserva o histórico.']],
  ['WhatsApp individual', ['Cada pessoa conecta o próprio número em Minha conta > Meu WhatsApp, sem credenciais técnicas.', 'Cada pessoa vê só as próprias conversas.']],
  ['Mensagens', ['Recebida do motorista: à esquerda, fundo branco.', 'Resposta da IA: à direita, marcada como Assistente IA.', 'Enviada pelo responsável: à direita, verde suave.', 'Quando a IA pausa, avise que a conversa aguarda atenção.']],
  ['Peso no app do motorista', ['Mostre só o peso anunciado, sem saldo restante nem etiqueta de negociação parcial.']],
  ['Páginas do portal web', ['O frete tem página própria, com Visão geral, Interessados e Negociações.', 'Conversas de outros usuários ficam privadas.', 'Minha conta separa Minha conta, Empresa e Ajuda na navegação lateral.']],
  ['Movimento', ['Transições de 120 a 200 ms, respeitando quem reduz animações no aparelho.']],
];

function contexto() {
  return `Você vai desenvolver para o UBI Cargas, plataforma que liga motoristas de caminhão a transportadoras.
Use a biblioteca @ubi-cargas/components. Não crie botão, campo, cartão, tabela, modal ou gráfico próprios.

Regras:
${RULES.map(([t, d], i) => `${i + 1}. ${t}: ${d}`).join('\n')}

Componentes e serviços:
${ENTRIES.map((e) => `- ${e.name}: ${e.summary}`).join('\n')}

Se faltar um componente, diga qual e proponha na biblioteca, em vez de criar no produto.`;
}

function ParaIas() {
  return <><p>Cole este contexto no início da conversa, ou no arquivo <code>AGENTS.md</code> do projeto. Ele é gerado do catálogo, então está sempre atualizado. Para um componente só, use a aba Prompt para IA da página dele.</p><Code code={contexto()} /></>;
}

function Novidades() {
  return <><p>Hoje são {ENTRIES.length} componentes e serviços e {TEMPLATES.length} modelos de tela.</p>{CHANGELOG.map((v) => <section key={v.version}><h2>{v.version}: {v.title}</h2><p><small>{formatDate(v.date)}</small></p>{v.items.map(([g, l]) => <div key={g}><b>{g}</b><ul className="bullets">{l.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</section>)}</>;
}

const PAGES: Record<string, () => ReactNode> = {
  comecar: Comecar, cores: Cores, tipografia: Tipografia, 'espaco-e-forma': Forma, 'marca-e-icones': Marca, formatadores: Formatadores, 'para-ias': ParaIas, novidades: Novidades,
  produto: () => <><p>Padrões operacionais do UBI, válidos para portal, apps e admin.</p>{PRODUTO.map(([t, l]) => <section key={t}><h2>{t}</h2><ul className="bullets">{l.map((i) => <li key={i}>{i}</li>)}</ul></section>)}</>,
  regras: () => <><p>Valem para qualquer tela do UBI, feita por pessoa ou por IA.</p><ol className="rules">{RULES.map(([t, d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ol></>,
};

export function Foundation({ slug, title }: { slug: string; title: string }) {
  const Page = PAGES[slug];
  return <article className="prose"><PageHeader title={title} breadcrumb={<Breadcrumb items={[{ label: 'Componentes', href: '#/' }, { label: 'Fundamentos' }, { label: title }]} />} />{Page && <Page />}</article>;
}
