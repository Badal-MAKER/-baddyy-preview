// Фабрика рантайма пакета b2b2026: по spec собирает build/register/addToNext для одного шаблона.
// Многостраничность: home (slug '') + внутренние страницы из spec.pages; рендерер переключается по ctx.page.slug.
import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type Collection, type PageDecl, type TemplateInfo } from '../../core';
import type { B2BSpec } from './types';
import { B2B_RATE } from './types';
import { makeB2BRenderer } from './render.js';
import browser from './browser.js?raw';
import leadClient from '../lead-client.js?raw';
import styles from './styles.css.txt?raw';

const script = leadClient + '\n;(() => {' + browser + '\n})();';

/** Собрать рантайм одного B2B-шаблона. */
export function makeB2BRuntime(spec: B2BSpec, photoData?: Record<string, string>) {
  const VARIANT = spec.id;
  const css = styles + (spec.extraCss ? '\n' + spec.extraCss : '');

  const buildB2X: TemplateInfo['build'] = (options) => {
    const first = options?.locales?.[0] === 'ru' ? 'ru' : 'en';
    const site = buildTemplate(L => {
      const collections: Collection[] = [];

      const serviceSec = [...spec.home, ...Object.values(spec.pages).flatMap(pg => pg.sections)].find(s => s.kind === 'services');
      if (serviceSec && serviceSec.kind === 'services') {
        collections.push({
          id: 'services', kind: 'generic', label: L('Services', 'Услуги'),
          fields: [
            { key: 'title', label: L('Title', 'Название'), type: 'text', localized: true, required: false },
            { key: 'summary', label: L('Description', 'Описание'), type: 'text', localized: true, required: false },
            { key: 'icon', label: L('Icon (emoji)', 'Иконка (эмодзи)'), type: 'text', localized: false, required: false },
            { key: 'tags', label: L('Tags (| separated)', 'Теги (через |)'), type: 'text', localized: true, required: false },
            { key: 'price', label: L('Price, RUB', 'Цена, ₽'), type: 'number', localized: false, required: false },
            ...(serviceSec.rows.some(r => r.photo) ? [{ key: 'photo', label: L('Photo key', 'Ключ фото'), type: 'text' as const, localized: false, required: false }] : []),
          ],
          items: serviceSec.rows.map((row, i) => ({
            id: 'service-' + (i + 1), slug: 'service-' + (i + 1), draft: false,
            data: {
              title: L(row.title[0], row.title[1]), summary: L(row.summary[0], row.summary[1]),
              icon: row.icon, tags: L(row.tags[0], row.tags[1]), price: row.price,
              ...(row.photo ? { photo: row.photo } : {}),
            },
          })),
        });
      }

      const casesSec = [...spec.home, ...Object.values(spec.pages).flatMap(pg => pg.sections)].find(s => s.kind === 'cases');
      if (casesSec && casesSec.kind === 'cases') {
        collections.push({
          id: 'cases', kind: 'generic', label: L('Case studies', 'Кейсы'),
          fields: [
            { key: 'cat', label: L('Filter key', 'Ключ фильтра'), type: 'text', localized: false, required: false },
            { key: 'catLabel', label: L('Category label', 'Подпись категории'), type: 'text', localized: true, required: false },
            { key: 'metric', label: L('Metric badge', 'Бейдж метрики'), type: 'text', localized: true, required: false },
            { key: 'title', label: L('Title', 'Название'), type: 'text', localized: true, required: false },
            { key: 'summary', label: L('Summary', 'Описание'), type: 'text', localized: true, required: false },
            ...(casesSec.rows.some(r => r.photo) ? [{ key: 'photo', label: L('Photo key', 'Ключ фото'), type: 'text' as const, localized: false, required: false }] : []),
          ],
          items: casesSec.rows.map((row, i) => ({
            id: 'case-' + (i + 1), slug: 'case-' + (i + 1), draft: false,
            data: {
              cat: row.cat, catLabel: L(row.catLabel[0], row.catLabel[1]), metric: L(row.metric[0], row.metric[1]),
              title: L(row.title[0], row.title[1]), summary: L(row.summary[0], row.summary[1]),
              ...(row.photo ? { photo: row.photo } : {}),
            },
          })),
        });
      }

      const calcSec = [...spec.home, ...Object.values(spec.pages).flatMap(pg => pg.sections)].find(s => s.kind === 'calc');
      if (calcSec && calcSec.kind === 'calc') {
        collections.push({
          id: 'calc-modules', kind: 'generic', label: L('Calculator modules', 'Модули калькулятора'),
          fields: [
            { key: 'icon', label: L('Icon (emoji)', 'Иконка (эмодзи)'), type: 'text', localized: false, required: false },
            { key: 'title', label: L('Title', 'Название'), type: 'text', localized: true, required: false },
            { key: 'note', label: L('Note', 'Примечание'), type: 'text', localized: true, required: false },
            { key: 'price', label: L('Price, RUB', 'Цена, ₽'), type: 'number', localized: false, required: false },
          ],
          items: calcSec.modules.map((row, i) => ({
            id: 'module-' + (i + 1), slug: 'module-' + (i + 1), draft: false,
            data: { icon: row.icon, title: L(row.title[0], row.title[1]), note: L(row.note[0], row.note[1]), price: row.price },
          })),
        });
        collections.push({
          id: 'calc-pace', kind: 'generic', label: L('Launch pace', 'Темп запуска'),
          fields: [
            { key: 'mult', label: L('Price multiplier', 'Множитель цены'), type: 'number', localized: false, required: false },
            { key: 'label', label: L('Label', 'Подпись'), type: 'text', localized: true, required: false },
            { key: 'days', label: L('Timeline', 'Срок'), type: 'text', localized: true, required: false },
          ],
          items: calcSec.pace.map((row, i) => ({
            id: 'pace-' + (i + 1), slug: 'pace-' + (i + 1), draft: false,
            data: { mult: row.mult, label: L(row.label[0], row.label[1]), days: L(row.days[0], row.days[1]) },
          })),
        });
      }

      collections.push({
        id: 'trust', kind: 'generic', label: L('Trusted-by logos', 'Логотипы доверия'),
        fields: [{ key: 'title', label: L('Name', 'Название'), type: 'text', localized: true, required: false }],
        items: spec.trust.logos.map((row, i) => ({
          id: 'logo-' + (i + 1), slug: 'logo-' + (i + 1), draft: false,
          data: { title: L(row[0], row[1]) },
        })),
      });

      const homeProps: Record<string, unknown> = {
        page: '',
        pill: L(spec.hero.pill[0], spec.hero.pill[1]),
        heading: L(spec.hero.h1a[0], spec.hero.h1a[1]),
        gradientHeading: L(spec.hero.h1b[0], spec.hero.h1b[1]),
        subheading: L(spec.hero.sub[0], spec.hero.sub[1]),
        kpiCaption: L(spec.hero.kpi.caption[0], spec.hero.kpi.caption[1]),
        kpiValue: L(spec.hero.kpi.value[0], spec.hero.kpi.value[1]),
        kpiTag: L(spec.hero.kpi.tag[0], spec.hero.kpi.tag[1]),
        trustLabel: L(spec.trust.label[0], spec.trust.label[1]),
      };

      const pages: PageDecl[] = [
        {
          slug: '', title: [...spec.name] as [string, string], description: [...spec.description] as [string, string],
          sections: [['hero', { variant: VARIANT, props: homeProps }]],
        },
        ...Object.entries(spec.pages).map(([slug, pg]): PageDecl => ({
          slug, title: [...pg.title] as [string, string], description: [...pg.sub] as [string, string],
          sections: [['hero', { variant: VARIANT, props: { page: slug } }]],
        })),
      ];

      return {
        id: spec.id,
        name: spec.name[0],
        preset: 'paper',
        noHeader: true,
        org: { email: '', phone: '' },
        nav: spec.nav.map(item => [item.href, item.label[0], item.label[1]]),
        forms: [{
          id: 'brief', endpoint: '', notifyEmail: '',
          submitLabel: L(spec.cta.submit[0], spec.cta.submit[1]),
          successMessage: L(spec.cta.success[0], spec.cta.success[1]),
          fields: [
            { name: 'name', type: 'text' as const, label: L('Name', 'Имя'), required: true, maxLength: 120 },
            { name: 'contact', type: 'text' as const, label: L('Work email or phone', 'Рабочий email или телефон'), required: true, maxLength: 160 },
            { name: 'summary', type: 'text' as const, label: L('Task or estimate', 'Задача или расчёт'), required: false, maxLength: 400 },
          ],
        }],
        themePatch: {
          colors: {
            background: spec.palette.background, surface: spec.palette.surface, text: spec.palette.text,
            primary: spec.palette.primary, accent: spec.palette.accent, secondary: spec.palette.surface, muted: spec.palette.muted,
          },
        },
        pages,
        collections,
      };
    }, { ...options, locales: [first, first === 'ru' ? 'en' : 'ru'] });
    site.layout.footer = null;
    if (photoData) {
      for (const key of Object.keys(spec.photos ?? {})) {
        const data = photoData[key];
        if (data) site.assets.push({ path: '/assets/img/' + spec.id + '-' + key + '.webp', mime: 'image/webp', data });
      }
      if (spec.heroPhoto) site.seo.ogImage = '/assets/img/' + spec.id + '-' + spec.heroPhoto + '.webp';
    }
    return site;
  };

  function registerB2XTemplates() {
    if (SECTIONS.hero.variants.includes(VARIANT)) return;
    const previous = RENDERERS.hero;
    const render = makeB2BRenderer(h, raw, css, script, spec, B2B_RATE);
    RENDERERS.hero = (section, ctx) => section.variant === VARIANT ? render(section, ctx) : previous(section, ctx);
    SECTIONS.hero.variants.splice(1, 0, VARIANT);
    SECTIONS.hero.fields.push(
      { key: 'page', label: { en: 'Page slug (engine)', ru: 'Slug страницы (движок)' }, kind: 'text', variants: [VARIANT] },
      { key: 'pill', label: { en: 'Hero pill badge', ru: 'Бейдж над заголовком' }, kind: 'text', variants: [VARIANT] },
      { key: 'gradientHeading', label: { en: 'Gradient part of the headline', ru: 'Градиентная часть заголовка' }, kind: 'text', variants: [VARIANT] },
      { key: 'kpiCaption', label: { en: 'KPI card caption', ru: 'Подпись KPI-карточки' }, kind: 'text', variants: [VARIANT] },
      { key: 'kpiValue', label: { en: 'KPI card value', ru: 'Значение KPI-карточки' }, kind: 'text', variants: [VARIANT] },
      { key: 'kpiTag', label: { en: 'KPI card tag', ru: 'Тег KPI-карточки' }, kind: 'text', variants: [VARIANT] },
      { key: 'trustLabel', label: { en: 'Trust strip label', ru: 'Подпись ленты доверия' }, kind: 'text', variants: [VARIANT] },
    );
    BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), VARIANT]);
  }

  const pascalId = spec.id.replace(/(^|-)(\w)/g, (_m, _d, c: string) => c.toUpperCase());

  function addB2BRendererToNext(files: Map<string, string | Uint8Array>) {
    const key = 'lib/core/sections/library.ts';
    const source = files.get(key);
    const hook = '  if (s.hidden) return null;';
    if (typeof source !== 'string' || !source.includes(hook)) throw new Error('Next renderer insertion point not found');
    if (!source.includes('renderB2B2026Template')) {
      files.set(key, "import { render" + pascalId + "Template } from './" + spec.id + ".mjs';\n" +
        source.replace(hook, hook + '\n  if (s.type === "hero" && s.variant === "' + VARIANT + '") return render' + pascalId + 'Template(s,ctx); // renderB2B2026Template'));
    }
    files.set('lib/core/sections/' + spec.id + '.mjs', "import { h, raw } from '../render/vnode';\nexport const render" + pascalId + "Template = (" + makeB2BRenderer.toString() + ")(h, raw, '', '', " + JSON.stringify(spec) + ", " + B2B_RATE + ");\n");
    files.set('lib/core/sections/' + spec.id + '.d.mts', "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function render" + pascalId + "Template(s: Section, ctx: RenderCtx): VNode;\n");
    const gcss = files.get('app/globals.css');
    const js = files.get('public/site.js');
    if (typeof gcss !== 'string' || !gcss.includes('b2b-tier')) files.set('app/globals.css', (typeof gcss === 'string' ? gcss : '') + '\n' + css);
    if (typeof js !== 'string' || !js.includes('data-b2b-burger')) files.set('public/site.js', (typeof js === 'string' ? js : '') + '\n;' + script);
  }

  return { buildB2X, registerB2XTemplates, addB2BRendererToNext };
}
