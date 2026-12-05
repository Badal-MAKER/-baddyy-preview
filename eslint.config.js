import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const layer = (from, banned) => ({
  files: [`src/${from}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': ['error', { patterns: banned.map((b) => ({ group: [`**/${b}/**`, `**/${b}`], message: `Layer "${from}" must not import "${b}" (see docs/ARCHITECTURE.md).` })) }],
  },
});

export default tseslint.config(
  { ignores: ['dist', 'dist-windows', 'dist-mobile', 'node_modules', 'src-tauri', 'android', 'ios', 'coverage', '.e2e', 'src/export/assets/**', 'src/export/generated/**', 'src/catalogue/legacy/**/*.js', 'src/workspace/**/*.js', '.main-checks', 'offline/**/*.js', 'public/{forgefield,field-standard,object-mobile,sprint,prism-beauty}/**/*.js', 'public/examples/**/*.js'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'smart'],
    },
  },
  layer('core', ['app', 'ai', 'export', 'qa', 'publish', 'platform', 'billing']),
  layer('ai', ['app', 'export', 'qa', 'publish', 'platform']),
  layer('export', ['app', 'ai', 'qa', 'publish', 'platform']),
  layer('qa', ['app', 'ai', 'publish', 'platform']),
  layer('publish', ['app', 'ai', 'export', 'qa', 'platform']),
  layer('platform', ['app', 'ai', 'export', 'qa', 'publish']),
  layer('billing', ['app', 'ai', 'export', 'qa', 'publish', 'platform', 'core']),
  // Platform isolation (owner review №2, point 1): each shell imports only its own native SDK.
  { files: ['src/platform/tauri.ts'], rules: { 'no-restricted-imports': ['error', { patterns: [{ group: ['@capacitor/*', '@revenuecat/*', '**/billing/providers/revenuecat', '**/billing/providers/native'], message: 'Windows (Tauri) build must not depend on mobile SDKs.' }] }] } },
  { files: ['src/platform/capacitor.ts'], rules: { 'no-restricted-imports': ['error', { patterns: [{ group: ['@tauri-apps/*'], message: 'Mobile (Capacitor) build must not depend on Tauri.' }] }] } },
  { files: ['src/platform/web.ts', 'src/platform/shared.ts', 'src/platform/types.ts', 'src/app/**', 'src/core/**', 'src/ai/**', 'src/export/**', 'src/qa/**', 'src/publish/**', 'src/billing/**/!(revenuecat|native).ts', 'src/billing/*.ts'], rules: { 'no-restricted-imports': ['error', { patterns: [{ group: ['@tauri-apps/*', '@capacitor/*', '@revenuecat/*'], message: 'Native SDKs are only allowed in src/platform/tauri.ts or src/platform/capacitor.ts.' }] }] } },
  { files: ['scripts/**'], rules: { 'no-console': 'off' } },
);
