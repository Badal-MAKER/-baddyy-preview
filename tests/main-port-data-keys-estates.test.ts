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
      html: '18:4927b987bf2c98496c5e90279d72acc9555db74a726e059ce9b40fe49c0b8bfb',
      php: '29:b61e624f85e8ddcfc5a86644f62898114ec210b7251e6a8816b902a54c8aa39c',
      next: '52:fcbecf4e726e6b43b9a8c4dbffb5433f9e06f00c239e30d6ec0e846b345b8334',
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
      html: '18:52d3383a1b24677a8f3d63e8447e96963cec25f62cff62d91f509da741866be5',
      php: '29:bcdb44d03c3466573731e154dae17197dc240cedce3a917cb363ac4861fc0172',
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
