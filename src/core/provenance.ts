/**
 * Withdrawn catalogue material. Templates that shipped before the 28.11.2026 rights audit carried a
 * real company's business facts and palette and real brand / venue names. Projects created from them
 * keep that text after the template is fixed, so the exporter refuses to ship it until it is replaced.
 *
 * Matching is deliberately narrow: exact phrases from the withdrawn templates (word-bounded), never
 * generic words such as a city name on their own, so a user's own content is not flagged.
 */
import type { Site, Theme } from './schema';
import { presetTheme } from './tokens';

type Tx = { en: string; ru: string };

export interface WithdrawnPhrase {
  /** Literal text as it appeared in the withdrawn template (matched case-sensitively, word-bounded). */
  find: string;
  /** Neutral replacement offered by "Replace with neutral text". */
  replace: Tx;
}

export interface WithdrawnRule {
  id: string;
  /** Why it may not be exported — shown to the user. */
  reason: Tx;
  phrases: WithdrawnPhrase[];
  /** Theme colours (primary, secondary, accent) taken from a third party; replaced by `palette.preset`. */
  palette?: { colors: [string, string, string]; preset: string };
}

const P = (find: string, en: string, ru = en): WithdrawnPhrase => ({ find, replace: { en, ru } });

export const WITHDRAWN: WithdrawnRule[] = [
  {
    id: 'third-party-company-facts',
    reason: {
      en: 'Withdrawn template "Northline Trade" (until 28.11.2026) repeated the facts, people and colours of a real trading company. Replace them with your own.',
      ru: 'Снятый шаблон «Northline Trade» (до 28.11.2026) повторял факты, людей и цвета реальной торговой компании. Замените их своими.',
    },
    phrases: [
      P('Northline Trade', 'Your Company', 'Ваша компания'),
      P('offices in Jakarta and Yerevan', 'our offices', 'нашими офисами'),
      P('офисами в Джакарте и Ереване', 'our offices', 'нашими офисами'),
      P('Founded over five years ago, we have grown from a regional sulfur trader into a multi-commodity house.', 'Tell the story of your company here.', 'Расскажите здесь историю вашей компании.'),
      P('Основанные более пяти лет назад, мы выросли из регионального трейдера серы в мультитоварный дом.', 'Tell the story of your company here.', 'Расскажите здесь историю вашей компании.'),
      P('physical volume per year', 'your key figure', 'ваш ключевой показатель'),
      P('физических объёмов в год', 'your key figure', 'ваш ключевой показатель'),
      P('trade finance arranged', 'your key figure', 'ваш ключевой показатель'),
      P('проектов торгового финансирования', 'your key figure', 'ваш ключевой показатель'),
      P('Speak Up', 'Reporting concerns', 'Сообщить о нарушении'),
      P('Arman Petrosyan', 'Team member', 'Сотрудник'), P('Арман Петросян', 'Team member', 'Сотрудник'),
      P('Dewi Santoso', 'Team member', 'Сотрудник'), P('Деви Сантосо', 'Team member', 'Сотрудник'),
      P('Lukas Brenner', 'Team member', 'Сотрудник'), P('Лукас Бреннер', 'Team member', 'Сотрудник'),
      P('Anna Sargsyan', 'Team member', 'Сотрудник'), P('Анна Саргсян', 'Team member', 'Сотрудник'),
    ],
    palette: { colors: ['#0D7A70', '#128C7E', '#B5E23B'], preset: 'emerald' },
  },
  {
    id: 'real-brands',
    reason: {
      en: 'Withdrawn template text (until 28.11.2026) used names of real brands, companies or venues. Replace them with your own or fictional names.',
      ru: 'Текст снятых шаблонов (до 28.11.2026) использовал названия реальных брендов, компаний или площадок. Замените их своими или вымышленными.',
    },
    phrases: [
      P('Flowboard', 'Your product', 'Ваш продукт'),
      P('Ledgerly', 'Client name', 'Название клиента'),
      P('Lumen', 'Client name', 'Название клиента'),
      P('Codepath Academy', 'Your school', 'Ваша школа'),
      P('Lisbon Congress Centre', 'Your venue', 'Ваша площадка'),
      P('Brightside Studio', 'Your studio', 'Ваша студия'),
      P('Fieldnotes', 'Your publication', 'Ваше издание'),
      ...['Contoso', 'Northwind', 'Fabrikam', 'Globex', 'Initech'].map((n) => P(n, 'Client name', 'Название клиента')),
    ],
  },
];

export interface WithdrawnHit {
  rule: string;
  reason: Tx;
  /** The withdrawn text found, or the palette. */
  match: string;
  /** Human-readable place: "Page /about › Team › items 1 › name (ru)". */
  where: string;
  /** For "Go to": the page and section that hold it (null for site-wide places). */
  pageId: string | null;
  sectionId: string | null;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// \b is ASCII-only in JS; use explicit letter look-arounds so Cyrillic phrases are bounded too.
const re = (s: string) => new RegExp(`(?<![\\p{L}\\p{N}])${esc(s)}(?![\\p{L}\\p{N}])`, 'gu');
const COMPILED = WITHDRAWN.map((r) => ({ r, phrases: r.phrases.map((p) => ({ p, rx: re(p.find) })) }));

/** Fields that are identifiers or binary payloads, never visible copy. */
const SKIP = new Set(['id', 'slug', 'path', 'mime', 'type', 'variant', 'preset', 'icon', 'src', '$schema']);

interface Place { pageId: string | null; sectionId: string | null; where: string }

function walk(v: unknown, path: string[], place: Place, visit: (s: string, path: string[], place: Place) => string | void): unknown {
  if (typeof v === 'string') { const out = visit(v, path, place); return out === undefined ? v : out; }
  if (Array.isArray(v)) {
    let changed = false;
    const arr = v.map((x, i) => { const y = walk(x, [...path, String(i + 1)], place, visit); if (y !== x) changed = true; return y; });
    return changed ? arr : v;
  }
  if (v && typeof v === 'object') {
    let changed = false;
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if (SKIP.has(k)) { out[k] = x; continue; }
      const y = walk(x, [...path, k], place, visit);
      if (y !== x) changed = true;
      out[k] = y;
    }
    return changed ? out : v;
  }
  return v;
}

const pageLabel = (slug: string) => `/${slug}`;

/** Walk every visible text of a site with its place; `visit` may return a replacement string. */
function mapTexts(site: Site, visit: (s: string, path: string[], place: Place) => string | void): Site {
  const P0: Place = { pageId: null, sectionId: null, where: '' };
  const at = (where: string, extra: Partial<Place> = {}): Place => ({ ...P0, where, ...extra });
  const header = site.layout.header ? walk(site.layout.header.props, [], at('Header'), visit) : null;
  const footer = site.layout.footer ? walk(site.layout.footer.props, [], at('Footer'), visit) : null;
  const pages = site.pages.map((pg) => {
    const base = `Page ${pageLabel(pg.slug)}`;
    const title = walk(pg.title, ['title'], at(base, { pageId: pg.id }), visit) as Site['pages'][number]['title'];
    const description = walk(pg.description, ['description'], at(base, { pageId: pg.id }), visit) as Site['pages'][number]['description'];
    const sections = pg.sections.map((s, i) => {
      const props = walk(s.props, [], at(`${base} › ${i + 1}. ${s.type}`, { pageId: pg.id, sectionId: s.id }), visit) as typeof s.props;
      return props === s.props ? s : { ...s, props };
    });
    return title === pg.title && description === pg.description && sections.every((s, i) => s === pg.sections[i]) ? pg : { ...pg, title, description, sections };
  });
  const collections = site.collections.map((c) => {
    const items = c.items.map((it) => { const data = walk(it.data, [], at(`Collection ${c.id} › ${it.slug}`), visit) as typeof it.data; return data === it.data ? it : { ...it, data }; });
    const label = walk(c.label, ['label'], at(`Collection ${c.id}`), visit) as typeof c.label;
    return items.every((x, i) => x === c.items[i]) && label === c.label ? c : { ...c, items, label };
  });
  const forms = walk(site.forms, [], at('Forms'), visit) as Site['forms'];
  const navigation = walk(site.navigation, [], at('Site menu'), visit) as Site['navigation'];
  const name = walk(site.meta.name, ['name'], at('Project'), visit) as string;
  const organization = walk(site.seo.organization, [], at('SEO › Organization'), visit) as Site['seo']['organization'];
  return {
    ...site,
    meta: name === site.meta.name ? site.meta : { ...site.meta, name },
    seo: organization === site.seo.organization ? site.seo : { ...site.seo, organization },
    navigation, forms, pages, collections,
    layout: {
      header: site.layout.header && header !== site.layout.header.props ? { ...site.layout.header, props: header as Record<string, unknown> } : site.layout.header,
      footer: site.layout.footer && footer !== site.layout.footer.props ? { ...site.layout.footer, props: footer as Record<string, unknown> } : site.layout.footer,
    },
  };
}

const palette = (t: Theme) => [t.colors.primary, t.colors.secondary, t.colors.accent].map((c) => c.toUpperCase()).join(' ');

/** Every place where the site still holds withdrawn material. Empty = free to export. */
export function findWithdrawn(site: Site): WithdrawnHit[] {
  const hits: WithdrawnHit[] = [];
  mapTexts(site, (s, path, place) => {
    for (const { r, phrases } of COMPILED) for (const { p, rx } of phrases) {
      rx.lastIndex = 0;
      if (rx.test(s)) hits.push({ rule: r.id, reason: r.reason, match: p.find, where: [place.where, path.join(' › ')].filter(Boolean).join(' › '), pageId: place.pageId, sectionId: place.sectionId });
    }
  });
  for (const r of WITHDRAWN) if (r.palette && palette(site.theme) === r.palette.colors.join(' ').toUpperCase()) {
    hits.push({ rule: r.id, reason: r.reason, match: r.palette.colors.join(' '), where: 'Theme › colours', pageId: null, sectionId: null });
  }
  return hits;
}

/**
 * Replace every withdrawn phrase with neutral text (in the field's own language) and a withdrawn
 * palette with the named preset's colours. Nothing else changes.
 */
export function replaceWithdrawn(site: Site): Site {
  const locales = new Set(site.meta.locales);
  const fallback = site.meta.defaultLocale === 'ru' ? 'ru' : 'en';
  let out = mapTexts(site, (s, path) => {
    const last = path[path.length - 1] ?? '';
    const lang: 'en' | 'ru' = locales.has(last) ? (last === 'ru' ? 'ru' : 'en') : fallback;
    let t = s;
    for (const { phrases } of COMPILED) for (const { p, rx } of phrases) t = t.replace(rx, p.replace[lang]);
    return t === s ? undefined : t;
  });
  for (const r of WITHDRAWN) if (r.palette && palette(out.theme) === r.palette.colors.join(' ').toUpperCase()) {
    out = { ...out, theme: { ...out.theme, colors: { ...presetTheme(r.palette.preset).colors } } };
  }
  return out;
}

export class WithdrawnMaterialError extends Error {
  constructor(readonly hits: WithdrawnHit[]) {
    super(`Export blocked: the project still contains withdrawn template material (${hits.length} place(s)): ${[...new Set(hits.map((h) => h.match))].slice(0, 5).join(', ')}`);
    this.name = 'WithdrawnMaterialError';
  }
}
