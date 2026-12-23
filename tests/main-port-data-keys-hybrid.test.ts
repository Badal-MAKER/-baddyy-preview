// Stage 3.2f: data keys on the hybrid main-port templates — static markup edited by the DOM bridge (data-i18n / sel:,
// Stage 3.2a/b) plus texts and photos the page script renders from its JS data (room, module and product cards). A text
// the bridge already edits keeps its bridge key. Checks: tests/helpers/data-keys-suite.ts. Baselines: the untouched
// exports pinned by tests/main-port-adapter*.test.ts (unchanged by data keys).
import valmontHtml from '../src/catalogue/main-port/valmont-palace/site.html?raw';
import prismHtml from '../src/catalogue/main-port/prism-flow/site.html?raw';
import formaHtml from '../src/catalogue/main-port/forma-atelier/site.html?raw';
import { kitFor } from '../src/catalogue/estates/kit';
import { isDataKey } from '../src/catalogue/main-port/data-keys';
import '../src/catalogue';
import { dataKeysSuite, type DataKeysCase } from './helpers/data-keys-suite';

const data = (id: string) => kitFor(id)!.manifest.texts.filter((t) => isDataKey(t.k));
const same = (id: string) => data(id).filter((t) => t.en === t.ru).map((t) => t.k);

const CASES: DataKeysCase[] = [
  {
    id: 'valmont-palace',
    siteHtml: valmontHtml,
    baseline: {
      html: '21:51dcf3ef31cc10760019023abab00dd4be8066401ab31ead832a2626a71cbcb0',
      php: '32:808175296ebf9ec013795e8c53256727159b2ce9cd9ada0651b7efb7e2014abd',
      next: '55:8aeddcfd6d8953017a98a1963ad02fc37345f1d73808f78413091e11620f463f',
    },
    texts: 19,
    bridge: 80,
    photos: [0, 1, 2, 3, 4, 5].map((i) => `data:ROOMS/${i}/img`),
    pages: ['home', 'offer', 'suites', 'chalet', 'dining', 'spa', 'suite'],
    colors: ['--bg', '--surface', '--white', '--ink', '--gold', '--gold-dark', '--slate'],
    neutral: same('valmont-palace'),
    // room specs are formatted by the code (guests · size)
    home: {
      total: 30, fromData: 24, neutralOnRu: 0,
      rest: {
        en: ['2 guests · 495 sq.ft', '2 guests · 645 sq.ft', '4 guests · 785 sq.ft', '4 guests · 1,590 sq.ft', '6 guests · 2,690 sq.ft', '20 guests · 1,500 sq. m'],
        ru: ['2 гостей · 495 кв. футов', '2 гостей · 645 кв. футов', '4 гостей · 785 кв. футов', '4 гостей · 1 590 кв. футов', '6 гостей · 2 690 кв. футов', '20 гостей · 1 500 кв. м'],
      },
    },
    ui: {
      root: '#homeRoomGrid',
      title: { key: 'data:ROOMS/0/title', sel: '#homeRoomGrid article:nth-of-type(1) h3' },
      nav: { key: 'data:I18N/{lang}/discoverOne', sel: '#homeRoomGrid article:nth-of-type(1) .btn-outline' },
      item: 'data:ROOMS/1/desc',
      langButton: '#langBtn',
      // suite-fireplace.jpg: 2 static images + ROOMS/0 and ROOMS/1 cards (home and catalogue grids) — the ROOMS/0 edit replaces 2 of 6
      photo: 'suite-fireplace',
      photoLeft: 4,
    },
  },
  {
    id: 'prism-flow',
    siteHtml: prismHtml,
    baseline: {
      html: '22:cee9c1a597e648c846220a407cbae27d004e940e490edb120167f502ebef76a7',
      php: '33:07d31fdcff888e431df10114455f641045689518dfe36a651e746344158b9e99',
      next: '56:6a8a4ee61c466f8d3598916e1e8cd0e8870d5a04ff358dbc9d4c9be282cc7983',
    },
    texts: 36,
    bridge: 50,
    // ASSETS.hero is only a copy of the static hero image's URL (the bridge slot edits that image): not a data slot
    photos: ['data:ASSETS/media', 'data:ASSETS/ai', 'data:ASSETS/publish'],
    pages: ['home', 'catalog', 'about', 'contact', 'product'],
    colors: ['--pf-bg', '--pf-surface', '--pf-text', '--pf-muted', '--pf-border', '--pf-coral', '--pf-coral-hover', '--pf-cobalt', '--pf-mint'],
    neutral: same('prism-flow'),
    // step numbers and prices are formatted by the code
    home: {
      total: 41, fromData: 34, neutralOnRu: 1,
      rest: {
        en: ['STEP 01', 'STEP 02', 'STEP 03', 'STEP 04', '$49.00 / mo', '$79.00 / mo', '$39.00 / mo'],
        ru: ['ЭТАП 01', 'ЭТАП 02', 'ЭТАП 03', 'ЭТАП 04', '$49.00 / мес', '$79.00 / мес', '$39.00 / мес'],
      },
    },
    ui: {
      root: '#pf-view-home',
      title: { key: 'data:STATIC_COPY/hero-title', sel: '#pf-view-home h1.pf-h1' },
      nav: { key: 'data:NODES/1/title', sel: '#pf-nodes-list .pf-node-btn:nth-of-type(2) div:nth-of-type(2)' },
      item: 'data:MODULES/1/desc',
      langButton: '[data-pf-lang="ru"]',
      langGroup: '[data-pf-lang]',
      photo: 'module-media',
    },
  },
  {
    id: 'forma-atelier',
    siteHtml: formaHtml,
    baseline: {
      html: '29:4e1004c9874e71bcf2a98cf658b6552f10c5ac8755e5ac19e62fc2ab4cd0d8ba',
      php: '40:d6c9c849379e3119256fb469cb689c4533cfad47e4f899e0dd5131ab2f2169ec',
      next: '63:0f4cfb44f51456672520039affec55c921da28a6c23f5952a018b24996549980',
    },
    // 17 texts of the page data and 86 texts written in the page code as `L('EN','RU')` (heading, intro, forms, story…)
    texts: 103,
    bridge: 18,
    // product photos: the script prefixes the value (`'assets/' + p.image`), so they are not offered as data slots
    photos: [],
    pages: ['home', 'catalog', 'story', 'contact', 'product'],
    colors: [],
    neutral: same('forma-atelier'),
    home: { total: 9, fromData: 9, neutralOnRu: 0, rest: { en: [], ru: [] } },
    ui: {
      root: '.fa-product-grid',
      title: { key: 'data:products/0/name', sel: '.fa-product-grid article:nth-of-type(1) .fa-product-name' },
      // (a product name opens its page; the material line stays in the grid)
      nav: { key: 'data:products/1/meta', sel: '.fa-product-grid article:nth-of-type(2) .fa-product-meta' },
      item: 'data:products/2/name',
      langButton: '[data-action="language"]',
      photo: 'orbit-lounge',
    },
  },
];
dataKeysSuite(CASES);
