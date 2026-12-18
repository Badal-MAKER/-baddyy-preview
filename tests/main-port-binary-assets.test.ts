import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/catalogue/main-port/chroma-live/assets';

// Stage 2.2 pilot guard: moving chroma-live photos from base64 text to binary
// JPEG files must hand the model exactly the same assets as before.
// The digest is sha256(JSON.stringify(ASSETS)) of the pre-pilot base64 module.
const PRE_PILOT_DIGEST = '0bd7315750a6e2902ce60bdbd34792b5ee7358cc4fbd2c3b404dcce52c8fbe04';

describe('chroma-live binary assets', () => {
  it('produce the same asset list as the old base64 module', () => {
    expect(ASSETS).toHaveLength(10);
    const digest = createHash('sha256').update(JSON.stringify(ASSETS)).digest('hex');
    expect(digest).toBe(PRE_PILOT_DIGEST);
  });

  it('carry the bytes of the JPEG files in the repository', () => {
    for (const asset of ASSETS) {
      const file = readFileSync(new URL(`../src/catalogue/main-port/chroma-live/assets/${asset.file}`, import.meta.url));
      expect(asset.mime).toBe('image/jpeg');
      expect(Buffer.from(asset.data, 'base64').equals(file)).toBe(true);
    }
  });
});
