import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { preserveFunctionSource } from './build/preserve-function-source';

/**
 * One codebase, three bundles. The platform implementation is chosen at build time so the
 * Windows bundle never contains Capacitor/RevenueCat and the mobile bundle never contains Tauri:
 *   vite build --mode windows → src/platform/tauri.ts
 *   vite build --mode mobile  → src/platform/capacitor.ts
 *   vite build                → src/platform/web.ts (PWA)
 */
const IMPL: Record<string, string> = { windows: 'tauri', mobile: 'capacitor' };

export default defineConfig(({ mode }) => ({
  plugins: [preserveFunctionSource(fileURLToPath(new URL('./src/catalogue', import.meta.url))), react(), tailwindcss()],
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
  },
}));
