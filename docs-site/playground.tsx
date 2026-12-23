import { RotateCcw } from 'lucide-react';
import { createElement, useState } from 'react';
import { Alert, Button, Card, Checkbox, Input, Select } from '@ubi-cargas/components';
import type { Entry, Play } from './catalog';
import { Code } from './code';
import { exampleCode, optionsOf, propsOf } from './source';

const plain = (s: string) => s.replace(/`/g, '');
const text = (v: unknown) => typeof v === 'string' || typeof v === 'number';

/** Aba Testar: muda as propriedades e vê o componente e o código na hora. */
export function Playground({ e, play }: { e: Entry; play: Play }) {
  const [props, setProps] = useState(play.props);
  const [run, setRun] = useState(0);
  const rows = [...propsOf(e.api[0] ?? ''), { name: 'children', type: 'ReactNode', required: false, description: 'Conteúdo.' }, { name: 'disabled', type: 'boolean', required: false, description: 'Bloqueia o uso.' }, { name: 'placeholder', type: 'string', required: false, description: 'Exemplo dentro do campo vazio.' }]
    .filter((r, i, l) => l.findIndex((x) => x.name === r.name) === i && r.name in play.props && (play.only ?? Object.keys(play.props)).includes(r.name));
  const set = (k: string, v: unknown) => setProps({ ...props, [k]: v });
  const shown = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== '' && v !== false && v !== null && v !== undefined));
  const { children, ...rest } = shown;
  const attrs = Object.entries(rest).map(([k, v]) => (v === true ? k : typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`));
  const line = [e.name, ...attrs].join(attrs.join(' ').length > 70 ? '\n  ' : ' ');
  const code = `import { ${e.name} } from '@ubi-cargas/components';\n\n<${line}${children === undefined ? ' />' : `>${attrs.join(' ').length > 70 ? '\n  ' : ''}${String(children)}${attrs.join(' ').length > 70 ? '\n' : ''}</${e.name}>`}`;
  return (
    <div className="play">
      <div><div className="stage play-stage">{createElement(play.component, { key: run, ...shown, ...(e.name === 'SystemBrand' ? { logo: <img src="./marca/SVG/principal.svg" alt="UBI Cargas" height={44} /> } : {}) })}</div><Code code={code} /></div>
      <Card headingLevel={2} title="Parâmetros" action={<Button variant="ghost" size="sm" iconLeft={<RotateCcw aria-hidden />} onClick={() => { setProps(play.props); setRun(run + 1); }}>Voltar ao início</Button>}>
        <div className="uc-stack">{rows.map((r) => {
          const v = props[r.name];
          const opts = optionsOf(r.type);
          if (opts.length) return <Select key={r.name} label={r.name} hint={plain(r.description)} value={String(v ?? '')} options={opts.map((o) => ({ value: o, label: o }))} onChange={(x) => set(r.name, typeof v === 'number' ? Number(x.target.value) : x.target.value)} />;
          if (r.type === 'boolean') return <Checkbox key={r.name} label={r.name} description={plain(r.description)} checked={!!v} onChange={(x) => set(r.name, x.target.checked)} />;
          if (/number/.test(r.type)) return <Input key={r.name} type="number" label={r.name} hint={plain(r.description)} value={text(v) ? String(v) : ''} onChange={(x) => set(r.name, x.target.value === '' ? undefined : Number(x.target.value))} />;
          if (typeof v === 'string') return <Input key={r.name} label={r.name} hint={plain(r.description)} value={v} onChange={(x) => set(r.name, x.target.value)} />;
          return null;
        })}</div>
      </Card>
    </div>
  );
}

/** Texto pronto para colar em um assistente de IA. */
export function promptFor(e: Entry): string {
  const api = e.api.map((i) => `${i}:\n${propsOf(i).map((r) => `- ${r.name}${r.required ? ' (obrigatória)' : ''}: ${r.type}${r.default ? `, padrão ${r.default}` : ''}. ${r.description}`).join('\n')}`).join('\n\n');
  const code = e.examples[0] ? exampleCode(e.examples[0][1]) : '';
  return `Use ${e.name}, da biblioteca @ubi-cargas/components, para o que descrevo no fim.

O que é: ${e.summary}
Use para: ${e.use.join(' ')}
Evite: ${e.avoid.join(' ')}

${api ? `${api}\n\n` : ''}Exemplo que funciona:
\`\`\`tsx
${code}
\`\`\`

Regras: não crie um componente próprio para isso. Cores, raios e sombras só por token. Valor, peso, data e documento passam por @ubi-cargas/components/format. Preveja carregando, vazio e erro. Textos em português, com "você", começando pelo verbo.

O que preciso: `;
}

export function PromptTab({ e }: { e: Entry }) {
  return <div className="uc-stack prompt"><Alert tone="ai" title="Cole no seu assistente">O texto leva a API real deste componente, para a IA não inventar propriedades. Escreva o pedido no fim.</Alert><Code code={promptFor(e)} /></div>;
}
