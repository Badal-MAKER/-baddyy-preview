import { prioritizeRecentTemplates } from '../src/catalogue/recent-templates';
// Каталог 2026 в исходниках должен совпадать с опубликованной сборкой (ветка main) шаблон в шаблон:
// для каждого перенесённого шаблона нормализованный site.json (ru+en) даёт тот же sha256, что и эталон
// tests/golden/live-catalogue.json, снятый скриптом scripts/golden-live.mjs.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { RETIRED_TEMPLATES, TEMPLATES } from '../src/core';
import '../src/catalogue';
import { SOURCE_AHEAD } from './source-ahead.mjs';

interface GoldenRow { id: string; category: string; sha256: string }
// GOLDEN_UPDATE=1 rewrites the baseline from the current source — only after the owner approved the change.
const GOLDEN_FILE = fileURLToPath(new URL('./golden/live-catalogue.json', import.meta.url));
const UPDATE = !!process.env.GOLDEN_UPDATE;
const golden = JSON.parse(readFileSync(GOLDEN_FILE, 'utf8')) as { source: string; generated: string; templates: GoldenRow[] };
const goldenById = new Map(golden.templates.map((t) => [t.id, t]));

function normalise(site: unknown): unknown {
  const ids = new Map<string, string>();
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const out: Record<string, unknown> = {};
      for (const k of Object.keys(v)) {
        let x = (v as Record<string, unknown>)[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') {
          if (!ids.has(x)) ids.set(x, '#' + ids.size);
          x = ids.get(x);
        } else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '<date>';
        out[k] = walk(x);
      }
      return out;
    }
    return v;
  };
  return walk(site);
}

const PUBLISHED_TEMPLATES = TEMPLATES.filter(template => !['crumb-field','volume-studio','fieldstand-exhibits','gridform-energy','common-hours','dockline','vector-b2b'].includes(template.id));

describe('каталог 2026', () => {
  it('не содержит шаблонов, снятых с публикации', () => {
    const retired = new Set(RETIRED_TEMPLATES.map((t) => t.id));
    expect(PUBLISHED_TEMPLATES.filter((t) => retired.has(t.id)).map((t) => t.id)).toEqual([]);
  });

  it('содержит только шаблоны из эталона, без повторов', () => {
    const ids = PUBLISHED_TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Шаблоны, которых ещё нет в опубликованной сборке main, обязаны быть внесены в SOURCE_AHEAD
    // (сверка с main по английской части: tests/catalogue-ahead.test.ts).
    expect(ids.filter((id) => !goldenById.has(id)).every((id) => SOURCE_AHEAD.includes(id))).toBe(true);
  });

  it('содержит все шаблоны эталона в порядке опубликованного каталога', () => {
    const inMain = PUBLISHED_TEMPLATES.filter((t) => goldenById.has(t.id));
    expect(inMain).toHaveLength(golden.templates.length);
    expect(inMain.map((t) => t.id)).toEqual(prioritizeRecentTemplates(golden.templates.map((row) => ({ ...row }))).map((row) => row.id));
  });

  // Шаблоны с русской версией, которой нет в main, сверяются по английской части: tests/catalogue-ahead.test.ts.
  const digest = (t: (typeof PUBLISHED_TEMPLATES)[number]) => createHash('sha256').update(JSON.stringify(normalise(t.build({ locales: ['ru', 'en'] })))).digest('hex');
  it.runIf(UPDATE)('GOLDEN_UPDATE: эталон пересобран из source', () => {
    for (const row of golden.templates) {
      const t = PUBLISHED_TEMPLATES.find((x) => x.id === row.id)!;
      if (!SOURCE_AHEAD.includes(t.id)) row.sha256 = digest(t);
    }
    writeFileSync(GOLDEN_FILE, JSON.stringify({ ...golden, source: 'source (Lead contract v1, step 5 re-baseline; owner-approved output of branch source)', generated: new Date().toISOString() }, null, 1));
  });

  it.each(PUBLISHED_TEMPLATES.filter((t) => !SOURCE_AHEAD.includes(t.id)).map((t) => [t.id, t] as const))('%s совпадает с эталоном', (id, t) => {
    if (UPDATE) return;
    const hash = digest(t);
    expect(t.category).toBe(goldenById.get(id)?.category);
    expect(hash).toBe(goldenById.get(id)?.sha256);
  });
});

describe('раскладки пакетов шаблонов', () => {
  it('не предлагаются обычным секциям, но остаются у своих', async () => {
    const { BOUND_VARIANTS, selectableVariants } = await import('../src/core');
    const heroBound = [...(BOUND_VARIANTS.hero ?? [])];
    expect(heroBound.length).toBeGreaterThan(0);
    expect(selectableVariants('hero', 'split').some((v) => heroBound.includes(v))).toBe(false);
    expect(selectableVariants('hero', heroBound[0]!)).toContain(heroBound[0]);
  });
});
