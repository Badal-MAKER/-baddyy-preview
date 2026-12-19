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
      html: '21:f63e4b33791d6c53d3ccb242bb6afadae0a30a1d5753a52ac77a201bc4a0992c',
      php: '32:d6245f43da855cbe65989fc1d08a6a5968c4507e7cd340c9dd2be176e0bac026',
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
    ruStart: 'button',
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
      html: '22:b9e94453127acf7e101d37d468688732fe1f8ed9719e4c4b70d631f19ac59755',
      php: '33:6c10ca041977ebc38e9e319c521693c0166fc3d5085cbe9ba0e4e199345bf20c',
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
    ruStart: 'button',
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
      html: '29:78c2d4f64b117aaded0375fbd4ba1c607b4e2dc463db10d38bcff7f49e1c88bd',
      php: '40:fa2a0b6e519139166e28edca7129e8c33ab582f06626d33302662e726452eb6b',
      next: '63:0f4cfb44f51456672520039affec55c921da28a6c23f5952a018b24996549980',
    },
    texts: 17,
    bridge: 18,
    // product photos: the script prefixes the value (`'assets/' + p.image`), so they are not offered as data slots
    photos: [],
    pages: ['home', 'catalog', 'story', 'contact', 'product'],
    colors: [],
    neutral: same('forma-atelier'),
    // the cart button label is a literal in the card code
    home: { total: 9, fromData: 6, neutralOnRu: 0, rest: { en: ['Add +', 'Add +', 'Add +'], ru: ['Добавить +', 'Добавить +', 'Добавить +'] } },
    ruStart: 'button',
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
