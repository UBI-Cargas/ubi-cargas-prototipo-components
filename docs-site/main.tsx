import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import { Moon, Search, Sun } from 'lucide-react';
import { useEffect, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { Breadcrumb, Button, Card, ChipGroup, CommandSearch, DataTable, FreightCard, LinkList, Logo, OnThisPage, PageHeader, SearchInput, Sidebar, StateBox, Tabs, ToastProvider, Topbar, normalizeText, plural, useCommandShortcut } from '@ubi-cargas/components';
import pkg from '../package.json';
import { CATEGORIES, ENTRIES, FOUNDATIONS, TEMPLATES, type Entry } from './catalog';
import { Code } from './code';
import { Foundation } from './foundations';
import { Playground, PromptTab } from './playground';
import { exampleCode, propsOf } from './source';
import '../src/styles/tokens.css';
import '../src/styles/components.css';
import './site.css';

const link = (e: Entry) => `#/componente/${e.slug}`;

function Home() {
  const [cat, setCat] = useState(['Todos']);
  const [q, setQ] = useState('');
  const list = ENTRIES.filter((e) => (cat[0] === 'Todos' || e.category === cat[0]) && normalizeText(`${e.name} ${e.summary} ${e.category}`).includes(normalizeText(q)));
  const groups = CATEGORIES.filter((c) => list.some((e) => e.category === c));
  return (
    <>
      <section className="hero"><div>
        <div>
          <h1>O padrão de interface do UBI Cargas</h1>
          <p>{ENTRIES.length} componentes e serviços, {TEMPLATES.length} modelos de tela, tokens e regras para o painel, o admin e o app usarem a mesma linguagem.</p>
          <div className="uc-row"><Button variant="accent" size="lg" href="#/fundamentos/comecar">Começar a usar</Button><a href="#/fundamentos/regras">Ler as regras</a></div>
        </div>
        <div className="hero-demo" inert><FreightCard postedAt="há 14 min" saved onSavedChange={() => undefined} headingLevel={2} freight={{ code: 'UBI-4829', cargo: 'Soja a granel', origin: 'Dourados, MS', destination: 'Paranaguá, PR', distanceKm: 1014, weightKg: 37000, price: 15800, advance: 70, specs: ['Bitrem', 'Graneleiro', 'Lona'], company: { name: 'AgroSul Logística', rating: 4.8 } }} /></div>
      </div></section>
      <main id="conteudo" className="wrap">
        <div className="filters"><SearchInput label="Filtrar componentes" value={q} onChange={setQ} />
          <ChipGroup single label="Categoria" value={cat} onChange={setCat} options={['Todos', ...CATEGORIES].map((c) => ({ value: c, label: c }))} /></div>
        <h2 className="count" role="status">{plural(list.length, 'item', 'itens')}</h2>
        {list.length ? groups.map((g) => <section key={g}>{groups.length > 1 && <h2>{g}</h2>}<ul className="gallery">{list.filter((e) => e.category === g).map((e) => { const Demo = e.examples[0]?.[1]; return (
          <li key={e.slug}><div className="thumb" inert><div>{Demo && <Demo />}</div></div><div><h3><a href={link(e)}>{e.name}</a></h3><p>{e.summary}</p></div></li>
        ); })}</ul></section>) : <StateBox title="Nenhum componente encontrado" action={<Button variant="outline" onClick={() => { setQ(''); setCat(['Todos']); }}>Limpar filtros</Button>} />}
        <h2>Modelos de tela</h2>
        <ul className="gallery">{TEMPLATES.map((t) => <li key={t.slug}><div className="thumb thumb--page" inert><div><t.component /></div></div><div><h3><a href={`#/modelos/${t.slug}`}>{t.name}</a></h3><p>{t.summary}</p></div></li>)}</ul>
        <h2>Protótipos do produto</h2>
        <LinkList items={[['web', 'Portal web'], ['mobile', 'App do motorista'], ['company-mobile', 'App empresarial'], ['admin', 'Admin']].map(([env, label]) => ({ label: label!, href: `${import.meta.env.MODE === 'prototipo' ? '' : 'https://ubi-cargas.github.io/ubi-cargas-prototipo-components/'}index.html?env=${env}` }))} />
      </main>
    </>
  );
}

function Example({ title, id, component: C, bare }: { title: string; id: string; component: ComponentType; bare?: boolean }) {
  return <section id={id} className="example"><h2>{title}</h2><div className={bare ? 'stage stage--bare' : 'stage'}><C /></div><details><summary>Ver código</summary><Code code={exampleCode(C)} /></details></section>;
}

function Api({ e }: { e: Entry }) {
  return <div className="uc-stack">{e.api.map((i) => <Card key={i} flush title={i.replace(/Props$/, '')}>
    <DataTable caption={`Propriedades de ${i}`} rows={propsOf(i)} rowKey={(r) => r.name} columns={[
      { key: 'name', header: 'Propriedade', render: (r) => <><code>{r.name}</code>{r.required && <small> obrigatória</small>}</> },
      { key: 'type', header: 'Tipo', render: (r) => <code className="type">{r.type}</code> },
      { key: 'default', header: 'Padrão', render: (r) => r.default ? <code>{r.default}</code> : '' },
      { key: 'description', header: 'Descrição', render: (r) => <span>{r.description.split('`').map((t, i) => i % 2 ? <code key={i}>{t}</code> : t)}</span> }]} /></Card>)}</div>;
}

function ComponentPage({ e }: { e: Entry }) {
  const [tab, setTab] = useState('exemplos');
  const toc = e.examples.map(([label], i) => ({ id: `ex-${i}`, label }));
  return (
    <div className="with-toc"><article>
      <PageHeader breadcrumb={<Breadcrumb items={[{ label: 'Componentes', href: '#/' }, { label: e.category }, { label: e.name }]} />} title={e.name} subtitle={e.summary} />
      <Tabs label="Documentação" value={tab} onChange={setTab} tabs={[
        { id: 'exemplos', label: 'Exemplos', content: e.examples.map(([t, C], i) => <Example key={t} id={`ex-${i}`} title={t} component={C} />) },
        ...(e.play ? [{ id: 'testar', label: 'Testar', content: <Playground e={e} play={e.play} /> }] : []),
        ...(e.api.length ? [{ id: 'api', label: 'API', content: <Api e={e} /> }] : []),
        { id: 'uso', label: 'Quando usar', content: <div className="uc-grid"><Card title="Use"><ul className="bullets">{e.use.map((u) => <li key={u}>{u}</li>)}</ul></Card><Card title="Evite"><ul className="bullets">{e.avoid.map((u) => <li key={u}>{u}</li>)}</ul></Card></div> },
        { id: 'ia', label: 'Prompt para IA', content: <PromptTab e={e} /> },
      ]} />
    </article>{tab === 'exemplos' && toc.length > 1 && <aside><OnThisPage items={toc} /></aside>}</div>
  );
}

function useHash() {
  const [h, set] = useState(location.hash);
  useEffect(() => { const f = () => set(location.hash); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return h;
}

function App() {
  const hash = useHash();
  const [, section = '', slug = ''] = hash.split('/');
  const [search, setSearch] = useState(false);
  const [mode, setMode] = useState(document.documentElement.dataset.mode ?? 'light');
  useCommandShortcut(() => setSearch(true));
  const entry = section === 'componente' ? ENTRIES.find((e) => e.slug === slug) : undefined;
  const template = section === 'modelos' ? TEMPLATES.find((t) => t.slug === slug) : undefined;
  const foundation = section === 'fundamentos' ? FOUNDATIONS.find((f) => f.slug === slug) : undefined;
  const name = (entry ?? template ?? foundation)?.name;
  const known = !section || !!name;
  useEffect(() => { document.title = name ? `${name} · UBI Cargas Components` : 'UBI Cargas Components'; if (known) scrollTo(0, 0); }, [name, known]);
  useEffect(() => { document.documentElement.dataset.mode = mode; try { localStorage.setItem('ubi-mode', mode); } catch { /* sem armazenamento */ } }, [mode]);

  const items = [
    ...ENTRIES.map((e) => ({ id: link(e), label: e.name, description: e.summary, group: e.category })),
    ...FOUNDATIONS.map((f) => ({ id: `#/fundamentos/${f.slug}`, label: f.name, group: 'Fundamentos' })), ...TEMPLATES.map((t) => ({ id: `#/modelos/${t.slug}`, label: t.name, group: 'Modelo' })),
  ];
  const groups = [
    { label: 'Fundamentos', open: !!foundation, items: FOUNDATIONS.map((f) => ({ label: f.name, href: `#/fundamentos/${f.slug}`, active: f === foundation })) },
    { label: 'Modelos', open: !!template, items: TEMPLATES.map((t) => ({ label: t.name, href: `#/modelos/${t.slug}`, active: t === template })) },
    ...CATEGORIES.map((c) => ({ label: c, open: entry?.category === c, items: ENTRIES.filter((e) => e.category === c).map((e) => ({ label: e.name, href: link(e), active: e === entry })) })),
  ];
  return (
    <ToastProvider>
      <a className="skip" href="#conteudo" onClick={(e) => { e.preventDefault(); const m = document.getElementById('conteudo'); m?.setAttribute('tabindex', '-1'); m?.focus(); }}>Ir para o conteúdo</a>
      <div className="top"><Topbar tone="institutional" logo={<a className="brand" href="#/"><Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" /><b>Components</b><small>{pkg.version}</small></a>}
        items={[{ label: 'Componentes', href: '#/', active: !section || !!entry }, { label: 'Fundamentos', href: '#/fundamentos/comecar', active: !!foundation }, { label: 'Modelos', href: '#/modelos/lista-de-fretes', active: !!template }]}
        end={<><Button variant="ghost" iconOnly aria-label="Buscar (Ctrl+K)" onClick={() => setSearch(true)}><Search aria-hidden /></Button>
          <Button variant="ghost" iconOnly aria-label={mode === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'} onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}>{mode === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}</Button></>} /></div>
      {!section ? <Home /> : <div className="shell"><div className="side"><Sidebar collapsible label="Documentação" groups={groups} /></div><main id="conteudo">
        {entry ? <ComponentPage key={entry.slug} e={entry} />
          : template ? <article key={template.slug}><PageHeader breadcrumb={<Breadcrumb items={[{ label: 'Componentes', href: '#/' }, { label: 'Modelos' }, { label: template.name }]} />} title={template.name} subtitle={template.summary} /><Example id="modelo" title="Tela" component={template.component} bare /></article>
          : foundation ? <Foundation slug={foundation.slug} title={foundation.name} />
          : <StateBox kind="not-found" title="Página de exemplo" action={<><Button onClick={() => history.back()}>Voltar</Button><Button variant="outline" href="#/">Ver componentes</Button></>}>Este link só existe dentro do exemplo.</StateBox>}
      </main></div>}
      <CommandSearch open={search} onClose={() => setSearch(false)} items={items} onSelect={(id) => { location.hash = id; }} placeholder="Buscar componente ou regra" />
    </ToastProvider>
  );
}

createRoot(document.getElementById('app')!).render(<App />);
