/**
 * Capability Manifest v1 (Master Plan Stage 3.1, HANDOVER §3 item 3 and §10).
 *
 * For every catalogue template it states what the owner can really edit, derived from the code and the rendered
 * output instead of being written by hand:
 *
 *   none         the capability is not offered for this template;
 *   declared     the template says it supports it, but the rendered output does not show it (a gap to fix);
 *   implemented  the editor markup / kit manifest / section fields provide it;
 *   verified     an edit made through the same core operation as the editor reaches the exported HTML
 *                (`verifyCapabilities`, run for every template by tests/capability-manifest.test.ts in CI).
 *
 * Engines (the four Stage 3 pilots of TemplateAdapter):
 *   core          sections from the core library (props, add/remove/reorder);
 *   kit           single-file template with a Kit manifest (`registerKit`): text keys, photo slots, colours;
 *   wb-field      a template-bound renderer whose fields are registered in SECTIONS (`variants: [id]`);
 *   legacy-theme  a template-bound renderer without registered fields (custom markup), including the main-port
 *                 templates that still render a static copy of the published page.
 *
 * Nothing here is imported by the app: it is used by tests and scripts only.
 */
import {
  BOUND_VARIANTS, renderDocument, SCHEMA_VERSION, SECTIONS, setPath, setText, templateExports, templateVersion,
  type ExportTarget, type Section, type SectionType, type Site, type TemplateInfo,
} from '../../core';
import { passportCopy } from '../../export/passport';
import { kitFor } from '../estates/kit';
import { EXPORT_DELIVERY, nextPagesOf } from './export-doctor';
import { MAIN_PORT_IDS } from '../main-port/specs';

export const CAPABILITY_MANIFEST_VERSION = 1 as const;

export const STATUSES = ['none', 'declared', 'implemented', 'verified'] as const;
export type CapabilityStatus = (typeof STATUSES)[number];
export const ENGINES = ['core', 'kit', 'wb-field', 'legacy-theme'] as const;
export type Engine = (typeof ENGINES)[number];
export const CAPABILITIES = ['texts', 'photos', 'sections', 'theme', 'forms', 'routes', 'stableIds'] as const;
export type CapabilityName = (typeof CAPABILITIES)[number];

export interface Capability {
  status: CapabilityStatus;
  /** How many editable units back the status (fields, slots, forms, pages…). */
  count: number;
  /** Set once `verifyCapabilities` proved the edit end to end. */
  verifiedBy?: { check: string; target: ExportTarget; locale: string };
}

export interface HostingNeeds {
  html: string;
  php: string;
  /** Next.js export without /admin: pages are `force-static`, the `/api/lead` route still needs a Node.js server. */
  nextStatic: string;
  /** Next.js export with /admin: `force-dynamic` pages and a persistent disk for data/. */
  nextDynamic: string;
}

export interface TemplateCapabilities {
  templateId: string;
  engine: Engine;
  /** True for the main-port templates that still render a static copy of the published page (Stage 2.1 gap). */
  staticPort: boolean;
  schemaVersion: number;
  /** Stage 3.3: the template's version (sites record it in meta.templateVersion) and its migration steps. */
  templateVersion: number;
  migrations: number;
  locales: string[];
  routes: string[];
  editing: Record<CapabilityName, Capability>;
  exports: ExportTarget[];
  hosting: HostingNeeds;
  /** Storage class, /admin and e-mail transport per format (HANDOVER §10; the Export Doctor warns from the same facts). */
  delivery: typeof EXPORT_DELIVERY;
  /** Next.js pages: rendered live from site.json (`react`) or pre-rendered at export (`prerendered`: /admin cannot change them). */
  nextPages: 'react' | 'prerendered';
  forms: string[];
  warnings: string[];
}

export interface CapabilityManifest {
  manifestVersion: typeof CAPABILITY_MANIFEST_VERSION;
  schemaVersion: number;
  /** Known gaps that apply to the whole catalogue. */
  gaps: string[];
  templates: TemplateCapabilities[];
}

/** Gaps of the catalogue as a whole (kept here so the manifest states them instead of a document). */
export const CATALOGUE_GAPS = [
  'The PHP and Next.js server core has no version marker yet (Stage 5: core versioning and integrity).',
] as const;

const EDIT_TOKEN = 'WbCapabilityCheck7319';
const PHOTO_TOKEN = 'wbcapabilityphoto7319';
const THEME_TOKEN = '#13a5c7';

export function sectionsOf(site: Site): Section[] {
  return [...site.pages.flatMap((p) => p.sections), site.layout.header, site.layout.footer].filter((s): s is Section => !!s);
}

export function mapSection(site: Site, id: string, change: (s: Section) => Section): Site {
  const one = (s: Section | null) => (s && s.id === id ? change(s) : s);
  return {
    ...site,
    pages: site.pages.map((p) => ({ ...p, sections: p.sections.map((s) => one(s)!) })),
    layout: { header: one(site.layout.header), footer: one(site.layout.footer) },
  };
}

export function renderAll(site: Site, target: 'preview' | 'html' | 'php', editable = false, locale = site.meta.defaultLocale): string {
  return site.pages.map((page) => renderDocument(site, page, { target, locale, editable })).join('\n');
}

export const fieldsFor = (s: Section) => (SECTIONS[s.type as SectionType]?.fields ?? []).filter((f) => f.variants?.includes(s.variant));
const isBound = (s: Section) => !!BOUND_VARIANTS[s.type as SectionType]?.has(s.variant);

/** The editor markers the preview renders: `data-wb-field="<section>|<path>"`, split into text and image markers. */
export function editorMarkers(site: Site) {
  const html = renderAll(site, 'preview', true);
  const all = [...html.matchAll(/<([a-z0-9]+)\b[^>]*?\sdata-wb-field="([^"|]+)\|([^"]+)"/gi)].map((m) => ({ tag: m[1]!.toLowerCase(), section: m[2]!, path: m[3]! }));
  return { text: all.filter((m) => m.tag !== 'img'), image: all.filter((m) => m.tag === 'img') };
}

export function detectEngine(site: Site): Engine {
  const sections = sectionsOf(site);
  if (sections.some((s) => kitFor(s.variant))) return 'kit';
  const bound = sections.filter(isBound);
  if (!bound.length) return 'core';
  return bound.some((s) => fieldsFor(s).length) ? 'wb-field' : 'legacy-theme';
}

/** Core sections bind a form with `data-wb-form`, template scripts with the lead contract `data-lead`. */
function formBound(out: string, id: string): boolean {
  return out.includes(`data-wb-form="${id}"`) || out.includes(`data-lead="${id}"`);
}

function hostingNeeds(): HostingNeeds {
  return {
    html: passportCopy('html', 'en').requirements,
    php: passportCopy('php', 'en').requirements,
    nextStatic: `${passportCopy('next', 'en').requirements} Without /admin the pages are force-static; the /api/lead route still runs on Node.js.`,
    nextDynamic: `${passportCopy('next', 'en').requirements} With /admin the pages are force-dynamic and data/ must be on a persistent disk.`,
  };
}

/** Facts from the code and the rendered output; statuses stop at `implemented` until `verifyCapabilities` runs. */
export function describeTemplate(template: TemplateInfo, site: Site = template.build()): TemplateCapabilities {
  const engine = detectEngine(site);
  const sections = sectionsOf(site);
  const kitSection = sections.find((s) => kitFor(s.variant));
  const kit = kitSection ? kitFor(kitSection.variant)! : null;
  const markers = editorMarkers(site);
  const fieldDefs = sections.flatMap(fieldsFor);
  const textUnits = kit ? kit.manifest.texts.length : Math.max(markers.text.length, fieldDefs.filter((f) => f.kind === 'text').length);
  const photoUnits = kit ? kit.manifest.photos.length : Math.max(markers.image.length, fieldDefs.filter((f) => f.kind === 'image').length);
  const exported = renderAll(site, 'html');
  const unrendered = site.forms.filter((f) => !formBound(exported, f.id)).map((f) => f.id);
  const photosShown = /<img\b|background-image\s*:\s*url\(/i.test(exported);
  const multiSection = site.pages.some((p) => p.sections.length > 1);
  const textDerivedKeys = kit ? kit.manifest.texts.filter((t) => t.k.startsWith('txt:')).length : 0;
  const status = (on: boolean): CapabilityStatus => (on ? 'implemented' : 'none');
  const editing: Record<CapabilityName, Capability> = {
    texts: { status: status(textUnits > 0), count: textUnits },
    photos: { status: status(photoUnits > 0), count: photoUnits },
    sections: { status: status(multiSection), count: Math.max(...site.pages.map((p) => p.sections.length)) },
    theme: { status: 'implemented', count: Object.keys(site.theme.colors).length },
    forms: { status: !site.forms.length ? 'none' : unrendered.length ? 'declared' : 'implemented', count: site.forms.length },
    routes: { status: status(site.pages.length > 1), count: site.pages.length },
    stableIds: { status: status(textUnits > 0 && textDerivedKeys === 0), count: textUnits - textDerivedKeys },
  };
  const staticPort = (MAIN_PORT_IDS as readonly string[]).includes(template.id) && textUnits === 0;
  const warnings: string[] = [];
  if (staticPort) warnings.push('Static copy of the published page: texts and photos are not editable yet (Stage 3 TemplateAdapter pilot).');
  else if (!textUnits) warnings.push('Texts are not editable in this template.');
  if (photosShown && !photoUnits) warnings.push('The page shows photos that cannot be replaced in the editor.');
  if (textDerivedKeys) warnings.push(`${textDerivedKeys} text keys are derived from the text itself (txt:): an edited source text loses the owner's change.`);
  if (!site.forms.length) warnings.push('No lead form: exports collect no requests.');
  if (unrendered.length) warnings.push(`Forms defined but not rendered on any page: ${unrendered.join(', ')}.`);
  const nextPages = nextPagesOf(template.id);
  if (nextPages === 'prerendered' && templateExports(template).includes('next')) warnings.push('Next.js export serves pages pre-rendered at export time: /admin cannot change their texts or SEO.');
  return {
    templateId: template.id,
    engine,
    staticPort,
    schemaVersion: SCHEMA_VERSION,
    templateVersion: templateVersion(template),
    migrations: template.migrations?.length ?? 0,
    locales: [...site.meta.locales],
    routes: site.pages.map((p) => '/' + p.slug),
    editing,
    exports: [...templateExports(template)],
    hosting: hostingNeeds(),
    delivery: EXPORT_DELIVERY,
    nextPages,
    forms: site.forms.map((f) => f.id),
    warnings,
  };
}

const CHECK = 'tests/capability-manifest.test.ts';

/**
 * Proves the implemented capabilities end to end and upgrades them to `verified`:
 * - texts: the first editable text (the first editor marker, kit text key or registered text field) is changed with
 *   the editor's `setText` and must appear in the exported HTML;
 * - photos: the first photo marker / kit slot / image field gets a new `src` that must appear in the exported HTML;
 * - theme: a new primary colour must reach the exported HTML;
 * - forms: every form must be bound in the HTML and PHP exports (`data-wb-form` or the lead contract `data-lead`).
 * A capability that is implemented but fails its check is downgraded to `declared` and the failure is returned.
 */
export function verifyCapabilities(template: TemplateInfo, entry: TemplateCapabilities, site: Site = template.build()): { entry: TemplateCapabilities; failures: string[] } {
  const out = structuredClone(entry);
  const failures: string[] = [];
  const locale = site.meta.defaultLocale;
  const by = (target: ExportTarget) => ({ check: CHECK, target, locale });
  const sections = sectionsOf(site);
  const kitSection = sections.find((s) => kitFor(s.variant));
  const kit = kitSection ? kitFor(kitSection.variant)! : null;
  const markers = editorMarkers(site);
  const before = renderAll(site, 'html');
  const settle = (name: CapabilityName, ok: boolean, target: ExportTarget = 'html') => {
    if (out.editing[name].status !== 'implemented') return;
    if (ok) out.editing[name] = { ...out.editing[name], status: 'verified', verifiedBy: by(target) };
    else { out.editing[name] = { ...out.editing[name], status: 'declared' }; failures.push(`${entry.templateId}: ${name} edit does not reach the export`); }
  };

  // Texts.
  let textTarget: [string, string] | null = null;
  if (kit && kitSection && kit.manifest.texts[0]) textTarget = [kitSection.id, 'kit.t.' + kit.manifest.texts[0].k];
  else if (markers.text[0]) textTarget = [markers.text[0].section, markers.text[0].path];
  else {
    const owner = sections.find((s) => fieldsFor(s).some((f) => f.kind === 'text'));
    const field = owner && fieldsFor(owner).find((f) => f.kind === 'text');
    if (owner && field) textTarget = [owner.id, field.key];
  }
  if (textTarget) {
    const edited = setText(site, textTarget[0], textTarget[1], locale, EDIT_TOKEN);
    settle('texts', !before.includes(EDIT_TOKEN) && renderAll(edited, 'html').includes(EDIT_TOKEN));
  } else settle('texts', false);

  // Photos.
  const src = `/assets/img/${PHOTO_TOKEN}.webp`;
  let photoEdit: Site | null = null;
  if (kit && kitSection && kit.manifest.photos[0]) {
    const slot = kit.manifest.photos[0];
    photoEdit = mapSection(site, kitSection.id, (s) => {
      const state = (s.props.kit ?? {}) as Record<string, unknown>;
      return { ...s, props: { ...s.props, kit: { ...state, photos: { ...((state.photos as object) ?? {}), [slot]: { src } } } } };
    });
  } else if (markers.image[0]) {
    const { section, path } = markers.image[0];
    const image = path.replace(/\.alt$/, '');
    photoEdit = mapSection(site, section, (s) => {
      const current = image.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), s.props);
      return { ...s, props: setPath(s.props, image, current && typeof current === 'object' ? { ...current, src } : { src, alt: {} }) };
    });
  } else {
    const owner = sections.find((s) => fieldsFor(s).some((f) => f.kind === 'image'));
    const field = owner && fieldsFor(owner).find((f) => f.kind === 'image');
    if (owner && field) photoEdit = mapSection(site, owner.id, (s) => ({ ...s, props: { ...s.props, [field.key]: { ...((s.props[field.key] as object) ?? {}), src } } }));
  }
  settle('photos', !!photoEdit && !before.includes(PHOTO_TOKEN) && renderAll(photoEdit, 'html').includes(PHOTO_TOKEN));

  // Theme.
  const themed = structuredClone(site);
  themed.theme.colors.primary = THEME_TOKEN;
  settle('theme', !before.toLowerCase().includes(THEME_TOKEN) && renderAll(themed, 'html').toLowerCase().includes(THEME_TOKEN));

  // Forms: bound to the lead contract in the HTML and PHP exports.
  if (site.forms.length) {
    const html = before;
    const php = renderAll(site, 'php');
    settle('forms', site.forms.every((f) => formBound(html, f.id) && formBound(php, f.id)), 'php');
  }
  return { entry: out, failures };
}

/** Structural rules every manifest entry must satisfy; returns the violations (empty = valid). */
export function validateTemplateCapabilities(entry: TemplateCapabilities): string[] {
  const errors: string[] = [];
  const at = (msg: string) => errors.push(`${entry.templateId}: ${msg}`);
  if (!entry.templateId) at('templateId is empty');
  if (!(ENGINES as readonly string[]).includes(entry.engine)) at(`unknown engine ${entry.engine}`);
  if (entry.schemaVersion !== SCHEMA_VERSION) at('schemaVersion does not match the site schema');
  if (!Number.isInteger(entry.templateVersion) || entry.templateVersion < 1) at('templateVersion must be an integer ≥ 1');
  if (entry.migrations !== entry.templateVersion - 1) at('one migration per template version step is required');
  if (!entry.locales.length) at('no locales');
  if (!entry.routes.length || !entry.routes.every((r) => r.startsWith('/'))) at('routes must start with /');
  if (!entry.exports.length) at('no export formats');
  for (const name of CAPABILITIES) {
    const c = entry.editing[name];
    if (!c) { at(`capability ${name} missing`); continue; }
    if (!(STATUSES as readonly string[]).includes(c.status)) at(`${name}: unknown status ${c.status}`);
    if (!Number.isInteger(c.count) || c.count < 0) at(`${name}: count must be a non-negative integer`);
    // Units that are counted directly: no units ⇔ not offered.
    if ((name === 'texts' || name === 'photos' || name === 'forms') && (c.status === 'none') !== (c.count === 0)) at(`${name}: status ${c.status} contradicts count ${c.count}`);
    if (c.status === 'verified' && !c.verifiedBy) at(`${name}: verified without verifiedBy`);
  }
  if (entry.editing.stableIds.status !== 'none' && entry.editing.texts.status === 'none') at('stable ids without editable texts');
  if (entry.forms.length !== entry.editing.forms.count) at('forms list does not match the forms capability');
  if (entry.staticPort && entry.editing.texts.status !== 'none') at('a static port cannot have editable texts');
  if (entry.editing.texts.status === 'none' && !entry.warnings.length) at('a template without editable texts must say so in warnings');
  for (const key of ['html', 'php', 'nextStatic', 'nextDynamic'] as const) {
    if (!entry.hosting[key]) at(`hosting.${key} is empty`);
    const d = entry.delivery?.[key];
    if (!d || !d.storage || !d.admin || !d.email) at(`delivery.${key} is incomplete`);
  }
  if (entry.nextPages !== 'react' && entry.nextPages !== 'prerendered') at(`nextPages: unknown value ${String(entry.nextPages)}`);
  return errors;
}

/** The whole manifest for a list of templates (verification included). */
export function buildCapabilityManifest(templates: readonly TemplateInfo[]): { manifest: CapabilityManifest; failures: string[] } {
  const failures: string[] = [];
  const entries = templates.map((template) => {
    const site = template.build();
    const verified = verifyCapabilities(template, describeTemplate(template, site), site);
    failures.push(...verified.failures);
    return verified.entry;
  });
  return { manifest: { manifestVersion: CAPABILITY_MANIFEST_VERSION, schemaVersion: SCHEMA_VERSION, gaps: [...CATALOGUE_GAPS], templates: entries }, failures };
}
