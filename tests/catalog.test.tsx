import axe from 'axe-core';
import { readFileSync, readdirSync } from 'node:fs';
import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ToastProvider } from '@ubi-cargas/components';
import { ENTRIES, TEMPLATES } from '../docs-site/catalog';
import { exampleCode, propsOf } from '../docs-site/source';

const all = [...ENTRIES.flatMap((e) => e.examples.map(([t, C]) => [`${e.name}: ${t}`, C] as const)), ...TEMPLATES.map((t) => [t.name, t.component] as const)];

// Contraste é testado nos tokens; no jsdom o axe não enxerga cores. Exemplos são trechos, sem landmarks de página.
describe('exemplos', () => {
  test.each(all)('%s é acessível e mostra o código', async (_, C) => {
    const { container } = render(<ToastProvider><C /></ToastProvider>);
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    expect(exampleCode(C)).toMatch(/^import [\s\S]*export function/);
  });
});

test('toda propriedade documentada tem descrição ou nome evidente', () => {
  const missing = ENTRIES.flatMap((e) => e.api.flatMap((i) => {
    const rows = propsOf(i);
    return rows.length ? rows.filter((r) => !r.description && !['children', 'disabled', 'className'].includes(r.name) && i.endsWith('Props')).map((r) => `${i}.${r.name}`) : [`${i} vazio`];
  }));
  expect(missing).toEqual([]);
});

test('todo componente exportado está no catálogo', () => {
  const src = ['components', 'freight'].flatMap((d) => readdirSync(`src/${d}`).filter((f) => f.endsWith('.tsx')).map((f) => readFileSync(`src/${d}/${f}`, 'utf8'))).join('\n');
  const props = [...src.matchAll(/export interface (\w+Props)\b/g)].map((m) => m[1]!);
  const listed = new Set(ENTRIES.flatMap((e) => e.api));
  expect(props.filter((p) => !listed.has(p))).toEqual([]);
});
