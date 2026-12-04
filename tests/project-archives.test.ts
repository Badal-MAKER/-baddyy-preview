import { describe, expect, it } from 'vitest';
import { blankTemplate, serializeSite } from '../src/core';
import { exportZip, unzipToMap, zipFiles } from '../src/export';
import { readProjectArchive, verifyProjectExport } from '../src/export/archive-validation.js';
import { readProjectRecord } from '../src/app/project-record';

describe('transfer archives', () => {
  const site = blankTemplate(['en']);
  const opts = { badge: false, admin: false };
  it.each([
    ['html', false], ['php', false], ['next', false], ['php', true],
  ] as const)('validates and reimports %s (update=%s)', async (target, update) => {
    const { zip } = exportZip(site, target, opts, { language: 'en', qaErrors: 0, update });
    await expect(verifyProjectExport(zip, { target, update })).resolves.toBeUndefined();
    const imported = readProjectRecord(await readProjectArchive(zip));
    expect(imported).toMatchObject({ ok: true, site: { id: site.id } });
  });

  it('rejects a ZIP that does not match the passport', async () => {
    const { zip } = exportZip(site, 'html', opts);
    const files = unzipToMap(zip);
    files.delete([...files.keys()].find(path => path.endsWith('/index.html'))!);
    await expect(verifyProjectExport(zipFiles(files), { target: 'html', update: false })).rejects.toThrow('invalid');
  });

  it('reads a split record with preserved layout overrides', () => {
    const { theme, ...contentData } = JSON.parse(serializeSite(site));
    const section = contentData.pages[0].sections[0];
    const style = { ...section.style, paddingY: 'sm' };
    const raw = JSON.stringify({ projectStateVersion: 1, projectState: {
      templateId: site.meta.templateId, mode: 'simple', contentData,
      layoutOverrides: { theme, sections: { [section.id]: { style } } },
    } });
    const restored = readProjectRecord(raw, 'stored-id');
    if (!restored.ok) throw new Error(JSON.stringify(restored.issues));
    expect(restored.site.id).toBe('stored-id');
    expect(restored.site.pages[0]!.sections[0]!.style).toMatchObject(style);
  });
});
