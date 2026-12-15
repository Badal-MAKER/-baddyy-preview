// Смоук однофайловых шаблонов (недвижимость: UrbanKey, FORMA PROPERTY, SOLA; мероприятия: SOLSTICE // PULSE;
// магазин: VELA // NILA; агентство: MONO // VOLT): одна страница, фото — локальные WebP (у VELA // NILA — JPEG из пакета), шрифты встроены (без внешних запросов), русская и английская версии,
// заявка подключена к Lead contract v1 только в экспорте.
import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportSite } from '../src/export';
import '../src/catalogue';
import { ESTATE_IDS, ESTATES, type EstateSpec } from '../src/catalogue/estates/specs';

const template = (id: string) => TEMPLATES.find((t) => t.id === id)!;
const CATEGORY: Record<string, string> = { 'solstice-pulse': 'events', 'vela-nila': 'ecommerce', 'mono-volt': 'agency', 'azulejo-mar': 'horeca', koji: 'horeca', arcline: 'b2b', 'aurelia-medical': 'medical' };
const PHOTOS: Record<string, number> = { 'solstice-pulse': 6, 'vela-nila': 4, 'mono-volt': 6, 'azulejo-mar': 10, koji: 10, arcline: 10, 'aurelia-medical': 6 };

describe.each(ESTATE_IDS.map((id) => [id] as const))('%s', (id) => {
  const spec: EstateSpec = ESTATES[id];
  const cover = `/assets/img/${id}-${spec.photos?.cover ?? 'cover'}.${spec.photos?.ext ?? 'webp'}`;
  const site = template(id).build({ locales: ['ru', 'en'] });
  const page = site.pages[0]!;

  it('каталог: категория из спецификации, форма заявки из контракта', () => {
    expect(template(id).category).toBe(CATEGORY[id] ?? 'realestate');
    expect(template(id).lead?.formId).toBe(spec.form.id);
    expect(site.forms?.map((f) => f.id)).toEqual([spec.form.id]);
  });

  it('build: одна страница, hero с собственным вариантом, без шапки и подвала, все фото', () => {
    expect(site.pages).toHaveLength(1);
    expect(page.sections[0]?.variant).toBe(id);
    expect(site.layout.header).toBeNull();
    expect(site.layout.footer).toBeNull();
    expect(site.assets.filter((a) => a.path.startsWith(`/assets/img/${id}-`))).toHaveLength(PHOTOS[id] ?? 3);
    expect(site.seo.ogImage).toBe(cover);
    expect(site.assets.find((a) => a.path === cover)?.mime).toBe(spec.photos?.ext === 'jpg' ? 'image/jpeg' : 'image/webp');
  });

  it('render: язык страницы, локальные фото, без внешних шрифтов и CDN', () => {
    const en = renderDocument(site, page, { target: 'html', locale: 'en' });
    const ru = renderDocument(site, page, { target: 'html', locale: 'ru' });
    for (const html of [en, ru]) {
      expect(html).toContain(cover);
      expect(html).not.toMatch(/fonts\.(googleapis|gstatic)|cdn\.|unpkg\.com|data-lead-slot|baddyy/);
    }
    expect(en).toContain('lang="en"');
    expect(ru).toContain('lang="ru"');
    expect(ru).toMatch(/Отправить|Записаться|Запросить|Начать разговор|Заказать билеты|к оформлению|Забронировать/);
  });

  it('export php: форма помечена data-lead, поля формы совпадают с контрактом', () => {
    const files = exportSite(site, 'php', { badge: false, admin: false }).files;
    for (const path of ['index.php', 'en/index.php']) {
      const html = String(files.get(path));
      const form = html.match(new RegExp(`<form\\b[^>]*data-lead="${spec.form.id}"[^>]*>`));
      expect(form?.[0], path).toContain('data-lead-action="/api/form.php"');
      // Each sendLead(f, {…}) call sends only contract fields; together the calls cover all of them.
      const sent = [...html.matchAll(/sendLead\(f,\{(.+?)\},/g)].map((m) => [...m[1]!.matchAll(/(?:^|,)(\w+)(?=:|,|$)/g)].map((k) => k[1]!));
      const names = spec.form.fields.map(([name]) => name);
      expect(sent.length, path).toBeGreaterThan(0);
      for (const keys of sent) expect(names, path).toEqual(expect.arrayContaining(keys));
      expect([...new Set(sent.flat())].sort(), path).toEqual([...names].sort());
    }
  });

  it('предпросмотр редактора: заявка без адреса отправки', () => {
    const preview = renderDocument(site, page, { target: 'preview', locale: 'ru' });
    expect(preview).not.toContain('data-lead=');
  });
});
