/**
 * Site footer of the Baddyy home and catalogue (web build only): a short company intro, five link groups
 * (accordion on phones, columns from 820px), Instagram, legal links and ©; plus the one-time notice about
 * browser storage. Link targets are the static info pages built by scripts/build-info-pages.mjs.
 */
import { SITE_CONTACTS } from './site-contacts.js';

/** Instagram glyph (simple outline), shared with the static info pages. */
export const INSTAGRAM_PATH = 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Zm5.1-9.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z';

const NOTICE_KEY = 'baddyy-storage-notice-v1';
const WIDE = '(min-width: 820px)';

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

function useWide(runtime) {
  const query = typeof matchMedia === 'function' ? matchMedia(WIDE) : null;
  const [wide, setWide] = runtime.useState(() => !!query?.matches);
  runtime.useEffect(() => {
    if (!query) return undefined;
    const sync = () => setWide(query.matches);
    query.addEventListener('change', sync);
    sync();
    return () => query.removeEventListener('change', sync);
  }, []);
  return wide;
}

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
      { href: './example-prism.html', label: t('Пример готового сайта в ZIP', 'Finished site example (ZIP)') },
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
    'aria-label': t('Baddyy в Instagram', 'Baddyy on Instagram'),
    children: h('svg', { viewBox: '0 0 24 24', width: 22, height: 22, 'aria-hidden': 'true', focusable: 'false', children:
      h('path', { fill: 'currentColor', d: INSTAGRAM_PATH }) }),
  });
}

export function BaddyyFooter({ runtime, jsx, lang, route, niches, templates }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const wide = useWide(runtime);
  const [open, setOpen] = runtime.useState('');
  const groups = footerGroups({ lang, route, niches, templates });
  const year = Math.max(new Date().getFullYear(), SITE_CONTACTS.founded);
  const link = ({ href, label, onClick }) => h('li', { children: h('a', { href, onClick, children: label }) }, label);
  return hs('footer', { className: 'baddyy-footer', children: [
    hs('div', { className: 'baddyy-footer-intro', children: [
      h('p', { className: 'baddyy-footer-brand', children: 'webstudio Baddyy' }),
      h('p', { children: t(
        `webstudio Baddyy — конструктор сайтов, который работает прямо на вашем устройстве. Нам всего год, но за продуктом стоит команда сильных дизайнеров, разработчиков и SEO-специалистов. ${templates.length} готовых шаблонов, ИИ-помощник на вашем компьютере, проверка по правилам Google и экспорт в чистый код, который принадлежит только вам. Без регистрации и без скрытой слежки.`,
        `webstudio Baddyy is a website builder that runs right on your device. We are only a year old, but the product is made by a team of seasoned designers, engineers and SEO specialists. ${templates.length} ready-made templates, an AI assistant on your own computer, checks by Google's rules and export to clean code that belongs only to you. No sign-up and no hidden tracking.`) }),
    ]}),
    h('nav', { className: 'baddyy-footer-groups', 'aria-label': t('Разделы сайта', 'Site sections'), children: groups.map(group => {
      const expanded = wide || open === group.id;
      const listId = 'footer-' + group.id;
      return hs('div', { className: 'baddyy-footer-group', children: [
        h('h2', { children: wide ? group.title : hs('button', {
          type: 'button', 'aria-expanded': expanded, 'aria-controls': listId,
          onClick: () => setOpen(expanded ? '' : group.id),
          children: [h('span', { children: group.title }), h('span', { className: 'baddyy-footer-sign', 'aria-hidden': 'true' })],
        }) }),
        h('ul', { id: listId, hidden: !expanded, children: group.links.map(link) }),
      ]}, group.id);
    }) }),
    hs('div', { className: 'baddyy-footer-bottom', children: [
      hs('div', { className: 'baddyy-footer-meta', children: [
        h('img', { src: './baddyy-mark.svg', width: 32, height: 32, alt: '' }),
        h('p', { children: t('Головной офис: ', 'Head office: ') + SITE_CONTACTS.office[lang === 'ru' ? 'ru' : 'en'] }),
        h(Instagram, { h, lang }),
      ]}),
      hs('ul', { className: 'baddyy-footer-legal', 'aria-label': t('Правовая информация', 'Legal'), children: [
        link({ href: infoLink(lang, 'terms'), label: t('Условия использования', 'Terms of Use') }),
        link({ href: infoLink(lang, 'privacy'), label: t('Конфиденциальность', 'Privacy Policy') }),
        link({ href: infoLink(lang, 'cookies'), label: t('Cookie', 'Cookie Policy') }),
        link({ href: infoLink(lang, 'accessibility'), label: t('Доступность', 'Accessibility') }),
      ]}),
      h('p', { className: 'baddyy-footer-copy', children: `© ${SITE_CONTACTS.founded}–${year} webstudio Baddyy. ` + t('Все права защищены.', 'All rights reserved.') }),
    ]}),
  ]});
}

/** One-time, non-blocking notice: the site keeps projects in this browser and uses no advertising or analytics cookies. */
export function StorageNotice({ runtime, jsx, lang }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const [shown, setShown] = runtime.useState(() => safeStorage.get(NOTICE_KEY) !== '1');
  if (!shown) return null;
  const close = () => { safeStorage.set(NOTICE_KEY, '1'); setShown(false); };
  return hs('aside', { className: 'baddyy-storage-notice', 'aria-label': t('Cookie и хранение данных', 'Cookies and storage'), children: [
    hs('p', { children: [
      t('Мы не используем рекламные и аналитические cookie. Проекты и настройки хранятся только в этом браузере — так работает редактор. ',
        'We use no advertising or analytics cookies. Your projects and settings are stored only in this browser — that is how the editor works. '),
      h('a', { href: infoLink(lang, 'cookies'), children: t('Подробнее', 'Learn more') }),
    ]}),
    h('button', { type: 'button', onClick: close, children: t('Понятно', 'Got it') }),
  ]});
}
