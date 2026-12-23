import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAIN_PORT_IDS } from '../src/catalogue/main-port/specs';

// Stage 2.2/2.3 guard: moving the main-port assets from base64 text to binary files must hand the model
// exactly the same assets as before. Digest = sha256(JSON.stringify(ASSETS)) of the old base64 module;
// aura-skyline and prism-flow: after the hero photo was recompressed for speed (2026-12-23).
const PRE_MIGRATION: Record<string, [digest: string, count: number]> = {
  'aura-skyline': ['d6078923d27dc074e9675d35281d50d4dd9daf3295a808d2d790d9625bb1c135', 1],
  'chroma-live': ['0bd7315750a6e2902ce60bdbd34792b5ee7358cc4fbd2c3b404dcce52c8fbe04', 10],
  'forma-atelier': ['b06606f356be6e4deb4e1f22dc4b6fd702e31f21dbb87b4c907400e159eb1398', 12],
  'lumin-dental': ['e6d377aaa9db39eaa1aeb1660d08e796499e8d7cf27d38532f5136fa9d567f5f', 8],
  'medcore-tech': ['504c1f22834c22684ac5009663521b5d9d907cc6588bc27df5068fb3cdcf99fc', 8],
  'nova-pulse-landing': ['96d297f18148369f337325e10871be739ef23b0dce6e7c1d19d3dae4c422819b', 7],
  'prism-flow': ['279afd89969ced14a11f3ca280655385268c2c4362151f6175cc049a241c3adf', 5],
  'soiree-atelier': ['2b0131e72600f41238f748dc0ec13c2ec0fc23cc7d77cd339b27bb4142e20450', 3],
  'solaris-riviera': ['3100cb975275553f0f3f2cb705bc73d19b199137b18b8f97ce5f24cdeded878e', 1],
  'solis-med': ['0926ab1e5ea1d95389e09629b55ab6525891626f6ec230b67c3c15722849ade0', 8],
  'valmont-palace': ['4c62e08ac3cd65ddbedc7af0a6634c85cdb060d68d12e280c0cf0e4024d354d3', 4],
};

const modules = import.meta.glob<{ ASSETS: readonly { file: string; mime: string; data: string }[] }>('../src/catalogue/main-port/*/assets.ts');

describe('main-port binary assets', () => {
  it('cover all 11 main-port templates', () => {
    expect(Object.keys(PRE_MIGRATION).sort()).toEqual([...MAIN_PORT_IDS].sort());
    expect(Object.keys(modules)).toHaveLength(11);
  });

  it.each(Object.entries(PRE_MIGRATION))('%s produces the same asset list as the old base64 module', async (id, [digest, count]) => {
    const { ASSETS } = await modules[`../src/catalogue/main-port/${id}/assets.ts`]!();
    expect(ASSETS).toHaveLength(count);
    expect(createHash('sha256').update(JSON.stringify(ASSETS)).digest('hex')).toBe(digest);
    for (const asset of ASSETS) {
      const file = readFileSync(new URL(`../src/catalogue/main-port/${id}/assets/${asset.file}`, import.meta.url));
      expect(Buffer.from(asset.data, 'base64').equals(file)).toBe(true);
    }
  });
});
