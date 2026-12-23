import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

/** Site de documentação (npm run dev / build:docs) e testes. */
export default defineConfig(({ mode }) => ({
  root: src('./docs-site'),
  base: './',
  plugins: [react()],
  resolve: { alias: { '@ubi-cargas/components': src('./src/index.ts') } },
  server: { port: 5190, fs: { allow: [src('.')] } },
  // Em "prototipo", os arquivos ficam numa pasta própria para não colidir com os do site.
  build: { outDir: src(mode === 'prototipo' ? './dist-prototipo' : './dist-docs'), assetsDir: mode === 'prototipo' ? 'design-system-assets' : 'assets', emptyOutDir: true },
  test: { root: src('.'), environment: 'jsdom', include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['./tests/setup.ts'] },
}));
