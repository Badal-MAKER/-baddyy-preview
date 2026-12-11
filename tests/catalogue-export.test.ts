import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';
import { SOURCE_AHEAD } from './source-ahead.mjs';
import { prepareExportFiles, type ExportTarget } from '../src/export';

const targets = ['html', 'php', 'next', 'php-update'] as const;
type Target = typeof targets[number];
type Digest = {files: number; sha256: string};
// Golden baseline = approved output of branch source (re-baselined in Lead contract v1, step 5).
// GOLDEN_UPDATE=1 rewrites it from the current source — only after the owner approved the change.
const GOLDEN_FILE = fileURLToPath(new URL('./golden/live-export.json', import.meta.url));
const UPDATE = !!process.env.GOLDEN_UPDATE;
const golden = JSON.parse(readFileSync(GOLDEN_FILE, 'utf8')) as {
  source: string;
  count: number;
  templates: {id: string; exports: Record<Target, Digest>}[];
};
const hash = (value: string | Uint8Array) => createHash('sha256').update(value).digest('hex');

function normalise(site: unknown): Site {
  const ids = new Map<string, string>();
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const o: Record<string, unknown> = {};
      for (const k of Object.keys(v)) {
        let x = (v as Record<string, unknown>)[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') {
          if (!ids.has(x)) ids.set(x, 'n' + ids.size);
          x = ids.get(x);
        } else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '2026-01-01T00:00:00.000Z';
        o[k] = walk(x);
      }
      return o;
    }
    return v;
  };
  return walk(site) as Site;
}

const PUBLISHED_TEMPLATES = TEMPLATES.filter(template => !['crumb-field','volume-studio','fieldstand-exhibits','gridform-energy','common-hours','dockline','vector-b2b','b2b-vutal'].includes(template.id));

describe('ZIP exports against the published catalogue', () => {
  it('compares all four file sets for each published template', () => {
    // Шаблоны из SOURCE_AHEAD, которых ещё нет в опубликованной сборке main, сверяются отдельно (tests/catalogue-ahead.test.ts).
    const inMain = PUBLISHED_TEMPLATES.filter((t) => golden.templates.some((row) => row.id === t.id));
    expect(inMain.map(t => t.id)).toEqual(golden.templates.map(t => t.id));
    expect(inMain).toHaveLength(golden.count);
    const mismatches: string[] = [];
    const dump = process.env.EXPORT_DUMP;
    if (dump) mkdirSync(dump, {recursive:true});
    for (const [index, template] of inMain.entries()) {
      // Шаблоны с русской версией, которой нет в main, сверяются по английской части: tests/catalogue-ahead.test.ts.
      if (SOURCE_AHEAD.includes(template.id)) continue;
      const site = normalise(template.build({locales:['ru','en']}));
      const details: Partial<Record<Target,[string,string][]>> = {};
      for (const kind of targets) {
        const update = kind === 'php-update';
        const target: ExportTarget = update ? 'php' : kind;
        const result = prepareExportFiles(site,target,{
          badge:false,admin:target !== 'html',random:n => '0'.repeat(n*2),
        },{language:'en',qaErrors:0,update});
        const files = [...result.files].sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0)
          .map(([path, content]): [string,string] => [path,hash(content)]);
        const found = {files:files.length,sha256:hash(files.map(([p,h])=>`${p}\0${h}\n`).join(''))};
        if (UPDATE) golden.templates[index]!.exports[kind] = found;
        const expected = golden.templates[index]!.exports[kind];
        if (found.files !== expected.files || found.sha256 !== expected.sha256) mismatches.push(`${template.id}/${kind}: ${found.files} files, ${expected.files} expected`);
        if (dump) details[kind] = files;
      }
      if (dump) writeFileSync(join(dump,template.id+'.json'),JSON.stringify(details));
    }
    if (UPDATE) writeFileSync(GOLDEN_FILE, JSON.stringify({ ...golden, source: 'source (Lead contract v1, step 5 re-baseline; owner-approved output of branch source)' }, null, 1));
    const totals = Object.fromEntries(targets.map(kind => [kind, mismatches.filter(item=>item.includes('/'+kind+':')).length]));
    expect(totals,mismatches.slice(0,12).join('\n')).toEqual({html:0,php:0,next:0,'php-update':0});
  },60000);
});
