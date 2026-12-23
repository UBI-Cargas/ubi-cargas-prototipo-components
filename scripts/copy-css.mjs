import { copyFileSync, cpSync, readFileSync, writeFileSync } from 'node:fs';
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
writeFileSync('dist/styles.css', tokens + readFileSync('src/styles/components.css', 'utf8'));
copyFileSync('src/styles/tokens.css', 'dist/tokens.css');
copyFileSync('tokens/tailwind.css', 'dist/tailwind.css');
cpSync('docs-site/public/marca', 'dist/marca', { recursive: true });
