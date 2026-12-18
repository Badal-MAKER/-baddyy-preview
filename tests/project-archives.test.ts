import { describe, expect, it } from 'vitest';
import { blankTemplate, serializeSite } from '../src/core';
import { exportZip, unzipToMap, zipFiles } from '../src/export';
import { readProjectArchive, verifyProjectExport } from '../src/export/archive-validation.js';
import { readProjectRecord } from '../src/app/project-record';
import { buildProjectTransfer, readProjectTransfer } from '../src/app/project-transfer';
import { readProjectRecord as readStoredProject, readProjectState, writeProjectRecord } from '../src/workspace/project-state.js';

describe('transfer archives', () => {
  const site = blankTemplate(['en']);
  const opts = { badge: false, admin: false };
  it.each([
    ['html', false], ['php', false], ['next', false], ['php', true],
  ] as const)('validates and reimports %s (update=%s)', async (target, update) => {
    const { zip } = exportZip(site, target, opts, { language: 'en', qaErrors: 0, update });
    await expect(verifyProjectExport(zip, { target, update })).resolves.toBeUndefined();
    const imported = readProjectRecord(JSON.parse(await readProjectArchive(zip)));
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
    const restored = readProjectRecord(JSON.parse(raw), 'stored-id');
    if (!restored.ok) throw new Error(JSON.stringify(restored.issues));
    expect(restored.site.id).toBe('stored-id');
    expect(restored.site.pages[0]!.sections[0]!.style).toMatchObject(style);
  });
  it('requires the legacy mode read only for projects without a stored mode', () => {
    const unavailable = () => { throw new DOMException('Legacy settings unavailable', 'SecurityError'); };
    expect(() => readStoredProject(serializeSite(site), site.id, unavailable)).toThrow('Legacy settings unavailable');
    const record = writeProjectRecord(readProjectState(site, 'pro'));
    expect(readStoredProject(record, site.id, unavailable).mode).toBe('pro');
  });
  it('preserves main and legacy snapshots in .baddyy.json and omits them from deployable ZIPs', async () => {
    const content = { name: 'Legacy example', color: '#1A5CFF', language: 'en', blocks: [
      { title: 'Hello', body: 'Welcome to our site.', kind: 'hero' },
    ] };
    const transfer = {
      format: 'webstudio-baddyy/project', version: 1, source: 'legacy', content,
      snapshots: { legacy: { data: { name: content.name, secs: [], privateMedia: 'legacy-only' }, projection: content } },
    };
    const result = readProjectTransfer(transfer);
    if (!result.ok) throw new Error(JSON.stringify(result.issues));
    const roundTrip = JSON.parse(new TextDecoder().decode(buildProjectTransfer(result.site).bytes));
    expect(roundTrip.snapshots.legacy.data).toEqual(transfer.snapshots.legacy.data);
    expect(roundTrip.snapshots.main.data.pages[0].sections[0].props.heading.en).toBe('Hello');
    const reopened = readProjectTransfer(roundTrip);
    if (!reopened.ok) throw new Error(JSON.stringify(reopened.issues));
    expect(reopened.site.pages).toEqual(result.site.pages);
    const { zip } = exportZip(reopened.site, 'html', opts);
    expect(JSON.parse(await readProjectArchive(zip))).not.toHaveProperty('portableTransfer');
  });

});
