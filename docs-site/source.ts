// Lê o código real: o exemplo mostrado é o exemplo executado, e a API vem das interfaces.
import * as lib from '@ubi-cargas/components';

const examples = Object.values(import.meta.glob<string>('./examples/*.tsx', { query: '?raw', import: 'default', eager: true }));
const sources = Object.values(import.meta.glob<string>(['../src/{components,freight}/*.tsx', '../src/util.tsx'], { query: '?raw', import: 'default', eager: true })).map((s) => s.replace(/\r/g, ''));

// O nome vem do export, porque o build encurta Function.name.
const names = new Map(Object.values(import.meta.glob<Record<string, unknown>>('./examples/*.tsx', { eager: true })).flatMap((m) => Object.entries(m).map(([n, fn]) => [fn, n] as const)));

export function exampleCode(component: unknown): string {
  const name = names.get(component);
  if (!name) return '';
  for (const raw of examples) {
    const file = raw.replace(/\r/g, '');
    const start = file.indexOf(`export function ${name}(`);
    if (start < 0) continue;
    let body = file.slice(start, file.indexOf('\n}\n', start) + 2);
    // Traz junto as constantes e os componentes auxiliares do arquivo que o exemplo usa.
    for (const m of file.matchAll(/^(?:const ([A-Z]+)\b[\s\S]*?^(?:\];|\};)|function (\w+)\([\s\S]*?^\})$/gm)) if (new RegExp(`\\b${m[1] ?? m[2]}\\b`).test(body)) body = `${m[0]}\n\n${body}`;
    const used = (n: string) => new RegExp(`\\b${n}\\b`).test(body);
    const icons = (/import \{ (.+) \} from 'lucide-react'/.exec(file)?.[1] ?? '').split(', ').filter((n) => n && used(n));
    const types = [...(/import \{ (.+) \} from '@ubi/.exec(file)?.[1] ?? '').matchAll(/type (\w+)/g)].map((m) => m[1] ?? '').filter(used).map((n) => `type ${n}`);
    const imports = [...Object.keys(lib).filter(used).sort(), ...types];
    return [
      /\buse(State|Effect)\b/.test(body) && `import { ${['useEffect', 'useState'].filter(used).join(', ')} } from 'react';`,
      icons.length && `import { ${icons.join(', ')} } from 'lucide-react';`,
      `import { ${imports.join(', ')} } from '@ubi-cargas/components';`,
      '', body,
    ].filter((l) => l !== false && l !== 0).join('\n');
  }
  return '';
}

export interface PropRow { name: string; type: string; required: boolean; description: string; default?: string }

export function propsOf(iface: string): PropRow[] {
  for (const s of sources) {
    const block = new RegExp(`export interface ${iface}\\b[^{]*(?:\\{ children[^}]*\\}[^{]*)?\\{\\n([\\s\\S]*?)\\n\\}`).exec(s)?.[1];
    if (!block) continue;
    const fn = new RegExp(`function ${iface.replace(/Props$/, '')}(?:<\\w+>)?\\(\\{([^)]*?)\\}: ${iface}`).exec(s)?.[1] ?? '';
    const rows: PropRow[] = [];
    let doc = '';
    for (const line of block.split('\n')) {
      const d = /^\s*\/\*\* (.+) \*\/$/.exec(line);
      if (d) { doc = d[1] ?? ''; continue; }
      const p = /^ {2}'?([\w-]+)'?(\?)?: (.+);$/.exec(line);
      if (!p?.[1]) continue;
      const def = new RegExp(`\\b${p[1]} = ('[^']*'|[\\w.\\[\\]]+(?: - 1)?)`).exec(fn)?.[1];
      rows.push({ name: p[1], type: p[3] ?? '', required: !p[2], description: doc, default: def });
      doc = '';
    }
    return rows;
  }
  return [];
}

/** Alternativas de um tipo: união escrita na hora, tipo exportado ou lista de uma constante. */
export function optionsOf(type: string): string[] {
  const all = sources.join('\n');
  const alias = /^[A-Z]\w+$/.test(type) ? new RegExp(`export type ${type} = ([^;]+);`).exec(all)?.[1] : undefined;
  const from = /^keyof typeof (\w+)$/.exec(alias ?? '')?.[1];
  if (from) return Object.keys((lib as Record<string, unknown>)[from] as object);
  const text = alias ?? type;
  return /^'[^']*'( \| '[^']*')*$/.test(text) ? [...text.matchAll(/'([^']*)'/g)].map((m) => m[1] ?? '') : /^\d+( \| \d+)+$/.test(text) ? text.split(' | ') : [];
}
