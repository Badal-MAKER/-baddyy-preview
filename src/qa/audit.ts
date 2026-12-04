/** audit(): run every rule on the files that will really be deployed. */
import { demoSections, findWithdrawn, type Site } from '../core';
import { exportHtml } from '../export/html';
import { exportSite } from '../export';
import type { ExportOptions, ExportTarget, FileMap } from '../export/files';
import { a11yRules, cwvRules, linkRules, loadPages, markupRules, responsiveRules, securityRules, seoRules, type Category, type Issue } from './rules';

export interface Report {
  issues: Issue[];
  errors: number;
  warnings: number;
  /** 0–100, errors weigh 10, warnings 2. */
  score: number;
  byCategory: Record<Category, number>;
  pages: number;
  ready: boolean;
}

export function summarize(issues: Issue[], pages: number): Report {
  const errors = issues.filter((i) => i.severity === 'error').length;
  const warnings = issues.filter((i) => i.severity === 'warning').length;
  const byCategory = { links: 0, markup: 0, seo: 0, cwv: 0, responsive: 0, a11y: 0, security: 0, rights: 0 } as Record<Category, number>;
  for (const i of issues) byCategory[i.category]++;
  return { issues, errors, warnings, score: Math.max(0, 100 - errors * 10 - warnings * 2), byCategory, pages, ready: errors === 0 };
}

/** Audit an already exported static file map. */
export function auditFiles(site: Site, html: FileMap, target?: { kind: ExportTarget; files: FileMap }): Report {
  const pages = loadPages(html);
  const issues = [
    ...rightsRules(site),
    ...demoRules(site),
    ...linkRules(pages, html),
    ...markupRules(pages),
    ...seoRules(pages, html, site),
    ...cwvRules(pages, html),
    ...responsiveRules(pages),
    ...a11yRules(pages, site),
    ...securityRules(pages, target?.files ?? html, target?.kind ?? 'html'),
  ];
  // De-duplicate identical messages on the same file.
  const seen = new Set<string>();
  const unique = issues.filter((i) => { const k = `${i.rule}|${i.file}|${i.message.en}`; if (seen.has(k)) return false; seen.add(k); return true; });
  const order = { error: 0, warning: 1, info: 2 };
  unique.sort((a, b) => order[a.severity] - order[b.severity] || a.category.localeCompare(b.category));
  return summarize(unique, pages.length);
}

/** Withdrawn catalogue material: one error per place, the user decides how to replace it. */
export function rightsRules(site: Site): Issue[] {
  return findWithdrawn(site).map((h) => ({
    rule: 'withdrawn-material', category: 'rights' as const, severity: 'error' as const, file: h.where,
    message: { en: `"${h.match}" — ${h.reason.en}`, ru: `«${h.match}» — ${h.reason.ru}` },
    fix: 'input:withdrawn', data: { match: h.match, rule: h.rule },
  }));
}

/** Invented figures, reviews and client names left from a template: a warning until replaced or confirmed. */
export function demoRules(site: Site): Issue[] {
  const what = { stats: ['figures', 'цифры'], testimonials: ['reviews', 'отзывы'], logos: ['client names', 'названия клиентов'] } as Record<string, [string, string]>;
  return demoSections(site).map((d) => {
    const [en, ru] = what[d.type] ?? ['content', 'содержимое'];
    return {
      rule: 'demo-content', category: 'rights' as const, severity: 'warning' as const, file: `/${d.slug}`,
      message: { en: `Demo ${en} in section "${d.type}" on /${d.slug} are fictional — replace them with your own, or mark the section as yours (Properties → "These are my data")`, ru: `Демо-${ru} в секции «${d.type}» на /${d.slug} вымышлены — замените своими или отметьте секцию как свою (Свойства → «Это мои данные»)` },
      fix: 'input:demo', ref: d.sectionId,
    };
  });
}

/**
 * Audit a site for a target. Markup is always checked on the rendered HTML (the PHP/Next exports
 * use the same renderer); target-specific security rules run on the target's own files.
 */
export function audit(site: Site, kind: ExportTarget = 'html', opts: ExportOptions = { badge: false, admin: site.admin.enabled }): Report {
  const html = exportHtml(site, opts);
  // A site with withdrawn material cannot be exported; its own rule reports that, the rest is checked on HTML.
  const target = kind === 'html' || findWithdrawn(site).length ? undefined : { kind, files: exportSite(site, kind, { ...opts, random: () => '0'.repeat(32) }).files };
  return auditFiles(site, html, target);
}
