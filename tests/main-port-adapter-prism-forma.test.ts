// Stage 3.2a, pack 2: TemplateAdapter on prism-flow and forma-atelier (checks: tests/helpers/main-port-adapter.ts).
// Digests of the untouched exports are taken on source 53a8ef0, before the two templates got their adapter.
import { adapterSuite, type AdapterCase } from './helpers/main-port-adapter';

const CASES: AdapterCase[] = [
  {
    id: 'prism-flow',
    baseline: {
      html: '22:b9e94453127acf7e101d37d468688732fe1f8ed9719e4c4b70d631f19ac59755',
      php: '33:6c10ca041977ebc38e9e319c521693c0166fc3d5085cbe9ba0e4e199345bf20c',
      next: '56:6a8a4ee61c466f8d3598916e1e8cd0e8870d5a04ff358dbc9d4c9be282cc7983',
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
      html: '29:78c2d4f64b117aaded0375fbd4ba1c607b4e2dc463db10d38bcff7f49e1c88bd',
      php: '40:fa2a0b6e519139166e28edca7129e8c33ab582f06626d33302662e726452eb6b',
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
