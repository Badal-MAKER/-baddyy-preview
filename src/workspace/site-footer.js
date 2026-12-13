/**
 * Site footer of the Baddy site builder home and catalogue (web build only): logo, five link groups
 * (glass pills that unfold into a link panel), Instagram, the "Baddy" watermark, legal links and ©; plus the one-time notice about
 * browser storage. Link targets are the static info pages built by scripts/build-info-pages.mjs.
 */
import { SITE_CONTACTS } from './site-contacts.js';
import { animatable, morphEase } from './morph.js';

/** Instagram glyph as strokes (the footer's glass button): rounded square, lens, flash dot. */
export const INSTAGRAM_OUTLINE = 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4ZM17.4 6.6v.01';

/** Visitor's cookie choice: 'all' or 'necessary'. Cleared by the "Change my choice" button on the cookie page. */
const NOTICE_KEY = 'baddyy-cookie-choice-v1';

/** Landing names of the niches for the "Solutions" group (search phrases people actually type). */
export const SOLUTIONS = {
  ecommerce: ['Сайт интернет-магазина', 'Online store website'],
  b2b: ['Сайт для B2B-компании', 'B2B company website'],
  saas: ['Сайт для SaaS и IT', 'SaaS & IT website'],
  agency: ['Сайт агентства и услуг', 'Agency & services website'],
  horeca: ['Сайт ресторана и кафе', 'Restaurant & café website'],
  medical: ['Сайт клиники', 'Clinic website'],
  realestate: ['Сайт недвижимости', 'Real estate website'],
  education: ['Сайт школы и курсов', 'School & course website'],
  events: ['Сайт мероприятия', 'Event website'],
  portfolio: ['Сайт-портфолио', 'Portfolio website'],
  landing: ['Лендинг', 'Landing page'],
  media: ['Блог и база знаний', 'Blog & knowledge base'],
  linkinbio: ['Мультиссылка для соцсетей', 'Link-in-bio page'],
};

const safeStorage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode: notice shows again next time */ } },
};

export function infoLink(lang, slug, hash = '') {
  return (lang === 'ru' ? './ru/' : './') + slug + '/' + hash;
}

export function footerGroups({ lang, route, niches, templates }) {
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const page = (slug, ru, en, hash) => ({ href: infoLink(lang, slug, hash), label: t(ru, en) });
  return [
    { id: 'product', title: t('Продукт', 'Product'), links: [
      page('features', 'Конструктор сайтов', 'Website builder'),
      { href: route.nicheLink('').href, label: templates ? t(`${templates.length} шаблонов сайтов`, `${templates.length} website templates`) : t('Шаблоны сайтов', 'Website templates'), onClick: route.openNiche ? event => route.openNiche(event, '') : undefined },
      page('features', 'ИИ-помощник на своём компьютере', 'On-device AI assistant', '#ai'),
      page('features', 'SEO-проверка по правилам Google', 'SEO check by Google rules', '#qa'),
      page('features', 'Экспорт в HTML, PHP и Next.js', 'Export to HTML, PHP and Next.js', '#export'),
      page('features', 'Публикация и свой домен', 'Publishing & custom domain', '#publish'),
      page('pricing', 'Тарифы', 'Pricing'),
    ]},
    { id: 'solutions', title: t('Решения', 'Solutions'), links: niches.filter(({ id }) => SOLUTIONS[id]).map(({ id }) => ({
      href: route.nicheLink(id).href, label: t(...SOLUTIONS[id]), onClick: route.openNiche ? event => route.openNiche(event, id) : undefined,
    }))},
    { id: 'resources', title: t('Ресурсы', 'Resources'), links: [
      { href: './example-prism.html?lang=' + (t('ru', 'en')), label: t('Пример готового сайта в ZIP', 'Finished site example (ZIP)') },
      page('help', 'Как создать сайт: пошагово', 'How to build a website, step by step', '#start'),
      page('help', 'Как опубликовать сайт', 'How to publish your website', '#publish'),
      page('help', 'SEO-чеклист перед запуском', 'Pre-launch SEO checklist', '#seo'),
      page('help', 'Вопросы и ответы', 'FAQ', '#faq'),
    ]},
    { id: 'support', title: t('Поддержка', 'Support'), links: [
      page('help', 'Справочный центр', 'Help Center'),
      page('contact', 'Связаться с нами', 'Contact us'),
      page('help', 'Покупки и восстановление', 'Purchases & restore', '#purchases'),
      page('report-abuse', 'Сообщить о нарушении', 'Report abuse'),
      page('accessibility', 'Доступность', 'Accessibility'),
    ]},
    { id: 'company', title: t('Компания', 'Company'), links: [
      page('about', 'О нас', 'About us'),
      page('contact', 'Контакты', 'Contacts'),
      page('terms', 'Условия использования', 'Terms of Use'),
      page('privacy', 'Политика конфиденциальности', 'Privacy Policy'),
      page('cookies', 'Cookie и хранение данных', 'Cookies & storage'),
    ]},
  ];
}

/**
 * Footer artwork (public/assets/footer): the glass mark cut from the logo, and "Baddy" traced from the logo's wordmark
 * (one SVG: the watermark, and the black wordmark through a CSS mask).
 */
export const FOOTER_ART = {
  mark: 'assets/footer/baddy-mark-320.webp 320w, assets/footer/baddy-mark-640.webp 640w, assets/footer/baddy-mark-866.webp 866w',
  watermark: 'assets/footer/baddy-watermark.svg',
};
const srcset = (base, list) => list.split(', ').map(item => base + item).join(', ');
const ARROW_PATH = 'M7 17 17 7M9 7h8v8';

/** Footer texts shared with the static info pages (scripts/build-info-pages.mjs). */
export function footerText(lang) {
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const city = SITE_CONTACTS.office[lang === 'ru' ? 'ru' : 'en'].split(',')[0];
  return {
    builder: t('Конструктор сайтов', 'Website builder'),
    place: `${city} · ${t('с', 'since')} ${SITE_CONTACTS.founded}`,
    nav: t('Разделы сайта', 'Site sections'),
    legal: t('Правовая информация', 'Legal'),
    close: t('Закрыть', 'Close'),
    instagram: t('Baddy site builder в Instagram', 'Baddy site builder on Instagram'),
    copy: `© ${SITE_CONTACTS.founded}–${Math.max(new Date().getFullYear(), SITE_CONTACTS.founded)} Baddy site builder`,
    // [label, words shown on wide screens only, slug, wide screens only]
    legalLinks: [
      [t('Условия использования', 'Terms of Use'), '', 'terms', false],
      [t('Политика', 'Privacy'), t(' конфиденциальности', ' Policy'), 'privacy', false],
      ['Cookie', '', 'cookies', false],
      [t('Доступность', 'Accessibility'), '', 'accessibility', true],
    ],
  };
}

function Instagram({ h, lang, inert }) {
  const href = SITE_CONTACTS.instagram || infoLink(lang, 'contact', '#social');
  return h('a', {
    className: 'baddyy-footer-social', href, inert,
    ...(SITE_CONTACTS.instagram ? { target: '_blank', rel: 'noopener me' } : {}),
    'aria-label': footerText(lang).instagram,
    children: h('svg', { viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': 'true', focusable: 'false', children:
      h('path', { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', d: INSTAGRAM_OUTLINE }) }),
  });
}

/**
 * Glass footer (owner's mock-ups, phone and desktop): logo with place and year, five glass pills (one per link group,
 * with the number of links), Instagram, a large "Baddy" watermark under the glass mark, legal links and ©.
 * A tapped pill grows («Морф») into a glass panel with its links over the pills; × or Esc folds it back.
 */
export function BaddyyFooter({ runtime, jsx, lang, route, niches, templates }) {
  const { jsx: h, jsxs: hs } = jsx;
  const text = footerText(lang);
  const [open, setOpen] = runtime.useState(-1);
  const nav = runtime.useRef(null);
  const panel = runtime.useRef(null);
  const origin = runtime.useRef(null);
  const closing = runtime.useRef(false);
  const returnTo = runtime.useRef(-1);
  const groups = footerGroups({ lang, route, niches, templates });
  const tileOf = i => nav.current?.querySelector(`.baddyy-footer-pill[data-group="${groups[i].id}"]`);
  const radius = () => getComputedStyle(panel.current).borderTopLeftRadius || '28px';
  const clipTo = rect => {
    const p = panel.current.getBoundingClientRect();
    const n = nav.current.getBoundingClientRect();
    const top = n.top + rect.top - p.top, left = n.left + rect.left - p.left;
    return `inset(${Math.max(0, top)}px ${Math.max(0, p.width - left - rect.width)}px ${Math.max(0, p.height - top - rect.height)}px ${Math.max(0, left)}px round ${rect.height / 2}px)`;
  };
  const openGroup = i => {
    const n = nav.current?.getBoundingClientRect();
    const r = tileOf(i)?.getBoundingClientRect();
    origin.current = n && r ? { top: r.top - n.top, left: r.left - n.left, width: r.width, height: r.height } : null;
    setOpen(i);
  };
  const close = async () => {
    if (open < 0 || closing.current) return;
    const i = open;
    closing.current = true;
    if (panel.current && origin.current && animatable()) {
      await panel.current.animate([{ clipPath: `inset(0px round ${radius()})` }, { clipPath: clipTo(origin.current) }],
        { duration: 380, easing: morphEase, fill: 'forwards' }).finished.catch(() => {});
    }
    closing.current = false;
    returnTo.current = i;
    setOpen(-1);
  };
  runtime.useLayoutEffect(() => {
    if (open < 0) {
      if (returnTo.current >= 0) tileOf(returnTo.current)?.focus({ preventScroll: true });
      returnTo.current = -1;
      return;
    }
    if (!panel.current) return;
    panel.current.querySelector('.baddyy-footer-close')?.focus({ preventScroll: true });
    if (origin.current && animatable()) {
      panel.current.animate([{ clipPath: clipTo(origin.current) }, { clipPath: `inset(0px round ${radius()})` }],
        { duration: 460, easing: morphEase });
    }
  }, [open]);
  const current = open >= 0 ? groups[open] : null;
  const cells = [];
  groups.forEach((group, i) => {
    cells.push(hs('button', {
      type: 'button', className: 'baddyy-footer-pill', 'data-group': group.id,
      'aria-expanded': open === i, 'aria-controls': 'footer-' + group.id, inert: current ? true : undefined,
      onClick: () => openGroup(i),
      children: [group.title, h('span', { className: 'baddyy-footer-count', children: '· ' + group.links.length }),
        h('svg', { className: 'baddyy-footer-arrow', viewBox: '5.5 5.5 13 13', width: 11, height: 11, 'aria-hidden': 'true', focusable: 'false',
          children: h('path', { d: ARROW_PATH, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' }) })],
    }, group.id));
    // Line breaks: 2 + 2 + 1 pills on phones, 3 + 2 (+ Instagram) on desktop.
    if (i === 1 || i === 3) cells.push(h('span', { className: 'baddyy-footer-break', 'data-on': 'phone', 'aria-hidden': 'true' }, 'b' + i));
    if (i === 2) cells.push(h('span', { className: 'baddyy-footer-break', 'data-on': 'desktop', 'aria-hidden': 'true' }, 'b' + i));
  });
  cells.push(h(Instagram, { h, lang, inert: current ? true : undefined }, 'ig'));
  return hs('footer', { className: 'baddyy-footer', children: [
    hs('div', { className: 'baddyy-footer-top', children: [
      hs('div', { className: 'baddyy-footer-brand', children: [
        h('img', { className: 'baddyy-footer-mark', src: './assets/footer/baddy-mark-320.webp', srcSet: srcset('./', FOOTER_ART.mark),
          sizes: '(min-width:1024px) 135px, 60px', width: 866, height: 1044, alt: '', loading: 'lazy', decoding: 'async' }),
        hs('div', { className: 'baddyy-footer-name', children: [
          hs('p', { className: 'baddyy-footer-word', children: [
            h('span', { className: 'baddyy-footer-wordmark', role: 'img', 'aria-label': 'Baddy',
              style: { WebkitMaskImage: `url(./${FOOTER_ART.watermark})`, maskImage: `url(./${FOOTER_ART.watermark})` } }),
            ' ', h('span', { className: 'baddyy-footer-badge', children: 'site builder' })] }),
          hs('p', { className: 'baddyy-footer-tag', children: [h('span', { className: 'baddyy-footer-wide', children: text.builder + ' · ' }), text.place] }),
        ]}),
      ]}),
      hs('nav', { ref: nav, className: 'baddyy-footer-nav', 'data-open': current ? current.id : undefined, 'aria-label': text.nav, children: [
        h('div', { className: 'baddyy-footer-pills', children: cells }),
        current ? hs('div', {
          id: 'footer-' + current.id, ref: panel, className: 'baddyy-footer-panel', role: 'region', 'aria-label': current.title,
          onKeyDown: event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } },
          children: [
            hs('div', { className: 'baddyy-footer-panel-head', children: [
              h('p', { className: 'baddyy-footer-panel-title', children: current.title }),
              h('button', { type: 'button', className: 'baddyy-footer-close', 'aria-label': text.close, onClick: close, children:
                h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, 'aria-hidden': 'true', focusable: 'false', children:
                  h('path', { d: 'M6 6l12 12M18 6 6 18', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }) }) }),
            ]}),
            h('ul', { className: 'baddyy-footer-sheet', children: current.links.map(({ href, label, onClick }, i) =>
              h('li', { style: { '--i': i }, children: h('a', { href, onClick, children: label }) }, label)) }),
          ],
        }, 'panel') : null,
      ]}),
    ]}),
    // Links of closed groups stay in the page (hidden), so search engines find every section; a pill opens its list.
    ...groups.filter((_, i) => i !== open).map(group => h('ul', { id: 'footer-' + group.id, className: 'baddyy-footer-index', hidden: true,
      children: group.links.map(({ href, label }) => h('li', { children: h('a', { href, children: label }) }, label)) }, 'index-' + group.id)),
    hs('div', { className: 'baddyy-footer-art', 'aria-hidden': 'true', children: [
      h('img', { className: 'baddyy-footer-watermark', src: './' + FOOTER_ART.watermark, width: 4019, height: 1525, alt: '', loading: 'lazy', decoding: 'async' }),
      h('img', { className: 'baddyy-footer-glass', src: './assets/footer/baddy-mark-640.webp', srcSet: srcset('./', FOOTER_ART.mark),
        sizes: '(min-width:1024px) 31vw, 45vw', width: 866, height: 1044, alt: '', loading: 'lazy', decoding: 'async' }),
    ]}),
    hs('div', { className: 'baddyy-footer-base', children: [
      h('ul', { className: 'baddyy-footer-legal', 'aria-label': text.legal, children: text.legalLinks.map(([label, wide, slug, desktopOnly]) =>
        h('li', { 'data-on': desktopOnly ? 'desktop' : undefined, children: hs('a', { href: infoLink(lang, slug), children: [label,
          wide ? h('span', { className: 'baddyy-footer-wide', children: wide }) : null] }) }, slug)) }),
      h('p', { className: 'baddyy-footer-copy', children: text.copy }),
    ]}),
  ]});
}

/**
 * Cookie choice, asked once: "Necessary only" or "Accept all", two equal buttons. The site has no optional cookies today,
 * so both keep it working the same; anything optional added later must check NOTICE_KEY === 'all' first.
 */
export function StorageNotice({ runtime, jsx, lang }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const [shown, setShown] = runtime.useState(() => !safeStorage.get(NOTICE_KEY));
  if (!shown) return null;
  const choose = value => { safeStorage.set(NOTICE_KEY, value); setShown(false); };
  return hs('aside', { className: 'baddyy-storage-notice', 'aria-label': t('Cookie и хранение данных', 'Cookies and storage'), children: [
    hs('p', { children: [
      t('Рекламных и аналитических cookie у нас нет. Проекты и настройки хранятся только в этом браузере — без этого редактор не работает. Необязательные cookie включатся, только если вы их разрешите. ',
        'We use no advertising or analytics cookies. Your projects and settings are stored only in this browser, which the editor needs to work. Optional cookies stay off unless you allow them. '),
      h('a', { href: infoLink(lang, 'cookies'), children: t('Подробнее о cookie', 'About cookies') }),
    ]}),
    hs('div', { className: 'baddyy-storage-actions', children: [
      h('button', { type: 'button', onClick: () => choose('necessary'), children: t('Только необходимые', 'Necessary only') }),
      h('button', { type: 'button', onClick: () => choose('all'), children: t('Принять все', 'Accept all') }),
    ]}),
  ]});
}
