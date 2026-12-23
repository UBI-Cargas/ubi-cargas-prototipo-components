// @vitest-environment node
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import tokens from '../tokens/tokens.json';

type Name = keyof typeof tokens.color;
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };

const text: [Name, Name][] = [
  ...(['text-primary', 'text-secondary', 'text-muted', 'text-brand'] as const).flatMap((t) => (['surface-canvas', 'surface-primary', 'surface-secondary', 'surface-interactive', 'surface-selected'] as const).map((s): [Name, Name] => [t, s])),
  ...(['success', 'warning', 'danger', 'info', 'wpp', 'ai'] as const).flatMap((t): [Name, Name][] => [[`${t}-text`, `${t}-bg`], [`${t}-text`, 'surface-primary']]),
  ...(['brand-primary', 'brand-primary-hover', 'surface-institutional', 'wpp-solid', 'wpp-solid-hover', 'danger-solid', 'danger-solid-hover'] as const).map((s): [Name, Name] => ['on-brand-primary', s]),
  ['on-brand-accent', 'brand-accent'], ['on-brand-accent', 'brand-accent-hover'], ['brand-accent', 'surface-institutional'], ['warning-text', 'surface-attention'], ['text-brand', 'brand-primary-soft'], ['warning-text', 'brand-accent-soft'],
];
const shape: [Name, Name][] = [['border-control', 'surface-primary'], ['border-control', 'surface-canvas'], ['chart-1', 'surface-primary'], ['success-solid', 'surface-primary'], ['warning-solid', 'surface-primary'], ['danger-solid', 'surface-primary'], ['info-solid', 'surface-primary'], ['ai-solid', 'surface-primary']];

test.each(['light', 'dark'] as const)('contraste AA no tema %s', (mode) => {
  const fails = (pairs: [Name, Name][], min: number) => pairs.map(([a, b]) => ({ pair: `${a} / ${b}`, r: ratio(tokens.color[a][mode], tokens.color[b][mode]) })).filter((p) => p.r < min).map((p) => `${p.pair} ${p.r.toFixed(2)}`);
  expect(fails(text, 4.5)).toEqual([]);
  expect(fails(shape, 3)).toEqual([]);
});

test('o CSS só usa tokens que existem e nenhuma cor fixa', () => {
  const css = readFileSync('src/styles/components.css', 'utf8').replace(/url\([^)]*\)/g, '');
  const defined = new Set([...readFileSync('src/styles/tokens.css', 'utf8').matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
  const local = new Set(['--bg', '--bd', '--fg', '--solid', '--c', '--n', '--v', '--per', '--al-ink', '--al-lane']);
  const used = [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]!);
  expect([...new Set(used)].filter((v) => !defined.has(v) && !local.has(v))).toEqual([]);
  expect(css.match(/#[0-9a-f]{3,8}\b/gi)).toBeNull();
});
