import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { preserveFunctionSource } from './build/preserve-function-source';
import { externalPhotos } from './build/external-photos';
import { seoHead } from './build/seo-head';

/**
 * One codebase, three bundles. The platform implementation is chosen at build time so the
 * Windows bundle never contains Capacitor/RevenueCat and the mobile bundle never contains Tauri:
 *   vite build --mode windows → src/platform/tauri.ts
 *   vite build --mode mobile  → src/platform/capacitor.ts
 *   vite build                → src/platform/web.ts (PWA)
 */
const IMPL: Record<string, string> = { windows: 'tauri', mobile: 'capacitor' };

export default defineConfig(({ mode }) => ({
  plugins: [externalPhotos([fileURLToPath(new URL('./src/catalogue/', import.meta.url))], fileURLToPath(new URL('./src/catalogue/photo-loader.ts', import.meta.url))), preserveFunctionSource(fileURLToPath(new URL('./src/catalogue', import.meta.url))), react(), tailwindcss(), ...(IMPL[mode] ? [] : [seoHead()])],
  base: './',
  clearScreen: false,
  resolve: {
    alias: { '@platform-impl': fileURLToPath(new URL(`./src/platform/${IMPL[mode] ?? 'web'}.ts`, import.meta.url)) },
  },
  define: { __WB_SHELL__: JSON.stringify(IMPL[mode] ?? 'web') },
  server: { port: 5173, strictPort: true },
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  build: {
    target: 'es2022',
    outDir: mode === 'windows' ? 'dist-windows' : mode === 'mobile' ? 'dist-mobile' : 'dist',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    // Второй вход `assets/core-*.js` — ядро с именами экспорта main (src/workspace/core.ts) для проверок main
    // (scripts/run-main-checks.mjs). Модули общие с приложением, поэтому состояние то же самое.
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./index.html', import.meta.url)),
        core: fileURLToPath(new URL('./src/workspace/core.ts', import.meta.url)),
        // Stable API for template hooks added directly to the published site (see scripts/main-compat.mjs).
        'hooks-api': fileURLToPath(new URL('./src/workspace/hooks-api.ts', import.meta.url)),
        // Модули, которые проверки main импортируют по пути assets/catalogue-2026/<имя>.js.
        ...Object.fromEntries(['workspace-export', 'project-archive', 'project-state'].map((name) => [name, fileURLToPath(new URL(`./src/workspace/${name}.js`, import.meta.url))])),
      },
      preserveEntrySignatures: 'exports-only',
      // Keep the public workspace core entry distinct from Rollup's shared engine chunk.
      output: {
        chunkFileNames: chunk => chunk.name === 'core' ? 'assets/engine-[hash].js' : 'assets/[name]-[hash].js',
        manualChunks(id) {
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('/node_modules/scheduler/')) return 'vendor-react';
          if (id.includes('/node_modules/zod/')) return 'vendor-zod';
          if (id.includes('/node_modules/fflate/')) return 'vendor-zip';
          const mpAssets = id.match(/\/src\/catalogue\/main-port\/([^/]+)\/assets\.ts$/);
          if (mpAssets) return `mp-assets-${mpAssets[1]}`;
          if (/\/src\/catalogue\/(?:drop|industrial|market|studio|booking|edition|collection)\//.test(id) && !/photos|fonts|runtime/.test(id)) return 'catalogue-series';
          if (id.includes('/src/catalogue/legacy/') && !/photos|fonts|runtime|next-export/.test(id)) return 'catalogue-legacy';
          return undefined;
        },
      },
    },
  },
}));
