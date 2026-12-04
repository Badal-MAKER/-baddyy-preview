import { describe, expect, it } from 'vitest';
import { templateById } from '../src/core';
import { exportZip, unzipToMap, zipFiles } from '../src/export';

describe('ZIP packaging', () => {
  for (const target of ['html', 'php', 'next'] as const) {
    it(`${target}: packs every file under one root folder and round-trips`, () => {
      const site = templateById('b2b-commodities')!.build();
      site.admin.enabled = true;
      const z = exportZip(site, target, { badge: false, admin: target !== 'html' });
      expect(z.fileName).toBe(`Corvane-Trading-${target}.zip`);
      const back = unzipToMap(z.zip);
      expect(back.size).toBe(z.files.size);
      for (const k of back.keys()) expect(k.startsWith(`Corvane-Trading-${target}/`)).toBe(true);
      if (target === 'next') expect([...back.keys()].some((k) => k.includes('[[...slug]]/page.tsx'))).toBe(true);
    });
  }
  it('rejects zip-slip paths', () => {
    for (const bad of ['../evil.txt', '/etc/passwd', 'a/../../b', 'C:/x', 'a/./b']) expect(() => zipFiles(new Map([[bad, 'x']]))).toThrow(/Unsafe path/);
  });
});
