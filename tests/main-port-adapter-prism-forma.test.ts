// Stage 3.2a, pack 2: TemplateAdapter on prism-flow and forma-atelier (checks: tests/helpers/main-port-adapter.ts).
// Digests of the untouched exports are taken on source 53a8ef0, before the two templates got their adapter.
import { adapterSuite, type AdapterCase } from './helpers/main-port-adapter';

const CASES: AdapterCase[] = [
  {
    id: 'prism-flow',
    baseline: {
      html: '22:2d37caac6b420e52c60a256fc661d3a189feceff7edbaa8823e9388380f93a33',
      php: '33:6bffd3e99562ab697efd077812e6fa8cee5407f4b6f1734ea16df57b485a7df1',
      next: '56:41f13732d5543b30049eede0adac6c1fc3d2319150775cbd9dbab46f87444c6a',
    },
    // The hero photo of the static markup is a fixed slot: the page script only lists its URL (ASSETS.hero) and never sets it.
    photos: ['hero-canvas'],
    pages: ['home', 'catalog', 'about', 'contact', 'product'],
    textKey: 'nav_catalog',
    langButton: '[data-pf-lang="ru"]',
    color: '--pf-coral',
    hide: 'catalog',
  },
  {
    id: 'forma-atelier',
    baseline: {
      html: '29:4e1004c9874e71bcf2a98cf658b6552f10c5ac8755e5ac19e62fc2ab4cd0d8ba',
      php: '40:d6c9c849379e3119256fb469cb689c4533cfad47e4f899e0dd5131ab2f2169ec',
      next: '63:0f4cfb44f51456672520039affec55c921da28a6c23f5952a018b24996549980',
    },
    // The page script renders the catalogue, the photos and most texts from its data: only the static shell has stable keys,
    // and the colours are oklch() (the global theme still applies). Full editing needs data keys (Stage 3.2c).
    photos: [],
    pages: ['home', 'catalog', 'story', 'contact', 'product'],
    textKey: 'nav.catalog',
    langButton: '[data-action="language"]',
    hide: 'story',
  },
];

adapterSuite(CASES);
