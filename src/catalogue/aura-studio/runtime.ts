import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type Collection, type CollectionField, type TemplateInfo } from '../../core';
import { AURA_AVG_CHECK, AURA_FORM_ID, AURA_MIN_CLIENTS, AURA_RATE, caseRows, calcModules, calcPace, serviceRows, spec } from './content';
import { makeAuraRenderer } from './render.js';
import { photos } from './aura-photos.js';
import browser from './browser.js?raw';
import leadClient from '../lead-client.js?raw';
import styles from './styles.css.txt?raw';

const script = leadClient + '\n;(() => {' + browser + '\n})();';

const AURA_VARIANT = 'aura-studio';
const image = (key: string, alt: [string, string]) => ({ src: '/assets/img/aura-studio-' + key + '.webp', alt: { en: alt[0], ru: alt[1] }, width: 800, height: 600 });

export function buildAura(options?: Parameters<TemplateInfo['build']>[0]) {
  const first = options?.locales?.[0] === 'ru' ? 'ru' : 'en';
  const site = buildTemplate(L => {
    const field = (key: string, en: string, ru: string, type: CollectionField['type'], localized = false): CollectionField =>
      ({ key, label: L(en, ru), type, localized, required: false });
    const localized = (key: string, en: string, ru: string) => field(key, en, ru, 'text', true);
    const number = (key: string, en: string, ru: string) => field(key, en, ru, 'number');

    const collections: Collection[] = [
      {
        id: 'services', kind: 'generic', label: L('Services', 'Услуги'),
        fields: [
          localized('title', 'Title', 'Название'), localized('summary', 'Description', 'Описание'),
          field('icon', 'Icon (emoji)', 'Иконка (эмодзи)', 'text'),
          field('tags', 'Tags (| separated)', 'Теги (через |)', 'text'),
          number('price', 'Price, RUB', 'Цена, ₽'),
        ],
        items: serviceRows.map((row, i) => ({
          id: 'service-' + (i + 1), slug: 'service-' + (i + 1), draft: false,
          data: {
            title: L(row.title[0], row.title[1]), summary: L(row.summary[0], row.summary[1]),
            icon: row.icon, tags: row.tags[0], price: row.price,
          },
        })),
      },
      {
        id: 'cases', kind: 'generic', label: L('Case studies', 'Кейсы'),
        fields: [
          field('cat', 'Filter key (web|brand)', 'Ключ фильтра (web|brand)', 'text'),
          localized('catLabel', 'Category label', 'Подпись категории'),
          localized('roi', 'ROI badge', 'Бейдж ROI'),
          localized('title', 'Title', 'Название'), localized('summary', 'Summary', 'Описание'),
          field('image', 'Photo', 'Фото', 'image'),
        ],
        items: caseRows.map((row, i) => ({
          id: 'case-' + (i + 1), slug: row.cat, draft: false,
          data: {
            cat: row.cat, catLabel: L(row.catLabel[0], row.catLabel[1]), roi: L(row.roi[0], row.roi[1]),
            title: L(row.title[0], row.title[1]), summary: L(row.summary[0], row.summary[1]),
            image: image(row.image, spec.mediaAlts[row.image]!.alt),
          },
        })),
      },
      {
        id: 'calc-modules', kind: 'generic', label: L('Calculator modules', 'Модули калькулятора'),
        fields: [
          field('icon', 'Icon (emoji)', 'Иконка (эмодзи)', 'text'),
          localized('title', 'Title', 'Название'), localized('note', 'Note', 'Примечание'),
          number('price', 'Price, RUB', 'Цена, ₽'),
        ],
        items: calcModules.map((row, i) => ({
          id: 'module-' + (i + 1), slug: 'module-' + (i + 1), draft: false,
          data: {
            icon: row.icon, title: L(row.title[0], row.title[1]), note: L(row.note[0], row.note[1]), price: row.price,
          },
        })),
      },
      {
        id: 'calc-pace', kind: 'generic', label: L('Launch pace', 'Темп запуска'),
        fields: [
          number('mult', 'Price multiplier', 'Множитель цены'),
          localized('label', 'Label', 'Подпись'), localized('days', 'Timeline', 'Срок'),
        ],
        items: calcPace.map((row, i) => ({
          id: 'pace-' + (i + 1), slug: 'pace-' + (i + 1), draft: false,
          data: { mult: row.mult, label: L(row.label[0], row.label[1]), days: L(row.days[0], row.days[1]) },
        })),
      },
      {
        id: 'calc-settings', kind: 'generic', label: L('Calculator settings', 'Настройки калькулятора'),
        fields: [number('avgCheck', 'Average check, RUB', 'Средний чек, ₽'), number('minClients', 'Minimum clients in forecast', 'Минимум клиентов в прогнозе')],
        items: [{ id: 'defaults', slug: 'defaults', draft: false, data: { avgCheck: AURA_AVG_CHECK, minClients: AURA_MIN_CLIENTS } }],
      },
      {
        id: 'trust', kind: 'generic', label: L('Trusted-by logos', 'Логотипы доверия'),
        fields: [localized('title', 'Name', 'Название')],
        items: spec.trust.logos.map((row, i) => ({
          id: 'logo-' + (i + 1), slug: 'logo-' + (i + 1), draft: false,
          data: { title: L(row[0], row[1]) },
        })),
      },
      {
        id: 'media', kind: 'generic', label: L('Studio photos', 'Фото студии'),
        fields: [field('image', 'Photo', 'Фото', 'image'), localized('caption', 'Caption', 'Подпись')],
        items: (['team', 'process'] as const).map((slot) => ({
          id: slot, slug: slot, draft: false,
          data: {
            image: image(slot, spec.mediaAlts[slot]!.alt),
            caption: L(spec.mediaAlts[slot]!.caption[0], spec.mediaAlts[slot]!.caption[1]),
          },
        })),
      },
    ];

    const heroMetrics = spec.hero.metrics.map((m, i) => ({
      value: L(m.value[0], m.value[1]), label: L(m.label[0], m.label[1]), id: 'metric-' + (i + 1),
    }));

    return {
      id: 'aura-studio',
      name: 'AURA STUDIO',
      preset: 'paper',
      noHeader: true,
      org: { email: '', phone: '' },
      nav: spec.nav.map(item => [item.href, item.label[0], item.label[1]]),
      forms: [{
        id: AURA_FORM_ID, endpoint: '', notifyEmail: '',
        submitLabel: L(spec.brief.submit[0], spec.brief.submit[1]),
        successMessage: L(spec.brief.success[0], spec.brief.success[1]),
        fields: [
          { name: 'name', type: 'text' as const, label: L('Name', 'Имя'), required: true, maxLength: 120 },
          { name: 'contact', type: 'text' as const, label: L('Telegram or phone', 'Telegram или телефон'), required: true, maxLength: 160 },
          { name: 'summary', type: 'text' as const, label: L('Task or calculator total', 'Задача или сумма калькулятора'), required: false, maxLength: 400 },
        ],
      }],
      themePatch: { colors: { background: '#F6F8FE', surface: '#FFFFFF', text: '#0A0E27', primary: '#4F46E5', accent: '#10B981', secondary: '#EEF2FF', muted: '#5A6478' } },
      pages: [{
        slug: '', title: [...spec.name], description: [...spec.description],
        sections: [['hero', {
          variant: AURA_VARIANT,
          props: {
            heading: L(spec.hero.h1a[0], spec.hero.h1a[1]),
            gradientHeading: L(spec.hero.h1b[0], spec.hero.h1b[1]),
            subheading: L(spec.hero.sub[0], spec.hero.sub[1]),
            pill: L(spec.hero.pill[0], spec.hero.pill[1]),
            kpiCaption: L(spec.hero.kpiCaption[0], spec.hero.kpiCaption[1]),
            kpiValue: L(spec.hero.kpiValue[0], spec.hero.kpiValue[1]),
            kpiTag: L(spec.hero.kpiTag[0], spec.hero.kpiTag[1]),
            image: image('hero', spec.mediaAlts.hero!.alt),
            metrics: heroMetrics,
          },
        }]],
      }],
      collections,
    };
  }, { ...options, locales: [first, first === 'ru' ? 'en' : 'ru'] });
  site.layout.footer = null;
  for (const [key, data] of Object.entries(photos))
    site.assets.push({ path: '/assets/img/aura-studio-' + key + '.webp', mime: 'image/webp', data });
  site.seo.ogImage = '/assets/img/aura-studio-hero.webp';
  return site;
}

export function registerAuraTemplates() {
  if (SECTIONS.hero.variants.includes(AURA_VARIANT)) return;
  const previous = RENDERERS.hero;
  const render = makeAuraRenderer(h, raw, styles, script, spec, AURA_RATE, AURA_AVG_CHECK, AURA_MIN_CLIENTS);
  RENDERERS.hero = (section, ctx) => section.variant === AURA_VARIANT ? render(section, ctx) : previous(section, ctx);
  SECTIONS.hero.variants.splice(1, 0, AURA_VARIANT);
  SECTIONS.hero.fields.push(
    { key: 'gradientHeading', label: { en: 'Gradient part of the headline', ru: 'Градиентная часть заголовка' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'pill', label: { en: 'Hero pill badge', ru: 'Бейдж над заголовком' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'kpiCaption', label: { en: 'KPI card caption', ru: 'Подпись KPI-карточки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'kpiValue', label: { en: 'KPI card value', ru: 'Значение KPI-карточки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'kpiTag', label: { en: 'KPI card tag', ru: 'Тег KPI-карточки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'metrics', label: { en: 'Hero metrics', ru: 'Метрики hero' }, kind: 'list', variants: [AURA_VARIANT], maxItems: 4, item: [{ key: 'value', label: { en: 'Value', ru: 'Значение' }, kind: 'text' }, { key: 'label', label: { en: 'Label', ru: 'Подпись' }, kind: 'text' }] },
    { key: 'trustLabel', label: { en: 'Trust strip label', ru: 'Подпись ленты доверия' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'servicesHeading', label: { en: 'Services heading', ru: 'Заголовок услуг' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'servicesIntro', label: { en: 'Services intro', ru: 'Подводка услуг' }, kind: 'textarea', variants: [AURA_VARIANT] },
    { key: 'casesHeading', label: { en: 'Cases heading', ru: 'Заголовок кейсов' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'filterAll', label: { en: 'Filter: all', ru: 'Фильтр: все' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'filterWeb', label: { en: 'Filter: web', ru: 'Фильтр: web' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'filterBrand', label: { en: 'Filter: brand', ru: 'Фильтр: бренд' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'calcHeading', label: { en: 'Calculator heading', ru: 'Заголовок калькулятора' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'calcIntro', label: { en: 'Calculator intro', ru: 'Подводка калькулятора' }, kind: 'textarea', variants: [AURA_VARIANT] },
    { key: 'paceLabel', label: { en: 'Pace label', ru: 'Подпись темпа' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'estimateLabel', label: { en: 'Estimate label', ru: 'Подпись сметы' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'timelineLabel', label: { en: 'Timeline label', ru: 'Подпись срока' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'roiIntro', label: { en: 'ROI intro', ru: 'Подводка окупаемости' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'calcRoiText', label: { en: 'ROI text ({check}, {n})', ru: 'Текст окупаемости ({check}, {n})' }, kind: 'textarea', variants: [AURA_VARIANT] },
    { key: 'calcCta', label: { en: 'Calculator CTA', ru: 'Кнопка калькулятора' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'studioHeading', label: { en: 'Studio heading', ru: 'Заголовок команды' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'studioIntro', label: { en: 'Studio intro', ru: 'Подводка команды' }, kind: 'textarea', variants: [AURA_VARIANT] },
    { key: 'briefHeading', label: { en: 'Brief heading', ru: 'Заголовок заявки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'briefText', label: { en: 'Brief text', ru: 'Текст заявки' }, kind: 'textarea', variants: [AURA_VARIANT] },
    { key: 'namePlaceholder', label: { en: 'Name placeholder', ru: 'Плейсхолдер имени' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'contactPlaceholder', label: { en: 'Contact placeholder', ru: 'Плейсхолдер контакта' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'summaryPlaceholder', label: { en: 'Summary placeholder', ru: 'Плейсхолдер задачи' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'submitLabel', label: { en: 'Submit label', ru: 'Кнопка отправки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'successText', label: { en: 'Success message', ru: 'Сообщение успеха' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'errorText', label: { en: 'Error message', ru: 'Сообщение ошибки' }, kind: 'text', variants: [AURA_VARIANT] },
    { key: 'footerNote', label: { en: 'Footer note', ru: 'Подпись футера' }, kind: 'text', variants: [AURA_VARIANT] },
  );
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), AURA_VARIANT]);
}

export function addAuraRendererToNext(files: Map<string, string | Uint8Array>) {
  const key = 'lib/core/sections/library.ts';
  const source = files.get(key);
  const hook = '  if (s.hidden) return null;';
  if (typeof source !== 'string' || !source.includes(hook)) throw new Error('Next renderer insertion point not found');
  files.set(key, "import { renderAuraTemplate } from './aura-studio.mjs';\n" +
    source.replace(hook, hook + '\n  if (s.type === "hero" && s.variant === "' + AURA_VARIANT + '") return renderAuraTemplate(s,ctx);'));
  files.set('lib/core/sections/aura-studio.mjs', "import { h, raw } from '../render/vnode';\nexport const renderAuraTemplate = (" + makeAuraRenderer.toString() + ")(h, raw, '', '', " + JSON.stringify(spec) + ", " + AURA_RATE + ", " + AURA_AVG_CHECK + ", " + AURA_MIN_CLIENTS + ");\n");
  files.set('lib/core/sections/aura-studio.d.mts', "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderAuraTemplate(s: Section, ctx: RenderCtx): VNode;\n");
  files.set('app/globals.css', String(files.get('app/globals.css')) + '\n' + styles);
  files.set('public/site.js', String(files.get('public/site.js')) + '\n;' + script);
}
