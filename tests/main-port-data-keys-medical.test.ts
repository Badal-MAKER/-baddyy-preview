// Stage 3.2e: data keys on the main-port medical trio — the page script renders from the JSON data element
// `#<id>-data` (copy, items, images). Checks: tests/helpers/data-keys-suite.ts. Baselines: untouched exports on source edebddf.
import luminHtml from '../src/catalogue/main-port/lumin-dental/site.html?raw';
import medcoreHtml from '../src/catalogue/main-port/medcore-tech/site.html?raw';
import solisHtml from '../src/catalogue/main-port/solis-med/site.html?raw';
import { kitFor } from '../src/catalogue/estates/kit';
import '../src/catalogue';
import { dataKeysSuite, type DataKeysCase } from './helpers/data-keys-suite';

const k = (id: string, p: string) => `data:#${id}-data/${p}`;
const ui = (id: string, route: string, label: string, item: string, photo: string): DataKeysCase['ui'] => ({
  root: '',
  title: { key: k(id, 'copy/heroTitle'), sel: 'h1[data-bind-path="copy.heroTitle"]' },
  nav: { key: k(id, `copy/${label}`), sel: `nav [data-route="${route}"]` },
  item: k(id, item),
  brand: { key: k(id, 'brand'), sel: '.brand [data-bind-path="brand"]' },
  langButton: '.lang [data-lang="ru"]',
  langGroup: '.lang',
  photo,
});
const colors = ['--m-bg', '--m-surface', '--m-soft', '--m-ink', '--m-muted', '--m-primary', '--m-hover', '--m-accent', '--m-accent-ink'];
const same = (id: string) => kitFor(id)!.manifest.texts.filter((t) => t.en === t.ru).map((t) => t.k);
const count = (id: string) => kitFor(id)!.manifest.texts.length;

const CASES: DataKeysCase[] = [
  {
    id: 'lumin-dental',
    siteHtml: luminHtml,
    baseline: {
      html: '25:643f6f05b6bc1ba0807c9479922dc009a6dbcc09057849c1d927ff8eb7a82215',
      php: '36:d2e6f25c0524a22657060606543b0c8413553b83ff83df08e211004559fd0bb8',
      next: '59:194617fea7bc724295b0cc3a4ccfe640b338b0d5176d14ae761e1ca3ab001bc7',
    },
    texts: 106,
    photos: ['hero', 'service1', 'service2', 'space'].map((n) => k('lumin-dental', `images/${n}/src`)),
    pages: ['home', 'treatments', 'calculator', 'booking'],
    colors,
    neutral: [],
    // one text with inline markup on the home page: after the edit it is one more plain text
    home: { total: 97, afterTotal: 98, fromData: 98, neutralOnRu: 6, rest: { en: [], ru: [] } },
    ui: ui('lumin-dental', 'treatments', 'treatments', 'items/veneers/name', 'hero-editorial-v2'),
  },
  {
    id: 'medcore-tech',
    siteHtml: medcoreHtml,
    baseline: {
      html: '25:6bc92d9689c82e42767483b5d4ed1eca582907dab4023eee43582f94df93c4f2',
      php: '36:05be5e074bd14b2b7a96a7e813ede3ae9c3833187794e8dbada8d406b1a8a4eb',
      next: '59:0604fe6597103bec4e7b1974f4dcc104549ea4b139c5ef305ea63fe5e476ce64',
    },
    texts: 98,
    photos: ['hero', 'service1', 'service2', 'space'].map((n) => k('medcore-tech', `images/${n}/src`)),
    pages: ['home', 'catalog', 'specs', 'quote'],
    colors,
    neutral: [],
    // 'TECHNICAL STUDIO' / 'ИНЖЕНЕРНАЯ СТУДИЯ' is a literal in the page code (equipment kind), not data
    home: { total: 91, fromData: 90, neutralOnRu: 8, rest: { en: ['TECHNICAL STUDIO'], ru: ['ИНЖЕНЕРНАЯ СТУДИЯ'] } },
    ui: ui('medcore-tech', 'catalog', 'catalog', 'items/u7/name', 'hero'),
  },
  {
    id: 'solis-med',
    siteHtml: solisHtml,
    baseline: {
      html: '25:9b41f82bcf6d80225f52f14b7ac754783c18b2b9a10d9816260d5d487db83e63',
      php: '36:a96e1583d9e9722a1dcd64104bfbd13a420f2211b1ca4bd4a3b909655f4643f1',
      next: '59:e6f4cd128f53271e7f61ffbcf107c6fee566441de640d5ca81384a97a4d6cc97',
    },
    texts: 131,
    photos: ['hero', 'service2', 'space'].map((n) => k('solis-med', `images/${n}/src`)),
    pages: ['home', 'diagnostics', 'checkups', 'doctors', 'booking'],
    colors,
    neutral: [],
    home: { total: 103, fromData: 103, neutralOnRu: 6, rest: { en: [], ru: [] } },
    ui: ui('solis-med', 'diagnostics', 'catalog', 'items/balance/name', 'hero'),
  },
];
for (const c of CASES) c.neutral = same(c.id);
for (const c of CASES) if (count(c.id) !== c.texts) throw new Error(`${c.id}: ${count(c.id)} texts`);

dataKeysSuite(CASES);
