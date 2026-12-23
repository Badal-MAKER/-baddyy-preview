// Stage 3.2 / 3.2a: TemplateAdapter on main-port page copies — pilot chroma-live, pack 1 nova-pulse-landing + valmont-palace.
// The checks live in tests/helpers/main-port-adapter.ts; digests of the untouched exports are taken on source before each
// template got its adapter (ae0617e for chroma-live, 53a8ef0 for pack 1).
import { adapterSuite, type AdapterCase } from './helpers/main-port-adapter';

const CASES: AdapterCase[] = [
  {
    id: 'chroma-live',
    baseline: {
      html: '27:5d40a91ef14c60b0ba92b98bce555df46b92ccf0b8b28f0958468c63f85a8488',
      php: '38:b6ae0093c66f755c125d5121e5b07da563550f9f0fbc6d6550272501024dce9b',
      next: '61:abc517296fff4201c1d329f77ab45802cad83c4ac3877f9004ffb91ba7c398e8',
    },
    photos: ['main-stage', 'home-elena', 'home-marcus', 'home-amira', 'venue-atrium'],
    pages: ['home', 'schedule', 'speakers', 'venue', 'tickets'],
    textKey: 'nav.schedule',
    langButton: '[data-lang="ru"]',
    color: '--accent-violet',
    hide: 'tickets',
  },
  {
    id: 'nova-pulse-landing',
    baseline: {
      html: '24:50d20dbe05327ae94f6b499df5cf79923266d0acd80c4cfa0fd0b3d13acebd56',
      php: '35:ae4a01ac8875f1e239aa3e779fb018eb266c4dceda5cb4cdc4fc327cff6fa350',
      next: '58:9ff5371ab3bda63231e6e5577485f7753d4d916bde34d811a2c5c0c729fffc17',
    },
    photos: ['hero-visual'],
    pages: ['home', 'features', 'pricing', 'cases', 'contact'],
    textKey: 'nav_features',
    langButton: '#np-lang-toggle',
    color: '--np-bg',
    hide: 'pricing',
  },
  {
    id: 'valmont-palace',
    baseline: {
      html: '21:51dcf3ef31cc10760019023abab00dd4be8066401ab31ead832a2626a71cbcb0',
      php: '32:808175296ebf9ec013795e8c53256727159b2ce9cd9ada0651b7efb7e2014abd',
      next: '55:8aeddcfd6d8953017a98a1963ad02fc37345f1d73808f78413091e11620f463f',
    },
    // Every photo of the static markup is reused by the room cards the page script renders: no fixed slot (Stage 3.2c).
    photos: [],
    pages: ['home', 'offer', 'suites', 'chalet', 'dining', 'spa', 'suite'],
    textKey: 'navSuites',
    langButton: '#langBtn',
    color: '--bg',
    hide: 'chalet',
  },
];

adapterSuite(CASES);
