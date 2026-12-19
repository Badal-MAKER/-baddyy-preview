// Stage 3.2 / 3.2a: TemplateAdapter on main-port page copies — pilot chroma-live, pack 1 nova-pulse-landing + valmont-palace.
// The checks live in tests/helpers/main-port-adapter.ts; digests of the untouched exports are taken on source before each
// template got its adapter (ae0617e for chroma-live, 53a8ef0 for pack 1).
import { adapterSuite, type AdapterCase } from './helpers/main-port-adapter';

const CASES: AdapterCase[] = [
  {
    id: 'chroma-live',
    baseline: {
      html: '27:aba626a0f98fe489857a54089ee56bb54d8d57bb46750d7c1066d6aa17727685',
      php: '38:c7fefa6730d058433906cd15ccb1547c81ba425033e499cd3bba22d9114497d6',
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
      html: '24:2c2b9dabd45782fec985087f0f6b46d0f49afa1b6db8fb367c319fd733e90d84',
      php: '35:b9b6d0954e3a429a0cf3f40c9c5a4e22af170055bafe3292608a54e6981bf295',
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
      html: '21:f63e4b33791d6c53d3ccb242bb6afadae0a30a1d5753a52ac77a201bc4a0992c',
      php: '32:d6245f43da855cbe65989fc1d08a6a5968c4507e7cd340c9dd2be176e0bac026',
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
