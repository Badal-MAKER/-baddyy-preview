/**
 * Site footer of the Baddy site builder home and catalogue (web build only): a short company intro, five link groups
 * (colour tiles that unfold into a link panel), Instagram, legal links and ©; plus the one-time notice about
 * browser storage. Link targets are the static info pages built by scripts/build-info-pages.mjs.
 */
import { SITE_CONTACTS } from './site-contacts.js';
import { animatable, morphEase } from './morph.js';

/** Instagram glyph (simple outline), shared with the static info pages. */
export const INSTAGRAM_PATH = 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Zm5.1-9.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z';

/** Visitor's cookie choice: 'all' or 'necessary'. Cleared by the "Change my choice" button on the cookie page. */
const NOTICE_KEY = 'baddyy-cookie-choice-v1';

/** Landing names of the niches for the "Solutions" group (search phrases people actually type). */
const SOLUTIONS = {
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
      { href: route.nicheLink('').href, label: t(`${templates.length} шаблонов сайтов`, `${templates.length} website templates`), onClick: event => route.openNiche(event, '') },
      page('features', 'ИИ-помощник на своём компьютере', 'On-device AI assistant', '#ai'),
      page('features', 'SEO-проверка по правилам Google', 'SEO check by Google rules', '#qa'),
      page('features', 'Экспорт в HTML, PHP и Next.js', 'Export to HTML, PHP and Next.js', '#export'),
      page('features', 'Публикация и свой домен', 'Publishing & custom domain', '#publish'),
      page('pricing', 'Тарифы', 'Pricing'),
    ]},
    { id: 'solutions', title: t('Решения', 'Solutions'), links: niches.filter(({ id }) => SOLUTIONS[id]).map(({ id }) => ({
      href: route.nicheLink(id).href, label: t(...SOLUTIONS[id]), onClick: event => route.openNiche(event, id),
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

function Instagram({ h, lang }) {
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const href = SITE_CONTACTS.instagram || infoLink(lang, 'contact', '#social');
  return h('a', {
    className: 'baddyy-footer-social', href,
    ...(SITE_CONTACTS.instagram ? { target: '_blank', rel: 'noopener me' } : {}),
    'aria-label': t('Baddy site builder в Instagram', 'Baddy site builder on Instagram'),
    children: h('svg', { viewBox: '0 0 24 24', width: 22, height: 22, 'aria-hidden': 'true', focusable: 'false', children:
      h('path', { fill: 'currentColor', d: INSTAGRAM_PATH }) }),
  });
}

const linkCount = (lang, n) => lang === 'ru'
  ? `${n} ${({ one: 'ссылка', few: 'ссылки', many: 'ссылок' })[new Intl.PluralRules('ru').select(n)] || 'ссылок'}`
  : `${n} ${n === 1 ? 'link' : 'links'}`;

/**
 * Compact "bento" footer: brand row, five colour tiles (one per link group), legal row.
 * «Морф»: a tapped tile spreads over the whole tile area and becomes a panel of the same colour with its links;
 * × (or Esc) folds the panel back into the tile. Without animation support, or with reduced motion, it just opens.
 */
export function BaddyyFooter({ runtime, jsx, lang, route, niches, templates }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const [open, setOpen] = runtime.useState(-1);
  const nav = runtime.useRef(null);
  const panel = runtime.useRef(null);
  const origin = runtime.useRef(null);
  const closing = runtime.useRef(false);
  const returnTo = runtime.useRef(-1);
  const groups = footerGroups({ lang, route, niches, templates });
  const year = Math.max(new Date().getFullYear(), SITE_CONTACTS.founded);
  const link = ({ href, label, onClick }) => h('li', { children: h('a', { href, onClick, children: label }) }, label);
  const tileOf = i => nav.current?.querySelector(`.baddyy-footer-tile[data-group="${groups[i].id}"]`);
  const clipTo = rect => {
    const p = panel.current.getBoundingClientRect();
    const n = nav.current.getBoundingClientRect();
    const top = n.top + rect.top - p.top, left = n.left + rect.left - p.left;
    return `inset(${Math.max(0, top)}px ${Math.max(0, p.width - left - rect.width)}px ${Math.max(0, p.height - top - rect.height)}px ${Math.max(0, left)}px round 18px)`;
  };
  const openGroup = i => {
    const tile = tileOf(i);
    const n = nav.current?.getBoundingClientRect();
    const r = tile?.getBoundingClientRect();
    origin.current = n && r ? { top: r.top - n.top, left: r.left - n.left, width: r.width, height: r.height } : null;
    setOpen(i);
  };
  const close = async () => {
    if (open < 0 || closing.current) return;
    const i = open;
    closing.current = true;
    if (panel.current && origin.current && animatable()) {
      await panel.current.animate([{ clipPath: 'inset(0px round 18px)' }, { clipPath: clipTo(origin.current) }],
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
      panel.current.animate([{ clipPath: clipTo(origin.current) }, { clipPath: 'inset(0px round 18px)' }],
        { duration: 460, easing: morphEase });
    }
  }, [open]);
  const current = open >= 0 ? groups[open] : null;
  const cells = groups.map((group, i) => hs('button', {
    type: 'button', className: 'baddyy-footer-tile', 'data-group': group.id,
    'aria-expanded': open === i, 'aria-controls': 'footer-' + group.id, inert: current ? true : undefined,
    onClick: () => openGroup(i),
    children: [h('span', { className: 'baddyy-footer-tile-title', children: group.title }),
      h('span', { className: 'baddyy-footer-tile-count', children: linkCount(lang, group.links.length) })],
  }, group.id));
  if (current) cells.push(hs('div', {
    id: 'footer-' + current.id, ref: panel, className: 'baddyy-footer-panel', 'data-group': current.id,
    role: 'region', 'aria-label': current.title,
    onKeyDown: event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } },
    children: [
      hs('div', { className: 'baddyy-footer-panel-head', children: [
        h('p', { className: 'baddyy-footer-panel-title', children: current.title }),
        h('button', { type: 'button', className: 'baddyy-footer-close', 'aria-label': t('Закрыть', 'Close'), onClick: close, children: '×' }),
      ]}),
      h('ul', { className: 'baddyy-footer-sheet', children: current.links.map(({ href, label, onClick }, i) =>
        h('li', { style: { '--i': i }, children: h('a', { href, onClick, children: label }) }, label)) }),
    ],
  }, 'panel'));
  return hs('footer', { className: 'baddyy-footer', children: [
    hs('div', { className: 'baddyy-footer-head', children: [
      h('p', { className: 'baddyy-footer-word', children: 'Baddy site builder' }),
      hs('p', { className: 'baddyy-footer-tag', children: [t('Конструктор сайтов', 'Website builder'), h('br', {}),
        SITE_CONTACTS.office[lang === 'ru' ? 'ru' : 'en'].split(',')[0] + ' · ' + t('с ', 'since ') + SITE_CONTACTS.founded] }),
      h(Instagram, { h, lang }),
    ]}),
    h('nav', { ref: nav, className: 'baddyy-footer-tiles', 'aria-label': t('Разделы сайта', 'Site sections'), children: cells }),
    // Links of closed tiles stay in the page (hidden), so search engines find every section; a tile opens its list.
    ...groups.filter((_, i) => i !== open).map(group => h('ul', { id: 'footer-' + group.id, className: 'baddyy-footer-index', hidden: true,
      children: group.links.map(({ href, label }) => h('li', { children: h('a', { href, children: label }) }, label)) }, 'index-' + group.id)),
    hs('div', { className: 'baddyy-footer-base', children: [
      hs('ul', { className: 'baddyy-footer-legal', 'aria-label': t('Правовая информация', 'Legal'), children: [
        link({ href: infoLink(lang, 'terms'), label: t('Условия', 'Terms of Use') }),
        link({ href: infoLink(lang, 'privacy'), label: t('Конфиденциальность', 'Privacy Policy') }),
        link({ href: infoLink(lang, 'cookies'), label: 'Cookie' }),
        link({ href: infoLink(lang, 'accessibility'), label: t('Доступность', 'Accessibility') }),
      ]}),
      h('p', { className: 'baddyy-footer-copy', children: `© ${SITE_CONTACTS.founded}–${year} Baddy site builder` }),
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
