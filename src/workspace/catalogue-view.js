import { volumePageCount } from '../catalogue/volume';
import { crumbPageCount } from '../catalogue/legacy/crumb-field/template.js';
import { storeCover } from './store-previews.js';
import { actions as prismActions, pages as prismPages } from '../catalogue/legacy/prism-beauty/catalogue.js';
import { sprintPages } from '../catalogue/legacy/sprint/template.js';
import { pages as objectPages } from '../catalogue/legacy/object-mobile/catalogue.js';
import { ru as objectRu } from '../catalogue/legacy/object-mobile/ru.js';
import { FieldStandardDemo } from '../catalogue/legacy/field-standard/demo.js';
// Real-estate demos (UrbanKey, FORMA PROPERTY, SOLA) show their published static pages, EN and RU.
import { ESTATES } from '../catalogue/estates/specs';
import { pages as arclineRoutes } from '../catalogue/estates/arcline/kit.json';
import { pages as fieldPages } from '../catalogue/legacy/field-standard/catalogue.js';
import { forgefieldPages } from '../catalogue/legacy/forgefield/template.js';
import { WorkspaceMode, applyWorkspaceMode } from './workspace-mode.js';
import { PREVIEW_ONLY_TEMPLATES } from '../app/own-design';
import { morphOpen, morphSettle, morphHome } from './morph.js';
import { previewMetadata as cataloguePreviews } from './preview-metadata.js';
import { previewMetadata as agencyPreviews } from '../catalogue/legacy/agency/preview-metadata.js';
import { previewMetadata as realtyPreviews } from '../catalogue/legacy/realty-studios/preview-metadata.js';
import { previewMetadata as linkBioPreviews } from '../catalogue/legacy/linkbio-studios/preview-metadata.js';
import { previewMetadata as educationPreviews } from '../catalogue/legacy/education-studios/preview-metadata.js';
import { previewMetadata as landingPreviews } from '../catalogue/legacy/landing-studios/preview-metadata.js';
import { previewMetadata as approvedPreviews } from '../catalogue/legacy/approved-studios/preview-metadata.js';
const previewMetadata = {'vector-b2b':{pages:1,terms:['SaaS','B2B','ROI','Procurement','Закупки','Калькулятор','Тарифы']},'priboy-restaurant':{pages:1,terms:['Прибой','ресторан','морепродукты','устрицы','бронирование','столик','меню','банкет','Мойка','seafood','restaurant','oysters','booking','table','menu','events','charcoal grill']},'common-hours':{pages:22,terms:['Furnished rentals','Dates','Аренда','Меблированные квартиры','Календарь']},dockline:{pages:23,terms:['Warehouse','Industrial','Loading docks','Склады','Коммерческая аренда','Погрузочные ворота']},'fieldstand-exhibits':{pages:23,terms:['Exhibition','Stand','Brief','Выставка','стенд','бриф']},'gridform-energy':{pages:20,terms:['Solar','Storage','Energy','Генерация','накопитель','энергия']},'volume-studio':{pages:volumePageCount,terms:['Film studio','Production','Equipment','павильон','съёмка','техника']},'crumb-field':{pages:crumbPageCount,terms:['Bakery','restaurant','lunch','catering','кафе','пекарня','обед','кейтеринг']},'prism-beauty':{pages:prismPages.length,terms:['Beauty','care','skincare','makeup','косметика','уход','здоровье']},'object-mobile':{pages:objectPages.length,terms:['OBJECT MOBILE','смартфоны','аксессуары','чехлы','smartphones','phones','charging']},'field-standard':{pages:fieldPages.length,terms:['FIELD STANDARD','интернет-магазин','одежда','кроссовки','спортивная одежда','fashion','apparel','sneakers','sportswear']},forgefield:{pages:17,terms:['FORGEFIELD','автоматизация','палетирование','робот','automation','palletizing','industrial','equipment']},'mendeleev-trade':{pages:5,terms:['Mendeleev Trade','торговля','расчёты','эскроу','коридоры','инспекции','escrow','settlement','risk map','corridors']},learnify:{pages:8,terms:['образование','обучение','курсы','наставники','треки','education','learning','course','mentors','tracks']},'clarity-clinic':{pages:24,terms:['врач','запись','кардиология','дерматология','педиатрия','МРТ','чекап','doctor','clinic','booking','cardiology','dermatology','pediatrics','MRI','check-up']},sprint:{pages:sprintPages.length,terms:['магазин','продукты','корзина','доставка','grocery','basket','delivery']},'orbit-pulse-explorer':{pages:1,terms:['глобус','атлас','аудио','география','globe','atlas']},'pop-arcade-studio':{pages:1,terms:['комикс','аркада','мини-игра','студия','кейсы','comic','arcade']},'vortex-labs':{pages:1,terms:['стайлер','фен','укладка','конфигуратор','hair dryer','styler']},...cataloguePreviews, ...agencyPreviews, ...realtyPreviews, ...linkBioPreviews, ...educationPreviews, ...landingPreviews, ...approvedPreviews, 'phase-shift':{pages:1,terms:['Сдвиг фазы','конференция','воркшоп','регистрация','workshop']}, 'lime-current':{pages:1,terms:['уход','косметика','сыворотка','корзина','skincare']}};

const pageSize = 6;
const examples = [
  ['agency', 'POP-ARCADE STUDIO', 'Выберите направление, сыграйте в мини-игру и откройте бриф.', 'Pick a direction, play the mini-game and open the brief.'],
  ['horeca', 'Прибой — ресторан', 'Посмотрите улов дня и забронируйте стол.', 'Check the catch of the day and book a table.'],
  ['ecommerce', 'VIBE CART', 'Покрутите кроссовок в обзоре 360° и добавьте его в корзину.', 'Turn a sneaker in the 360° view and add it to your cart.'],
  ['ecommerce', 'FIELD STANDARD', 'Посмотрите новинки и оформите демо-заказ.', 'Browse the new arrivals and place a demo order.'],
  ['ecommerce', 'BOTANICAL ALCHEMY', 'Попробуйте промокод SENSORY10 в корзине.', 'Try promo code SENSORY10 in the cart.']
];
const legacyTitles = {
  medical: 'IVA CLINIC', horeca: 'ATELIER TABLE', agency: 'WAYWORD',
  b2b: 'MERIDIAN COMMODITIES', saas: 'SWITCHYARD', ecommerce: 'SIGNAL FORM',
  realestate: 'VARENNE RESIDENCES', landing: 'OUTPOUR', education: 'PENCIL CITY',
  media: 'AFTERSHIFT JOURNAL', events: 'LIGHT CIRCUIT', portfolio: 'SOFT STRUCTURE',
  linkinbio: 'ROUTE / MIRA'
};
const normalize = value => value.toLowerCase().normalize('NFKC').replaceAll('ё', 'е').trim();
const titled = (templates, title) => title && templates.find(template => Object.values(template.name).includes(title));

function localUrl(params) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (params.demo === '') url.searchParams.delete('demoPage');
  if (url.hash === '#templates') url.hash = '';
  return url;
}

export function useCatalogueRoute(React, templates) {
  const [href, setHref] = React.useState(location.href);
  const pending = React.useRef(null);
  const url = new URL(href);
  const param = name => url.searchParams.get(name) || '';
  const demoId = param('demo');
  const legacyTitle = Object.hasOwn(legacyTitles, demoId) ? legacyTitles[demoId] : null;
  const templateId = demoId.replace(/^template:/, '');
  const demo = titled(templates, legacyTitle) || templates.find(template => template.id === templateId);
  const catalogue = param('view') === 'templates' || Boolean(param('niche')) || url.hash === '#templates' || Boolean(demo && !history.state?.baddyyDemo);
  const page = Math.max(1, Number.parseInt(param('page'), 10) || 1);

  React.useEffect(() => {
    const sync = () => {
      pending.current ||= history.state?.baddyyReturn;
      setHref(location.href);
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  React.useLayoutEffect(() => {
    if (demo || !pending.current) return;
    const target = pending.current;
    pending.current = null;
    const match = document.getElementById(target.id);
    if (typeof target.y === 'number') {
      window.scrollTo(0, target.y);
      // WebKit finishes its history restoration after the React commit.
      const hrefOnReturn = location.href;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (location.href !== hrefOnReturn) return;
        document.getElementById(target.id)?.focus({ preventScroll: true });
        window.scrollTo(0, target.y);
      }));
      return;
    }
    match?.focus({ preventScroll: true });
    match?.scrollIntoView({ block: 'start' });
  }, [href, demo]);

  function navigate(params, { replace = false, state = null, target } = {}) {
    const next = localUrl(params);
    if (target) pending.current = { id: target };
    try { history[replace ? 'replaceState' : 'pushState'](state, '', next); } catch {}
    setHref(next.href);
  }

  function goHome() {
    const params = { view: '', niche: '', q: '', page: '', demo: '' };
    if (localUrl(params).href !== location.href) navigate(params);
    pending.current = null;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      const heading = document.getElementById('start-title');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    });
  }

  React.useEffect(() => {
    function followHomeLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      const link = event.target.closest('[data-baddyy-home], [data-baddyy-preview]');
      if (!link) return;
      if (link.hasAttribute('data-baddyy-home')) {
        event.preventDefault();
        goHome();
        return;
      }
      const template = templates.find(item => item.id === link.dataset.baddyyPreview);
      if (!template) return;
      event.preventDefault();
      openDemo(template, link);
    }
    document.addEventListener('click', followHomeLink);
    return () => document.removeEventListener('click', followHomeLink);
  }, []);

  function openDemo(template, source) {
    const origin = { id: source.id, y: window.scrollY };
    source.focus({ preventScroll: true });
    try { history.replaceState({ ...history.state, baddyyReturn: origin }, ''); } catch {}
    navigate({ demo: 'template:' + template.id, demoPage: source.dataset.demoPage || '' }, { state: { baddyyDemo: true, origin } });
  }
  function closeDemo() {
    if (history.state?.baddyyDemo) {
      pending.current = history.state.origin;
      // Store demos keep their iframe out of the tab history (legacy/store-frame.js), so every demo closes the same way.
      history.back();
      return;
    }
    navigate({ view: 'templates', niche: demo.category, demo: '', page: '', q: '' },
      { replace: true, target: 'templates-title' });
  }
  return {
    catalogue, page, demo, demoPage: param('demoPage'), q: param('q'), niche: param('niche'), openDemo, closeDemo,
    openCatalogue: () => navigate({ view: 'templates', demo: '' }, { target: 'templates-title' }),
    nicheLink: niche => localUrl({ view: 'templates', niche, demo: '', q: '', page: '' }),
    openNiche: (event, niche) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate({ view: 'templates', niche, demo: '', q: '', page: '' }, { target: 'templates-title' });
    },
    home: goHome,
    search: q => navigate({ q, page: '' }, { replace: true, state: null }),
    select: niche => navigate({ niche, page: '' }),
    paginate: page => navigate({ page: page === 1 ? '' : page }, { target: 'results-title' }),
    clear: () => navigate({ niche: '', q: '', page: '' }, { target: 'templates-title' }),
    finishCreation: () => {
      // «← В каталог» in the editor returns to the same niche, search and page the template was taken from.
      try { sessionStorage.setItem(CATALOGUE_RETURN, location.search); } catch {}
      navigate({ view: '', niche: '', q: '', page: '', demo: '' }, { replace: true });
    }
  };
}

export const CATALOGUE_RETURN = 'baddyy-catalogue-return';
const belongsTo = (template, niche) => template.category === niche || template.secondaryCategory === niche;

function matches(templates, niches, query, niche, lang) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const localized = new Map(niches.map(n => [n.id, n]));
  return templates.flatMap(template => {
    if (niche && !belongsTo(template, niche)) return [];
    if (!terms.length) return [{ template, score: 0 }];
    const category = localized.get(template.category);
    const secondary = localized.get(template.secondaryCategory);
    const names = Object.values(template.name).map(normalize);
    const searchable = normalize([...names, ...Object.values(template.description),
      category?.ru, category?.en, secondary?.ru, secondary?.en, ...(previewMetadata[template.id]?.terms || [])].join(' '));
    if (!terms.every(term => searchable.includes(term))) return [];
    const value = normalize(query);
    return [{ template, score: normalize(template.name[lang]) === value ? 3 :
      names.includes(value) ? 2 : names.some(name => name.startsWith(value)) ? 1 : 0 }];
  }).sort((a, b) => b.score - a.score).map(item => item.template);
}

// Главная: веер избранных шаблонов и «Полка» категорий (вариант A, утверждён владельцем).
const fanSubtitles = {
  'POP-ARCADE STUDIO': ['Комикс-витрина студии', 'Comic-style studio showcase'],
  'Прибой — ресторан': ['Рыбный ресторан с бронью', 'Seafood restaurant with booking'],
  'VIBE CART': ['Магазин кроссовок', 'Sneaker store'],
  'FIELD STANDARD': ['Мультибрендовый магазин', 'Multi-brand store'],
  'BOTANICAL ALCHEMY': ['Ботаническая гастрономия', 'Botanical gastronomy']
};
const shelfCovers = {
  ecommerce:'ecommerce-custom-framing', realestate:'realestate-coliving', agency:'agency-packaging-studio',
  education:'education-ensemble-lessons', landing:'landing-design-kit', linkinbio:'linkinbio-artist-edition',
  horeca:'horeca-chefs-table', b2b:'b2b-meridian-commodities', medical:'medical-physio-intake',
  events:'events-industry-conference', media:'media-books-edition', saas:'saas-release-desk', portfolio:'portfolio-interiors-edition'
};
const shelfColors = ['#c4f29a','#95bef0','#bde7b3','#a3ced8','#e7f7c8','#dceefa','#c4f29a','#85bbee','#bde7b3','#a3ced8','#95bef0','#dceefa','#e7f7c8'];
// Catalogue covers follow the interface language: English in thumbnails/, Russian in thumbnails/ru/ (scripts/thumbnails);
// templates with a demo cover (store-previews.js) use that cover, also per language.
const thumbnail = (id, lang) => storeCover(id, lang)?.src ||
  './assets/catalogue-2026/thumbnails/' + (lang === 'ru' ? 'ru/' : '') + encodeURIComponent(id) + '.webp?v=lang-1';
// Однократная повторная загрузка картинки после сбоя сети (на iPhone иногда оставался знак «?»).
const retryImage = event => {
  const img = event.currentTarget;
  if (img.dataset.retried) return;
  img.dataset.retried = '1';
  const src = img.getAttribute('src');
  if (src) setTimeout(() => { img.src = src + (src.includes('?') ? '&' : '?') + 'retry=1'; }, 700);
};
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const plainClick = event => !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

function HomeFan({ runtime, jsx, route, featured, lang }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const [front, setFront] = runtime.useState(0);
  const start = runtime.useRef(null);
  const n = featured.length;
  const step = delta => setFront(current => (current + delta + n) % n);
  const keys = event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  };
  return hs('div', {className:'baddyy-fan-wrap', role:'region', 'aria-roledescription':t('карусель','carousel'),
    'aria-label':t('Избранные шаблоны: стрелки влево и вправо листают','Featured templates: left and right arrows browse'), onKeyDown:keys, children:[
    h('ul', {className:'baddyy-card-grid baddyy-home-featured baddyy-fan',
      onPointerDown:event => { start.current = event.clientX; },
      onPointerUp:event => {
        const from = start.current;
        start.current = null;
        if (from !== null && Math.abs(event.clientX - from) > 40) step(event.clientX < from ? 1 : -1);
      },
      children:featured.map((template, i) => {
        let o = (i - front + n) % n;
        if (o > n / 2) o -= n;
        const isFront = o === 0;
        const name = template.name[lang];
        const sub = Object.entries(fanSubtitles).find(([title]) => Object.values(template.name).includes(title));
        const demo = event => {
          event.stopPropagation();
          if (isFront) route.openDemo(template, event.currentTarget);
          else setFront(i);
        };
        return hs('li', {className:'baddyy-template-card', 'data-front':isFront ? '' : undefined, 'data-far':Math.abs(o) > 1 ? '' : undefined,
          style:{'--o':o, '--a':Math.abs(o), zIndex:10 - Math.abs(o)},
          onClick:event => isFront ? event.currentTarget.querySelector('.baddyy-demo-button')?.click() : setFront(i),
          children:[
            h('img', {src:thumbnail(template.id, lang), width:640, height:320, alt:'', decoding:'async', loading:'lazy', draggable:false, onError:retryImage}),
            hs('div', {className:'baddyy-card-body', children:[
              hs('div', {children:[h('h3', {children:name}), sub && h('p', {children:t(sub[1][0], sub[1][1])})]}),
              h('button', {type:'button', id:'demo-' + template.id, className:'baddyy-demo-button', tabIndex:isFront ? 0 : -1,
                'aria-label':t('Смотреть демо: ', 'View demo: ') + name, onClick:demo, children:t('Демо →', 'Demo →')})
            ]})
          ]}, template.id);
      })}),
    hs('div', {className:'baddyy-fan-controls', children:[
      h('button', {type:'button', 'aria-label':t('Предыдущий шаблон','Previous template'), onClick:() => step(-1), children:'←'}),
      h('span', {className:'baddyy-fan-dots', 'aria-hidden':'true', children:featured.map((template, i) =>
        h('i', {className:i === front ? 'on' : undefined}, template.id))}),
      h('button', {type:'button', 'aria-label':t('Следующий шаблон','Next template'), onClick:() => step(1), children:'→'})
    ]})
  ]});
}

function HomeShelf({ runtime, jsx, route, templates, niches, counts, lang }) {
  const { jsx: h, jsxs: hs } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const list = runtime.useRef(null);
  const [near, setNear] = runtime.useState(false);
  runtime.useEffect(() => {
    const node = list.current;
    if (!node || near) return undefined;
    if (typeof IntersectionObserver !== 'function') { setNear(true); return undefined; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setNear(true); observer.disconnect(); }
    }, { rootMargin:'300px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [near]);
  const scroll = direction => {
    const node = list.current;
    if (node) node.scrollBy({ left:direction * node.clientWidth * .8, behavior:reducedMotion() ? 'auto' : 'smooth' });
  };
  const word = count => lang === 'ru'
    ? ({one:'шаблон', few:'шаблона'}[new Intl.PluralRules('ru').select(count)] || 'шаблонов')
    : (count === 1 ? 'template' : 'templates');
  const cover = id => shelfCovers[id] && templates.some(template => template.id === shelfCovers[id]) ? shelfCovers[id]
    : templates.find(template => belongsTo(template, id) && previewMetadata[template.id])?.id;
  return hs('section', {className:'baddyy-home-shelf', 'aria-labelledby':'categories-title', children:[
    hs('div', {className:'baddyy-shelf-head', children:[
      hs('div', {children:[
        h('h2', {id:'categories-title', children:t('Шаблоны по категориям', 'Browse by category')}),
        h('p', {children:t(`${niches.length} ниш — от магазина до портфолио`, `${niches.length} niches, from online stores to portfolios`)})
      ]}),
      hs('div', {className:'baddyy-shelf-arrows', children:[
        h('button', {type:'button', 'aria-label':t('Прокрутить категории назад','Scroll categories back'), onClick:() => scroll(-1), children:'←'}),
        h('button', {type:'button', 'aria-label':t('Прокрутить категории вперёд','Scroll categories forward'), onClick:() => scroll(1), children:'→'})
      ]})
    ]}),
    h('nav', {'aria-label':t('Категории шаблонов','Template categories'), children:
      hs('ul', {className:'baddyy-shelf', ref:list, children:[
        ...niches.map((niche, i) => {
          const id = cover(niche.id);
          const count = counts.get(niche.id);
          return h('li', {children:hs('a', {href:route.nicheLink(niche.id).href, 'data-niche':niche.id,
            onClick:event => {
              if (plainClick(event)) morphOpen(event.currentTarget, {color:shelfColors[i % shelfColors.length], image:id && near ? thumbnail(id, lang) : null, niche:niche.id});
              route.openNiche(event, niche.id);
            },
            style:{'--c':shelfColors[i % shelfColors.length]}, children:[
              h('span', {className:'baddyy-shelf-pic', children:id && h('img', {src:near ? thumbnail(id, lang) : undefined, width:640, height:320, alt:'', decoding:'async', onError:retryImage})}),
              hs('span', {className:'baddyy-shelf-text', children:[
                h('b', {children:niche[lang]}),
                hs('small', {children:[h('span', {className:'baddyy-niche-count', children:count}), h('span', {'aria-hidden':'true', children:' ' + word(count)})]})
              ]})
            ]})}, niche.id);
        }),
        h('li', {className:'baddyy-shelf-all', children:hs('button', {type:'button', className:'baddyy-all-templates',
          onClick:event => { morphOpen(event.currentTarget, {color:'#0b0d12'}); route.openCatalogue(); },
          'aria-label':t(`Все ${templates.length} шаблонов`, `All ${templates.length} templates`), children:[
            h('b', {children:templates.length}), h('span', {children:t('Все шаблоны →', 'All templates →')})
          ]})}, 'all')
      ]})
    }),
    h('p', {className:'baddyy-shelf-hint', 'aria-hidden':'true', children:t('Листайте вбок →', 'Swipe sideways →')})
  ]});
}

export function BaddyyCatalogue({ runtime, jsx, route, templates, niches, lang, projects, openProject, createProject, Demo, projectLimit }) {
  const { jsx: h, jsxs: hs, Fragment } = jsx;
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const validNiche = niches.some(({id}) => id === route.niche) ? route.niche : '';
  const featured = examples.map(([niche, title]) =>
    titled(templates, title) || templates.find(template => template.category === niche)).filter(Boolean);
  const filtered = runtime.useMemo(() => matches(templates, niches, route.q, validNiche, lang),
    [templates, niches, route.q, validNiche, lang]);
  const page = Math.min(route.page, Math.max(1, Math.ceil(filtered.length / pageSize)));
  const offset = (page - 1) * pageSize;
  const shown = route.catalogue ? filtered.slice(offset, offset + pageSize) : featured;
  const recent = projects.reduce((latest, project) =>
    !latest || Date.parse(project.updatedAt) > Date.parse(latest.updatedAt) ? project : latest, null);
  const tip = route.demo && examples.find(([, title]) => titled([route.demo], title));
  const counts = new Map(niches.map(({id}) => [id, templates.filter(template => belongsTo(template, id)).length]));
  const action = (label, click, props = {}) => h('button', { type: 'button', onClick: click, ...props, children: label });
  const nicheIndex = niches.findIndex(({id}) => id === validNiche);
  const coverColor = nicheIndex < 0 ? '#0b0d12' : shelfColors[nicheIndex % shelfColors.length];
  const coverArt = nicheIndex < 0 ? 'orbit-pulse-explorer'
    : (templates.some(template => template.id === shelfCovers[validNiche]) ? shelfCovers[validNiche] : templates.find(template => belongsTo(template, validNiche))?.id);
  runtime.useEffect(() => { if (route.catalogue && !route.demo) morphSettle(); }, [route.catalogue, validNiche]);

  const [selectedTemplate, selectTemplate] = runtime.useState(null);
  const [creating, setCreating] = runtime.useState(false);
  const [carry, setCarry] = runtime.useState({ from: '', palette: false });
  const inProgress = runtime.useRef(false);
  const useTemplate = template => selectTemplate(template);
  const selectMode = async mode => {
    if (!selectedTemplate || inProgress.current) return;
    inProgress.current = true;
    setCreating(true);
    try {
      if (await createProject(selectedTemplate.id, carry.from ? carry : undefined)) {
        await applyWorkspaceMode(mode);
        route.finishCreation();
      }
    } finally {
      selectTemplate(null);
      setCarry({ from: '', palette: false });
      inProgress.current = false;
      setCreating(false);
    }
  };

  const continueEditing = recent && h('div', {className:'baddyy-continue', children:
    action(t('Продолжить редактирование', 'Continue editing') + ' · ' + recent.name, () => openProject(recent.id))});
  const homeSections = !route.catalogue && [
    hs('section', { id: 'templates', className: 'baddyy-catalogue baddyy-deck', 'aria-labelledby':'templates-title', children: [
      continueEditing,
      hs('p', {className:'baddyy-deck-eyebrow', children:[h('i', {'aria-hidden':'true'}), t('Избранные шаблоны','Featured templates')]}),
      h('h2', {id:'templates-title', tabIndex:-1, children:t('Выберите карту. Каждая — готовый сайт.', 'Pick a card. Each one is a finished site.')}),
      h(HomeFan, {runtime, jsx, route, featured, lang})
    ]}, 'templates'),
    h(HomeShelf, {runtime, jsx, route, templates, niches, counts, lang}, 'shelf')
  ];
  return hs(Fragment, {children: [
    ...(homeSections || []),
    route.catalogue && hs('section', { id: 'templates', className: 'baddyy-catalogue', 'aria-labelledby':'templates-title', children: [
      route.catalogue && hs('div', {className:'baddyy-cat-cover', style:{'--c':coverColor}, children:[
        action(t('← На главную', '← Back to home'), () => morphHome(route.home), {className:'baddyy-catalogue-back'}),
        coverArt && h('span', {className:'baddyy-cat-cover-art', 'aria-hidden':'true', style:{backgroundImage:`url("${thumbnail(coverArt, lang)}")`}}),
        h('span', {className:'baddyy-cat-cover-name', 'aria-hidden':'true', children:validNiche ? niches.find(({id}) => id === validNiche)[lang] : t(`Все ${templates.length} шаблонов`, `All ${templates.length} templates`)})
      ]}),
      h(route.catalogue ? 'h1' : 'h2', {id:'templates-title', tabIndex:-1, children: route.catalogue ?
        t('Каталог шаблонов', 'Template catalogue') : t('Шаблоны по категориям', 'Browse by category')}),
      !route.catalogue && h('nav', {'aria-label':t('Категории шаблонов','Template categories'),
        children:h('ul', {className:'baddyy-home-niches', children:niches.map(niche =>
          h('li', {children:hs('a', {
            href:route.nicheLink(niche.id).href,
            onClick:event => route.openNiche(event, niche.id),
            children:[h('span',{children:niche[lang]}),
              h('span',{className:'baddyy-niche-count',children:counts.get(niche.id)})]
          })}, niche.id))
        })
      }),
      route.catalogue && hs('div', {className:'baddyy-filters', children:[
        hs('label', {children:[t('Поиск', 'Search'), h('input', {
          type:'search', value:route.q, placeholder:t('Например, логистика','For example, logistics'),
          onChange:event => route.search(event.target.value)
        })]}),
        hs('label', {children:[t('Ниши','Niches'), hs('select', {
          value:validNiche, onChange:event => route.select(event.target.value),
          children:[h('option', {value:'', children:t('Все ниши','All niches') + ' · ' + templates.length}),
            ...niches.map(niche => h('option', {value:niche.id, children:niche[lang] + ' · ' + counts.get(niche.id)}, niche.id))]
        })]})
      ]}),
      route.catalogue && h('p', {id:'results-title', tabIndex:-1, role:'status', children:filtered.length ?
        t(`${offset + 1}–${Math.min(offset + pageSize, filtered.length)} из ${filtered.length}`, `${offset + 1}–${Math.min(offset + pageSize, filtered.length)} of ${filtered.length}`) :
        t('Шаблоны не найдены', 'No templates found')}),
      !route.catalogue && h('h3', {className:'baddyy-home-featured-title', children:t('Избранные шаблоны','Featured templates')}),
      h('ul', {className:route.catalogue ? 'baddyy-card-grid' : 'baddyy-card-grid baddyy-home-featured', children:shown.map(template => {
        const name = template.name[lang];
        const metadata = previewMetadata[template.id];
        const description = template.description[lang];
        const cover = storeCover(template.id, lang);
        const isPreviewOnly = PREVIEW_ONLY_TEMPLATES.has(template.id);
        const exportFormats = (Array.isArray(template.exports) && template.exports.length ? template.exports : ['html', 'php', 'next'])
          .map(fmt => fmt === 'next' ? 'Next.js' : fmt.toUpperCase());
        return hs('li', {className:'baddyy-template-card', children:[
          metadata && h('img', {
            ...(cover || {src:thumbnail(template.id, lang),width:640,height:320}),
            alt:(cover ? t('Главная страница демо: ', 'Demo homepage: ')
              : t('Предпросмотр главной: ', 'Homepage preview of ')) + name,
            decoding:'async', loading:'lazy',
          }),
          hs('div', {className:'baddyy-card-body', children:[
            template.badge && h('p', {className:'baddyy-card-count', children:template.badge[lang]}),
            h('h3', {children:name}),
            route.catalogue && h('p', {className:'baddyy-card-desc', title:description, children:description}),
            route.catalogue && hs('div', {
              className:'baddyy-card-meta',
              'aria-label':t('Доступный экспорт: ', 'Available export formats: ') + exportFormats.join(', '),
              children:[
                isPreviewOnly && h('span', {
                  className:'baddyy-preview-badge',
                  children:t('Интерактивное демо · только просмотр', 'Interactive demo · preview only')
                }),
                ...exportFormats.map(label => h('span', {className:'baddyy-export-badge', children:label}, label))
              ]
            }),
            route.catalogue && metadata && h('p', {className:'baddyy-card-count', children:t(
              new Intl.NumberFormat('ru').format(metadata.pages) + ' ' + ({one:'страница',few:'страницы',many:'страниц'}[new Intl.PluralRules('ru').select(metadata.pages)] || 'страниц'),
              metadata.pages + (metadata.pages === 1 ? ' page' : ' pages'))}),
            hs('div', {className:'baddyy-card-actions', children:[
              action(route.catalogue ? t('Смотреть демо', 'View demo') : t('Демо →', 'Demo →'), event => route.openDemo(template, event.currentTarget), {id:'demo-' + template.id,
                className:'baddyy-demo-button', 'aria-label':t('Смотреть демо: ', 'View demo: ') + name}),
              route.catalogue && action(
                isPreviewOnly ? t('Открыть проект', 'Open project') : t('В редактор', 'Use template'),
                () => useTemplate(template),
                {'aria-label':(isPreviewOnly ? t('Открыть проект (только просмотр): ', 'Open project (preview only): ') : t('Использовать шаблон: ', 'Use template: ')) + name})
            ]})
          ]})
        ]}, template.id);
      })}),
      route.catalogue && !filtered.length && action(t('Сбросить поиск и нишу', 'Clear search and niche'), route.clear),
      route.catalogue && filtered.length > pageSize && hs('nav', {className:'baddyy-pagination',
        'aria-label':t('Страницы каталога','Catalogue pages'), children:[
          action(t('Назад','Previous'), () => route.paginate(page - 1), {disabled:page <= 1}),
          h('span',{children:`${page} / ${Math.ceil(filtered.length / pageSize)}`}),
          action(t('Дальше','Next'), () => route.paginate(page + 1), {disabled:offset + pageSize >= filtered.length})
        ]}),
      !route.catalogue && action(t(`Все ${templates.length} шаблонов`, `All ${templates.length} templates`), route.openCatalogue, {className:'baddyy-all-templates'})
    ]}),
    // VIBE CART and NEO / LABS demos render their built site (photos embedded by main's static-shop hook), as published.
    route.demo && h(['field-standard','object-mobile','sprint','prism-beauty','forgefield','aether-peak','botanical-alchemy','archive-objects',...Object.keys(ESTATES)].includes(route.demo.id) ? FieldStandardDemo : Demo, {runtime, jsx, lang, store:route.demo.id==='arcline'?{
      id:lang==='ru'?'arcline/ru':'arcline', name:route.demo.name.en, hashRoutes:true,
      pages:arclineRoutes.map(({id,en,ru})=>[id==='home'?'':id,t(ru,en),t(ESTATES.arcline.summary[1],ESTATES.arcline.summary[0])])
    }:ESTATES[route.demo.id]?{id:lang==='ru'?route.demo.id+'/ru':route.demo.id,name:route.demo.name.en,pages:[['',t(ESTATES[route.demo.id].summary[1],ESTATES[route.demo.id].summary[0])]]}:route.demo.id==='botanical-alchemy'?{id:'botanical-alchemy',name:'BOTANICAL ALCHEMY',pages:[['',t('Ботаническая гастрономия: изображения высокого разрешения, сенсорный каталог, вращаемая фотокомпозиция, корзина с промокодом SENSORY10 и локальный демо-заказ.','Botanical gastronomy: high-resolution imagery, sensory catalog, rotating photographic composition, SENSORY10 cart and local demo checkout.')]]}:route.demo.id==='vibe-cart'?{id:'vibe-cart',name:'VIBE CART',pages:[['',t("Кроссовки и уличная одежда: витрина, каталог, карточка 360°, лукбук, корзина и оформление заказа в одном файле.","Sneakers & streetwear: storefront, shop, 360\u00b0 product page, lookbook, cart and checkout in a single file.")]]}:route.demo.id==='neo-labs'?{id:'neo-labs',name:'NEO / LABS',pages:[['',t("Техника в прозрачных корпусах: витрина, каталог-матрица, карточка с послойной схемой, корзина и оформление заказа в одном файле.","Transparent-chassis tech: storefront, spec-matrix catalogue, exploded product view, cart and checkout in a single file.")]]}:route.demo.id==='archive-objects'?{id:'archive-objects',name:'ARCHIVE OBJECTS',pages:[['',t('Дизайнерские предметы и ассамбляжи: интерактивная композиция с точками, каталог, карточка с конструктором набора, журнал, корзина и оформление заказа в одном файле.','Design objects & assemblages: interactive hotspot totem, shop, product page with bundle builder, journal, cart and checkout in a single file.')]]}:route.demo.id==='aether-peak'?{id:'aether-peak',name:'AETHER PEAK',pages:[['',t('Техническая альпийская и лыжная экипировка: витрина, каталог, корзина и оформление заказа в одном файле.','Technical alpine & ski outerwear: storefront, catalogue, cart and checkout in a single file.')]]}:route.demo.id==='forgefield'?{id:lang==='ru'?'forgefield/ru':'forgefield',name:'FORGEFIELD',pages:forgefieldPages.map(([slug,en,ru,desc,descRu])=>[slug,t(ru,en),t(descRu,desc)])}:route.demo.id==='prism-beauty'?{id:lang==='ru'?'prism-beauty/ru':'prism-beauty',name:'PRISM BEAUTY',actions:Object.fromEntries(Object.entries(prismActions).map(([view,[en,ru]])=>[view,t(ru,en)])),pages:prismPages.map(([slug,en,ru,desc,descRu,view])=>[slug,t(ru,en),t(descRu,desc),view])}:route.demo.id==='sprint'?{id:lang==='ru'?'sprint/ru':'sprint',name:'SPRINT',pages:sprintPages.map(([slug,en,ru,desc,descRu])=>[slug,t(ru,en),t(descRu,desc)])}:route.demo.id==='object-mobile'?{pages:lang==='ru'?objectPages.map(([slug,title,description,...rest])=>[slug,objectRu(title),objectRu(description),...rest]):objectPages,id:lang==='ru'?'object-mobile/ru':'object-mobile',name:'OBJECT MOBILE'}:undefined,tpl:route.demo, initialPage:route.demoPage, onClose:route.closeDemo, tip:tip && t(tip[2],tip[3]),
      onUse:() => useTemplate(route.demo)}, route.demo.id),
    selectedTemplate && h(WorkspaceMode, {runtime, jsx, template:selectedTemplate, lang, busy:creating,
      projects, carry, onCarry:setCarry, projectLimit,
      onClose:() => { selectTemplate(null); setCarry({ from: '', palette: false }); }, onChoose:selectMode}, selectedTemplate.id)
  ]});
}
