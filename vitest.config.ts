import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { preserveFunctionSource } from './build/preserve-function-source';

export default defineConfig({
  plugins: [preserveFunctionSource(fileURLToPath(new URL('./src/catalogue', import.meta.url)))],
  resolve: { alias: { '@platform-impl': fileURLToPath(new URL('./src/platform/web.ts', import.meta.url)) } },
  test: {
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    environment: 'node',
    testTimeout: 20000,
  },
});
