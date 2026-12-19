// Stage 3.3: template versions and migrations. A site records the template version it was built with
// (meta.templateVersion, absent = 1); opening it runs the template's migrations up to the current version. A migration
// works on a copy and is rolled back unless the result is a valid site that keeps every section id and every text the
// owner had: an upgrade never loses local edits. A site newer than the template, or of an unknown template, is left
// as it is (no downgrade).
import { parseSite, type ParseResult, type Site } from '../schema';
import type { TemplateInfo } from './build';
import { TEMPLATES } from './registry';

export const templateVersion = (t: Pick<TemplateInfo, 'version'>): number => t.version ?? 1;

/** Problems of a template's version declaration: an integer version ≥ 1 and exactly one migration per step 2…version. */
export function templateVersionProblems(t: Pick<TemplateInfo, 'id' | 'version' | 'migrations'>): string[] {
  const out: string[] = [];
  const v = templateVersion(t);
  if (!Number.isInteger(v) || v < 1) out.push(`${t.id}: version must be an integer ≥ 1`);
  const steps = (t.migrations ?? []).map((m) => m.to);
  const want = Array.from({ length: Math.max(0, v - 1) }, (_, i) => i + 2);
  if (steps.join(',') !== want.join(',')) out.push(`${t.id}: migrations must go to ${want.join(', ') || 'nothing'} in order (found ${steps.join(', ') || 'none'})`);
  for (const m of t.migrations ?? []) if (!m.note.trim()) out.push(`${t.id}: migration to ${m.to} has no note`);
  return out;
}

/** The template as registered: a version above 1 is stamped into every site it builds (version 1 = unchanged). */
export function withTemplateVersion(t: TemplateInfo): TemplateInfo {
  const v = templateVersion(t);
  if (v === 1) return t;
  const stamp = (s: Site): Site => ({ ...s, meta: { ...s.meta, templateVersion: v } });
  return {
    ...t,
    build: (opts) => stamp(t.build(opts)),
    ...(t.buildPreview ? { buildPreview: (opts: Parameters<NonNullable<TemplateInfo['buildPreview']>>[0]) => stamp(t.buildPreview!(opts)) } : {}),
  };
}

export type TemplateMigrationStatus = 'current' | 'migrated' | 'newer' | 'unknown-template' | 'failed';
export interface TemplateMigrationResult {
  site: Site;
  status: TemplateMigrationStatus;
  from: number;
  to: number;
  /** Notes of the steps applied, in order. */
  applied: string[];
  /** Why the upgrade was rolled back (status `failed`). */
  error?: string;
}

/** Every section id of a site (pages and the shared header/footer). */
function sectionIds(site: Site): Set<string> {
  const ids = new Set<string>();
  for (const p of site.pages) for (const s of p.sections) ids.add(s.id);
  if (site.layout.header) ids.add(site.layout.header.id);
  if (site.layout.footer) ids.add(site.layout.footer.id);
  return ids;
}

/** Every non-empty string of the site's content (pages, layout, collections, navigation): the owner's texts. */
function contentTexts(site: Site): Set<string> {
  const out = new Set<string>();
  const walk = (v: unknown, key = ''): void => {
    if (typeof v === 'string') { if (v.trim() && key !== 'id') out.add(v); return; }
    if (Array.isArray(v)) { for (const x of v) walk(x); return; }
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(site.pages);
  walk(site.layout);
  walk(site.collections);
  walk(site.navigation);
  return out;
}

/** Upgrades a site to its template's current version (see the file header). Pure: the input is never changed. */
export function migrateTemplateSite(site: Site, templates: readonly TemplateInfo[] = TEMPLATES): TemplateMigrationResult {
  const from = site.meta.templateVersion ?? 1;
  const t = templates.find((x) => x.id === site.meta.templateId);
  if (!t) return { site, status: 'unknown-template', from, to: from, applied: [] };
  const to = templateVersion(t);
  if (from === to) return { site, status: 'current', from, to, applied: [] };
  if (from > to) return { site, status: 'newer', from, to, applied: [] };
  const fail = (error: string): TemplateMigrationResult => ({ site, status: 'failed', from, to: from, applied: [], error });
  const problems = templateVersionProblems(t);
  if (problems.length) return fail(problems.join('; '));
  const ids = sectionIds(site);
  const texts = contentTexts(site);
  let cur: Site = structuredClone(site);
  const applied: string[] = [];
  for (const m of t.migrations!.filter((x) => x.to > from)) {
    let next: Site;
    try {
      next = m.migrate(structuredClone(cur));
    } catch (e) {
      return fail(`migration to ${m.to} threw: ${e instanceof Error ? e.message : String(e)}`);
    }
    const parsed = parseSite({ ...next, meta: { ...next.meta, templateVersion: m.to } });
    if (!parsed.ok) return fail(`migration to ${m.to} made an invalid site: ${parsed.issues.map((i) => `${i.path}: ${i.message}`).join('; ')}`);
    const lostIds = [...ids].filter((id) => !sectionIds(parsed.site).has(id));
    if (lostIds.length) return fail(`migration to ${m.to} removed sections ${lostIds.join(', ')}`);
    const after = contentTexts(parsed.site);
    const lost = [...texts].filter((x) => !after.has(x));
    if (lost.length) return fail(`migration to ${m.to} lost ${lost.length} text(s), e.g. "${lost[0]!.slice(0, 60)}"`);
    cur = parsed.site;
    applied.push(m.note);
  }
  return { site: cur, status: 'migrated', from, to, applied };
}

/** parseSite result with the template upgrade applied; the upgrade (or why it was skipped) is reported as a warning. */
export function upgradeParsedSite(result: ParseResult, templates: readonly TemplateInfo[] = TEMPLATES): ParseResult {
  if (!result.ok) return result;
  const r = migrateTemplateSite(result.site, templates);
  const warn = (message: string) => [...result.warnings, { path: 'meta.templateVersion', message }];
  if (r.status === 'migrated') return { ok: true, site: r.site, warnings: warn(`Template upgraded from version ${r.from} to ${r.to}: ${r.applied.join(' ')}`) };
  if (r.status === 'newer') return { ...result, warnings: warn(`The site was made with template version ${r.from}; this builder has version ${r.to}. It is opened as it is.`) };
  if (r.status === 'failed') return { ...result, warnings: warn(`Template upgrade skipped, the site is unchanged: ${r.error}`) };
  return result;
}
