import { readFileSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import svgr from 'vite-plugin-svgr';
import { preserveCss } from './scripts/vite-plugin-preserve-css';

const pkg = JSON.parse(readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf-8'));
const externalPackages = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})];
const isExternal = (id: string) => externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

const srcDir = path.resolve(import.meta.dirname, 'src');
const outDir = path.resolve(import.meta.dirname, 'dist');

export default defineConfig({
  plugins: [
    preserveCss({ srcDir, outDir }),
    react(),
    svgr({ include: '**/*.svg' }),
    dts({
      entryRoot: srcDir,
      tsconfigPath: path.resolve(import.meta.dirname, 'tsconfig.build.json'),
    }),
  ],
  resolve: {
    alias: {
      '@': srcDir,
    },
  },
  build: {
    outDir,
    emptyOutDir: true,
    sourcemap: true,
    minify: false,
    target: 'es2022',
    lib: {
      entry: {
        index: path.resolve(srcDir, 'index.ts'),
        'icons/index': path.resolve(srcDir, 'icons/index.ts'),
      },
      formats: ['es'],
    },
    rolldownOptions: {
      external: isExternal,
      output: {
        preserveModules: true,
        preserveModulesRoot: srcDir,
        entryFileNames: '[name].js',
      },
    },
  },
});
