import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type RenderCtx, type Section, type Site, type VNode } from '../../../core';
import leadClient from '../../lead-client.js?raw';
import { mainPortThemeCss } from '../render';
import { ASSETS } from './assets';
import metadata from './metadata.json';
import siteHtml from './site.html?raw';

const ID = 'soiree-atelier' as const;
const SOIREE_COLORS = {
  background: '#FAF7F2',
  surface: '#FFFFFF',
  text: '#221A1D',
  muted: '#6E6266',
  primary: '#E86A58',
  secondary: '#5E8B7E',
  accent: '#D4A373',
};

interface SoireeField {
  id: string;
  key: string;
  kind: 'text' | 'image';
  label: { en: string; ru: string };
  initial: { en: string; ru: string } | { src: string; alt?: { en: string; ru: string } };
  file?: string;
}

const FIELDS = metadata.fields as SoireeField[];
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
const escapeAttr = (value: string) =>
  String(value).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch] ?? ch));

function soireeForms() {
  const L = (en: string, ru: string) => ({ en, ru });
  const field = (name: string, en: string, ru: string, type: 'text' | 'email' | 'textarea' = 'text', required = false, maxLength = 200) => ({
    name,
    type,
    label: L(en, ru),
    required,
    maxLength,
  });
  return [
    {
      id: 'soiree-request',
      fields: [
        field('name', 'Name', 'Имя', 'text', true, 120),
        field('email', 'Email', 'Эл. почта', 'email', true),
        field('notes', 'Details', 'Подробности', 'textarea', false, 4000),
        field('event', 'Event type', 'Тип мероприятия'),
        field('guests', 'Guests', 'Гости'),
        field('date', 'Requested date', 'Желаемая дата'),
        field('style', 'Decor style', 'Стиль'),
        field('estimate', 'Budget estimate', 'Оценка бюджета'),
      ],
      submitLabel: L('Request Consultation', 'Запросить консультацию'),
      successMessage: L('Your request has been sent.', 'Заявка отправлена.'),
      endpoint: '',
      notifyEmail: '',
    },
    {
      id: 'soiree-newsletter',
      fields: [field('email', 'Email', 'Эл. почта', 'email', true)],
      submitLabel: L('Subscribe', 'Подписаться'),
      successMessage: L('Your subscription request has been sent.', 'Заявка на подписку отправлена.'),
      endpoint: '',
      notifyEmail: '',
    },
  ];
}

function editorBridge(config: { section: string; editable: boolean; fields: { id: string; key: string; file?: string }[] }) {
  const root = document.getElementById('soiree-atelier');
  if (!root) return;
  window.addEventListener(
    'click',
    (event) => {
      const target = (event.target as Element | null)?.closest?.('a[href],button,input') as HTMLAnchorElement | HTMLButtonElement | HTMLInputElement | null;
      if (!target || !root.contains(target) || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = target.getAttribute('href');
      if (href?.startsWith('#/')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.hash = href;
      }
      if ('type' in target && target.type === 'submit' && 'form' in target && target.form) {
        event.preventDefault();
        if (target.form.reportValidity()) target.form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: target }));
      }
    },
    true,
  );
  if (!config.editable) return;
  const apply = () => {
    for (const f of config.fields) {
      const selector = f.file
        ? 'img[data-soiree-file$="' + f.file.split('/').pop() + '"]'
        : f.id === 'heroTitle'
          ? '[data-baddy-edit="hero-title"]'
          : '[data-i18n="' + f.id + '"]';
      for (const el of root.querySelectorAll(selector)) {
        (el as HTMLElement).dataset.wbField = config.section + '|' + f.key;
        (el as HTMLElement).dataset.wbSection = config.section;
      }
    }
  };
  let queued = false;
  let busy = false;
  const run = () => {
    queued = false;
    if (busy) return;
    busy = true;
    try {
      apply();
    } finally {
      busy = false;
    }
  };
  new MutationObserver(() => {
    if (!busy && !queued) {
      queued = true;
      queueMicrotask(run);
    }
  }).observe(root, { childList: true, subtree: true });
  run();
}

const SANDBOX_GUARD =
  "(function(){try{var s=window.localStorage;s&&s.getItem('__t');}catch(e){try{var m={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:function(k){return k in m?m[k]:null;},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];},clear:function(){m={};}}});}catch(_){}}try{var h=window.history;if(h&&h.replaceState){var r=h.replaceState.bind(h);h.replaceState=function(){try{return r.apply(h,arguments);}catch(_){}};}}catch(_){}})();";

const mappedAssets = ASSETS.map((a) => ({
  file: `images/${a.file}`,
  path: `/assets/${ID}/${a.file}`,
  mime: a.mime,
  data: a.data,
}));

const initialProps = Object.fromEntries(FIELDS.map((f) => [f.key, f.initial]));

export function register(): void {
  if (SECTIONS.hero.variants.includes(ID)) return;
  for (const f of FIELDS) {
    if (!SECTIONS.hero.fields.some((x) => x.key === f.key)) {
      SECTIONS.hero.fields.push({
        key: f.key,
        kind: f.kind,
        label: f.label,
        variants: [ID],
        max: 10000,
      });
    }
  }
  const css = siteHtml.match(/<style>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const source = siteHtml.match(/<script>([\s\S]*?)<\/script>/i)?.[1] ?? '';
  const body = (siteHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '').replace(/<script>[\s\S]*?<\/script>/gi, '');

  const previous = RENDERERS.hero;
  RENDERERS.hero = (section: Section, ctx: RenderCtx): VNode => {
    if (section.variant !== ID) return previous(section, ctx);
    const text: { en: Record<string, string>; ru: Record<string, string> } = { en: {}, ru: {} };
    for (const f of FIELDS.filter((x) => x.kind === 'text')) {
      const value = (section.props[f.key] ?? f.initial) as string | { en?: string; ru?: string };
      for (const lang of ['en', 'ru'] as const) {
        const rawVal = typeof value === 'string' ? value : value[lang] ?? value.en ?? '';
        text[lang][f.id] = String(rawVal).replace(/<[^>]*>/g, (tag) => (/^<\/?(?:br|span|em|strong)\s*\/?\s*>$/i.test(tag) ? tag : ''));
      }
    }
    const resolved = Object.fromEntries(
      mappedAssets.map((a) => {
        const f = FIELDS.find((x) => x.file === a.file);
        const value = (f ? section.props[f.key] ?? f.initial : null) as { src?: string } | null;
        return [a.file, ctx.asset(value?.src || a.path)];
      }),
    );
    const inline = Object.values(resolved).some((url) => String(url).startsWith('data:'));
    const resolve = (s: string) =>
      inline
        ? Object.keys(resolved).reduce((acc, file) => acc.split(`'${file}'`).join(`__soireeImg[${json(file)}]`), s)
        : Object.entries(resolved).reduce((acc, [file, url]) => acc.split(file).join(url), s);
    const photoMap = inline
      ? `var __soireeImg=${json(resolved)};document.querySelectorAll("#soiree-atelier img[data-soiree-file]").forEach(function(i){var u=__soireeImg[i.getAttribute("data-soiree-file")];if(u)i.src=u});\n`
      : '';
    const code = resolve(source)
      .replace(
        "const KEY='soiree-language'",
        `Object.assign(I18N.en,${json(text.en)});Object.assign(I18N.ru,${json(text.ru)});const KEY='soiree-language'`,
      )
      .replace(
        /lang=new URLSearchParams\(location\.search\)\.get\('lang'\)==='ru'\?'ru':safeGet\(KEY\)==='ru'\?'ru':'en'/,
        `lang=${json(ctx.locale === 'ru' ? 'ru' : 'en')}`,
      );
    const bridge = `;(${editorBridge.toString()})(${json({ section: section.id, editable: Boolean(ctx.editable), fields: FIELDS.map(({ id, key, file }) => ({ id, key, file })) })});`;
    const markup = body.replace(/src="(images\/[^"]+)"/g, (match, file: string) =>
      resolved[file]
        ? `src="${escapeAttr(inline ? 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==' : resolved[file]!)}"`
        : match,
    );
    const chunks: VNode[] = [];
    let end = 0;
    for (const match of markup.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)) {
      chunks.push(raw(markup.slice(end, match.index)));
      const formId = match[1]!.includes('booking-form') ? 'soiree-request' : 'soiree-newsletter';
      const binding = ctx.lead(formId);
      const attrs = Object.fromEntries([...match[1]!.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1]!, m[2]!]));
      chunks.push(h('form', { ...attrs, ...binding?.attrs }, ...(binding?.hidden ?? []), raw(match[2]!)));
      end = (match.index ?? 0) + match[0].length;
    }
    chunks.push(raw(markup.slice(end)));
    const themeCss = mainPortThemeCss(ID, ctx.site.theme, SOIREE_COLORS);
    return h(
      'div',
      { id: ID, 'data-wb-section': ctx.editable ? section.id : undefined },
      h('style', null, raw(css)),
      themeCss ? h('style', null, raw(themeCss)) : null,
      ...chunks,
      h('script', null, raw(`${SANDBOX_GUARD}\n${leadClient}\n;${photoMap}${code}${bridge}`)),
    );
  };
  SECTIONS.hero.variants.push(ID);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), ID]);
}

export function build(options: { locales?: string[]; name?: string } = {}): Site {
  if (!SECTIONS.hero.variants.includes(ID)) throw new Error(`${ID} runtime is not registered yet`);
  const site = buildTemplate(
    () => ({
      id: ID,
      name: 'SOIRÉE // ATELIER',
      preset: 'paper',
      noHeader: true,
      nav: [],
      forms: soireeForms(),
      pages: [
        {
          slug: '',
          title: ['SOIRÉE ATELIER — The Architecture of Celebration', 'SOIRÉE ATELIER — Архитектура торжества'],
          description: [
            'Wedding and event atelier with portfolio, services and an interactive event budget planner.',
            'Ателье свадеб и мероприятий: портфолио, услуги и интерактивный расчёт бюджета.',
          ],
          sections: [['hero', { variant: ID, props: structuredClone(initialProps) }]],
        },
      ],
      themePatch: {
        colors: {
          background: '#FAF7F2',
          surface: '#FFFFFF',
          text: '#221A1D',
          muted: '#6E6266',
          primary: '#E86A58',
          secondary: '#5E8B7E',
          accent: '#D4A373',
        },
      },
    }),
    options,
  );
  site.layout.footer = null;
  site.assets.push(...mappedAssets.map(({ file: _file, ...asset }) => ({ ...asset })));
  return site;
}
