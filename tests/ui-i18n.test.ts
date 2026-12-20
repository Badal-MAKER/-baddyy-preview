import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error — plain ESM helper shared with the tooling
import { uiFiles, uiStrings } from '../scripts/lib/ui-strings.mjs';
import { baseLang, detectLang, ensureUiLang, isUiLang, localize, pick, translate, UI_LANGS } from '../src/app/i18n';
import { UI_ID } from '../src/app/i18n-id';
import { UI_ZH } from '../src/app/i18n-zh';

const ROOT = new URL('..', import.meta.url).pathname;
const strings = uiStrings(ROOT) as Map<string, string>;
const slots = (s: string) => (s.match(/\{-?\}/g) ?? []).length;

describe('Stage 7.2 — editor interface in Indonesian and Chinese', () => {
  it.each([['id', UI_ID], ['zh', UI_ZH]] as const)('%s: every interface string is translated, nothing stale, values kept', (_lang, dict) => {
    expect(strings.size).toBeGreaterThan(900);
    const missing = [...strings].filter(([en]) => !(en in dict)).map(([en, file]) => `${file}: ${en}`);
    expect(missing).toEqual([]);
    expect(Object.keys(dict).filter((en) => !strings.has(en))).toEqual([]);
    for (const [en, to] of Object.entries(dict)) {
      expect(to.trim(), en).not.toBe('');
      expect(to, en).not.toMatch(/[А-Яа-яЁё]/);
      expect(slots(to), `${en} → ${to}`).toBe(slots(en));
    }
  });

  it('Chinese is Chinese: most strings use Han characters', () => {
    const han = Object.values(UI_ZH).filter((v) => /\p{Script=Han}/u.test(v)).length;
    expect(han / Object.keys(UI_ZH).length).toBeGreaterThan(0.9);
  });

  it('editor files have no ru/en text choice left outside the dictionary path', () => {
    const offenders: string[] = [];
    for (const file of uiFiles(ROOT) as string[]) {
      if (!/^src\/(app|workspace)\//.test(file)) continue;
      const src = readFileSync(ROOT + file, 'utf8');
      for (const m of src.matchAll(/=== 'ru'\s*\?\s*('[^']*'|`[^`]*`)/g)) if (/[A-Za-z]{3}/.test(m[1]!)) offenders.push(`${file}: ${m[0].slice(0, 80)}`);
      if (/\(lang === 'ru' \? r : e\)/.test(src)) offenders.push(`${file}: T() without pick`);
    }
    expect(offenders).toEqual([]);
  });

  it('translates exact strings, interpolations, dropped plural endings and translated values', async () => {
    expect(translate('id', 'Save')).toBe('Save'); // not loaded yet → English
    await ensureUiLang('id');
    await ensureUiLang('zh');
    expect(pick('id', 'Сохранить', 'Save')).toBe('Simpan');
    expect(pick('zh', 'Сохранить', 'Save')).toBe('保存');
    expect(pick('ru', 'Сохранить', 'Save')).toBe('Сохранить');
    expect(pick('en', 'Сохранить', 'Save')).toBe('Save');
    expect(translate('zh', 'Plan project limit: 3')).toBe('套餐项目上限：3');
    expect(translate('id', 'Grid positions: 2 columns. On phones columns stack.')).toBe('Posisi grid: 2 kolom. Di ponsel kolom ditumpuk.');
    expect(translate('id', 'Key for 1 month, paid on the website. Does not renew and never charges again; after it ends Free applies and your projects are kept.')).toMatch(/^Kunci untuk 1 bulan,/);
    expect(translate('zh', 'Something nobody translated')).toBe('Something nobody translated');
    const copy = localize('zh', { title: 'Project data', count: (n: number) => `Plan project limit: ${n}`, keep: 7 });
    expect([copy.title, copy.count(2), copy.keep]).toEqual(['项目数据', '套餐项目上限：2', 7]);
    expect(localize('ru', { a: 'Project data' }).a).toBe('Project data');
  });

  it('knows its languages and picks one from the browser', () => {
    expect(UI_LANGS).toEqual(['en', 'ru', 'id', 'zh']);
    expect([isUiLang('id'), isUiLang('zh'), isUiLang('de'), isUiLang(null)]).toEqual([true, true, false, false]);
    expect([baseLang('zh'), baseLang('ru'), baseLang('id')]).toEqual(['en', 'ru', 'en']);
    const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    const as = (language: string) => { Object.defineProperty(globalThis, 'navigator', { value: { language }, configurable: true }); return detectLang(); };
    try {
      expect([as('id-ID'), as('ms-MY'), as('zh-CN'), as('zh-TW'), as('uk-UA'), as('en-GB'), as('de-DE')]).toEqual(['id', 'id', 'zh', 'zh', 'ru', 'en', 'en']);
    } finally {
      if (nav) Object.defineProperty(globalThis, 'navigator', nav);
    }
  });
});
