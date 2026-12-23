// Gera tokens para CSS, Tailwind 4 e React Native a partir de tokens/tokens.json.
import { readFileSync, writeFileSync } from 'node:fs';

const t = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const aviso = 'Gerado por scripts/build-tokens.mjs a partir de tokens/tokens.json. Não edite à mão.';
const cores = Object.entries(t.color);
const vars = (modo) => cores.map(([k, v]) => `  --${k}: ${v[modo]};`).join('\n');
const escala = (nome, un = 'px') => Object.entries(t[nome]).map(([k, v]) => `  --${nome}-${k}: ${v}${un};`).join('\n');
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());

const escuro = `  color-scheme: dark;\n${vars('dark')}`;
writeFileSync('src/styles/tokens.css', `/* ${aviso} */
:root {
  color-scheme: light;
${vars('light')}

${['space', 'radius', 'text', 'touch'].map((n) => escala(n)).join('\n')}
${escala('shadow', '')}
  --font-body: ${t.font};
  --focus-ring: 0 0 0 2px var(--surface-primary), 0 0 0 4px var(--text-brand);
}

[data-mode='dark'] {
${escuro}
}

@media (prefers-color-scheme: dark) {
  [data-mode='auto'] {
${escuro.replace(/^/gm, '  ')}
  }
}
`);

writeFileSync('tokens/tailwind.css', `/* ${aviso}
   No globals.css do Next.js:
     @import 'tailwindcss';
     @import '@ubi-cargas/components/styles.css';
     @import '@ubi-cargas/components/tailwind.css'; */
@theme inline {
${cores.map(([k]) => `  --color-${k}: var(--${k});`).join('\n')}
${Object.entries(t.radius).map(([k, v]) => `  --radius-${k}: ${v}px;`).join('\n')}
  --font-sans: ${t.font};
}
`);

const obj = (modo) => cores.map(([k, v]) => `  ${/^\w+$/.test(camel(k)) ? camel(k) : `'${k}'`}: '${v[modo]}',`).join('\n');
const num = (nome) => Object.entries(t[nome]).map(([k, v]) => `  ${/^[a-z]\w*$/i.test(k) ? k : `'${k}'`}: ${v},`).join('\n');
writeFileSync('src/tokens.ts', `// ${aviso}
// Valores puros: servem para React Native / Expo e para uso em JavaScript.
export const ubiColors = {
${obj('light')}
} as const;

export const ubiColorsDark = {
${obj('dark')}
} as const;

export const ubiSpacing = {
${num('space')}
} as const;

export const ubiRadius = {
${num('radius')}
} as const;

export const ubiText = {
${num('text')}
} as const;

export const ubiTouch = {
${num('touch')}
} as const;

export const ubiFontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;
`);
console.log(`${cores.length} cores · claro e escuro · CSS, Tailwind e React Native`);
