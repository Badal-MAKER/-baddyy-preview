import { defineConfig } from 'vitest/config';
import base from '../../vitest.config';

// Step 1 of `npm run thumbnails`: export every template as static HTML (en, ru) into .e2e/thumbnails.
export default defineConfig({ ...base, test: { ...base.test, include: ['scripts/thumbnails/*.test.ts'], testTimeout: 600_000 } });
