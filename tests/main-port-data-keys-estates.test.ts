// Stage 3.2c / 3.2d: data keys on the main-port real-estate pair — the page script renders everything from its JS data
// (CONFIG, DICT, FALLBACK). Checks: tests/helpers/data-keys-suite.ts. Baselines: untouched exports on source edebddf.
import auraHtml from '../src/catalogue/main-port/aura-skyline/site.html?raw';
import solarisHtml from '../src/catalogue/main-port/solaris-riviera/site.html?raw';
import { dataKeysSuite, type DataKeysCase } from './helpers/data-keys-suite';

const ui = (photo: string): DataKeysCase['ui'] => ({
  root: '#app',
  title: { key: 'data:CONFIG/title', sel: 'h1[data-baddy-edit="heroTitle"]' },
  nav: { key: 'data:DICT/catalog', sel: 'nav [data-page="catalog"]' },
  item: 'data:CONFIG/items/0/name',
  brand: { key: 'data:CONFIG/brand', sel: '.brand [data-baddy-edit="brand"]' },
  langButton: '[data-action="language"]',
  photo,
});
const neutral = ['data:CONFIG/brand', ...[0, 1, 2, 3, 4, 5].map((i) => `data:CONFIG/items/${i}/location`)];
const pages = ['home', 'catalog', 'detail', 'invest', 'booking'];
const colors = ['--bg', '--ink', '--muted', '--accent', '--blue', '--line'];

const CASES: DataKeysCase[] = [
  {
    id: 'aura-skyline',
    siteHtml: auraHtml,
    baseline: {
      html: '18:04e60c56463827dacb3bc9dcd5c4d9f9ebb34e237b02a40149e79f6cccdf44c8',
      php: '29:2b48cce9c315aaa3a7c7222203f8793b07d0c723e078dc3d6caf26ecb7079d89',
      next: '52:52d46a4d29121a48aede1d18f23c173f18a06711dcc0fd60eef8cebfcadb5b16',
    },
    texts: 98,
    photos: ['data:FALLBACK'],
    pages,
    colors,
    neutral,
    // 63 script-rendered texts on the home page: 59 from data keys; 4 are numbers with a code literal ('L' + floor, '/ mo').
    home: { total: 63, fromData: 59, neutralOnRu: 8, rest: { en: ['$38,400 / mo', 'L84', 'L76', 'L68'], ru: ['38 400 $ / мес', 'L84', 'L76', 'L68'] } },
    ui: ui('aura-hero'),
  },
  {
    id: 'solaris-riviera',
    siteHtml: solarisHtml,
    baseline: {
      html: '18:ab85051ec60595043357b39e4313192e264e221e259f243accefea83c66086dc',
      php: '29:cb7c240dff91658901aba5067a19294791c25039bfeb7350cfc65ca628d94b13',
      next: '52:7976a1051872d2d413f643e55862a43c92d5d55fb2249c9060651f7dbad1fd85',
    },
    texts: 89,
    photos: ['data:FALLBACK'],
    pages,
    colors,
    neutral,
    home: { total: 50, fromData: 50, neutralOnRu: 8, rest: { en: [], ru: [] } },
    ui: ui('solaris-hero'),
  },
];

dataKeysSuite(CASES);
