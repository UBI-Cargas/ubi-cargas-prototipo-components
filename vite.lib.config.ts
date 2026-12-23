import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Empacota a biblioteca. Só o index leva "use client"; format e tokens rodam no servidor. */
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'use-client',
      generateBundle(_, bundle) {
        const index = bundle['index.js'];
        if (index?.type === 'chunk') index.code = `"use client";\n${index.code}`;
      },
    },
  ],
  build: {
    copyPublicDir: false,
    lib: { entry: { index: 'src/index.ts', format: 'src/format.ts', tokens: 'src/tokens.ts' }, formats: ['es'] },
    rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/, 'lucide-react'] },
  },
});
