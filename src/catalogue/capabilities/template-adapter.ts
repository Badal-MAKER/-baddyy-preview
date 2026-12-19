/**
 * Stage 3 (HANDOVER §10): the thin TemplateAdapter contract over the four engines (core, kit, wb-field, legacy-theme).
 *
 *   getCapabilities()                    the Capability Manifest entry (declared / implemented / verified), cached
 *   listEditableFields()                 every field the editor can change, with a field id stable inside a project
 *   applyEdit(site, fieldId, value, l)   the same operation the editor performs (setText / photo src / colour)
 *   getRoutes()                          the pages and their paths per locale
 *   getFormEndpoints()                   where each form posts in the HTML, PHP and Next.js exports
 *   verifyExportParity(site?)            every route and an owner edit reach all export formats the template offers
 *
 * A facade, not a second engine: it reuses the Capability Manifest (manifest.ts) and the core operations, renders
 * nothing of its own and changes nothing in src/core. Field ids: `<sectionId>|<path>` for section fields (section ids
 * are stored in site.json, so a project keeps them), `theme|colors.<token>` for the site palette.
 */
import { setText, type ExportTarget, type LText, type Site, type TemplateInfo, templateExports, setPath, getPath } from '../../core';
import { prepareExportFiles } from '../../export';
import { kitFor, kitState } from '../estates/kit';
import { describeTemplate, editorMarkers, fieldsFor, mapSection, sectionsOf, verifyCapabilities, type TemplateCapabilities } from './manifest';

export type FieldKind = 'text' | 'image' | 'color';
export interface EditableField {
  id: string;
  kind: FieldKind;
  /** Section id, or `theme` for the site palette. */
  section: string;
  path: string;
  /** Kit fields: the page the text belongs to and the template's EN/RU texts. */
  page?: string;
  en?: string;
  ru?: string;
}
export interface RouteInfo {
  slug: string;
  /** Path per locale: `/` and `/<slug>/` for the default locale, `/<locale>/...` for the others. */
  paths: Record<string, string>;
  title: LText;
}
export interface FormEndpoint {
  formId: string;
  /** Static HTML has no server: the owner's own https endpoint, or null (the export falls back to mailto). */
  html: string | null;
  php: '/api/form.php';
  next: '/api/lead';
}
export interface ParityReport {
  ok: boolean;
  targets: ExportTarget[];
  /** False when the template has no editable text (an honest gap the Capability Manifest warns about): routes only. */
  editChecked: boolean;
  problems: string[];
}
export interface TemplateAdapter {
  readonly templateId: string;
  getCapabilities(): TemplateCapabilities;
  listEditableFields(): EditableField[];
  applyEdit(site: Site, fieldId: string, value: string, locale?: string): Site;
  getRoutes(): RouteInfo[];
  getFormEndpoints(): FormEndpoint[];
  verifyExportParity(site?: Site): ParityReport;
}

const HEX = /^#[0-9a-f]{6}$/i;
const THEME = 'theme';
const PARITY_TEXT = 'WbParityCheck5821';

export function splitFieldId(fieldId: string): { section: string; path: string } {
  const bar = fieldId.indexOf('|');
  if (bar <= 0 || bar === fieldId.length - 1) throw new Error(`Invalid field id: ${fieldId}`);
  return { section: fieldId.slice(0, bar), path: fieldId.slice(bar + 1) };
}

/** Every editable field of a site, by engine: Kit keys, editor markers (core / wb-field), registered fields, palette. */
export function listEditableFields(site: Site): EditableField[] {
  const out: EditableField[] = [];
  const seen = new Set<string>();
  const add = (f: EditableField) => { if (!seen.has(f.id)) { seen.add(f.id); out.push(f); } };
  const sections = sectionsOf(site);
  for (const s of sections) {
    const kit = kitFor(s.variant);
    if (!kit) continue;
    for (const t of kit.manifest.texts) add({ id: `${s.id}|kit.t.${t.k}`, kind: 'text', section: s.id, path: `kit.t.${t.k}`, page: t.page, en: t.en, ru: t.ru });
    for (const slot of kit.manifest.photos) add({ id: `${s.id}|kit.photos.${slot}`, kind: 'image', section: s.id, path: `kit.photos.${slot}` });
    for (const c of kit.manifest.colors) add({ id: `${s.id}|kit.colors.${c.var}`, kind: 'color', section: s.id, path: `kit.colors.${c.var}` });
  }
  const markers = editorMarkers(site);
  for (const m of markers.text) add({ id: `${m.section}|${m.path}`, kind: 'text', section: m.section, path: m.path });
  for (const m of markers.image) { const path = m.path.replace(/\.alt$/, ''); add({ id: `${m.section}|${path}`, kind: 'image', section: m.section, path }); }
  for (const s of sections) {
    if (kitFor(s.variant)) continue;
    for (const f of fieldsFor(s)) if (f.kind === 'text' || f.kind === 'image') add({ id: `${s.id}|${f.key}`, kind: f.kind, section: s.id, path: f.key });
  }
  for (const token of Object.keys(site.theme.colors)) add({ id: `${THEME}|colors.${token}`, kind: 'color', section: THEME, path: `colors.${token}` });
  return out;
}

/**
 * The editor's operation for one field. Texts go through core `setText` (per locale); photos set `src` (keeping the
 * alt text); colours accept `#rrggbb` only. Unknown field ids and invalid values throw: nothing is applied silently.
 */
export function applyEdit(site: Site, fieldId: string, value: string, locale = site.meta.defaultLocale): Site {
  const field = listEditableFields(site).find((f) => f.id === fieldId);
  if (!field) throw new Error(`Unknown field: ${fieldId}`);
  if (typeof value !== 'string') throw new Error('Value must be a string');
  if (field.kind === 'color') {
    if (!HEX.test(value)) throw new Error(`Invalid colour: ${value}`);
    if (field.section === THEME) {
      const token = field.path.slice('colors.'.length);
      return { ...site, theme: { ...site.theme, colors: { ...site.theme.colors, [token]: value } } };
    }
  }
  if (field.kind === 'text') return setText(site, field.section, field.path, locale, value);
  if (field.kind === 'image' && /^\s*(?:javascript|vbscript|data:(?!image\/)):/i.test(value)) throw new Error('Unsafe image URL');
  return mapSection(site, field.section, (s) => {
    if (field.path.startsWith('kit.')) {
      const state = kitState(s.props);
      const [, group, ...rest] = field.path.split('.');
      const key = rest.join('.');
      const next = group === 'photos'
        ? { ...state, photos: { ...(state.photos ?? {}), [key]: { ...(state.photos?.[key] ?? {}), src: value } } }
        : { ...state, colors: { ...(state.colors ?? {}), [key]: value } };
      return { ...s, props: { ...s.props, kit: next } };
    }
    const current = getPath(s.props, field.path);
    return { ...s, props: setPath(s.props, field.path, current && typeof current === 'object' ? { ...current, src: value } : { src: value, alt: {} }) };
  });
}

export function getRoutes(site: Site): RouteInfo[] {
  const def = site.meta.defaultLocale;
  return site.pages.map((p) => ({
    slug: p.slug,
    title: p.title,
    paths: Object.fromEntries(site.meta.locales.map((l) => [l, `${l === def ? '' : '/' + l}/${p.slug ? p.slug + '/' : ''}`.replace(/^$/, '/')])),
  }));
}

export function getFormEndpoints(site: Site): FormEndpoint[] {
  return site.forms.map((f) => ({ formId: f.id, html: /^https?:\/\//i.test(f.endpoint ?? '') ? f.endpoint! : null, php: '/api/form.php', next: '/api/lead' }));
}

const exportFiles = (site: Site, target: ExportTarget) =>
  prepareExportFiles(site, target, { badge: false, admin: target !== 'html', random: (n) => '0'.repeat(n * 2) }, { language: 'en', qaErrors: 0 }).files;
const text = (x: unknown) => (typeof x === 'string' ? x : x instanceof Uint8Array ? new TextDecoder().decode(x) : '');

/** Route parity of one export: every route of every locale has its page file (HTML, PHP); every page is in Next content. */
export function routeParityProblems(site: Site, target: ExportTarget, files: ReadonlyMap<string, unknown>): string[] {
  const problems: string[] = [];
  if (target === 'next') {
    let slugs: string[] = [];
    try { slugs = (JSON.parse(text(files.get('content/site.json'))) as Site).pages.map((p) => p.slug); } catch { problems.push('next: content/site.json is not valid JSON'); }
    for (const p of site.pages) if (!slugs.includes(p.slug)) problems.push(`next: page "${p.slug}" missing in content/site.json`);
    return problems;
  }
  const ext = target === 'php' ? 'php' : 'html';
  for (const r of getRoutes(site)) for (const path of Object.values(r.paths)) {
    const file = `${path.replace(/^\//, '')}index.${ext}`;
    if (!files.has(file)) problems.push(`${target}: ${file} missing`);
  }
  return problems;
}

/**
 * Export parity: (1) every route of every locale has its page file in the HTML and PHP exports, and every page is in the
 * Next.js content; (2) an owner text edit (the first editable text) reaches every export format the template offers.
 */
export function verifyExportParity(template: TemplateInfo, site: Site = template.build()): ParityReport {
  const targets = [...templateExports(template)];
  const problems: string[] = [];
  const field = listEditableFields(site).find((f) => f.kind === 'text');
  const edited = field ? applyEdit(site, field.id, PARITY_TEXT) : null;
  for (const target of targets) {
    const files = exportFiles(edited ?? site, target);
    problems.push(...routeParityProblems(site, target, files));
    if (edited && ![...files.values()].some((x) => text(x).includes(PARITY_TEXT))) problems.push(`${target}: the edit of ${field!.id} is not in the export`);
  }
  return { ok: problems.length === 0, targets, editChecked: !!field, problems };
}

/** The adapter of one template (the site is built once; capabilities are described and verified on first use). */
export function adapterFor(template: TemplateInfo, site: Site = template.build()): TemplateAdapter {
  let caps: TemplateCapabilities | null = null;
  return {
    templateId: template.id,
    getCapabilities() {
      if (!caps) caps = verifyCapabilities(template, describeTemplate(template, site), site).entry;
      return caps;
    },
    listEditableFields: () => listEditableFields(site),
    applyEdit: (s, fieldId, value, locale) => applyEdit(s, fieldId, value, locale),
    getRoutes: () => getRoutes(site),
    getFormEndpoints: () => getFormEndpoints(site),
    verifyExportParity: (s) => verifyExportParity(template, s ?? site),
  };
}
