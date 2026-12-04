/**
 * Zero-errors cycle: export → audit → Auto-Fix → export → audit (re-check) … until no errors remain,
 * nothing more can be fixed automatically (the rest needs the user, e.g. a domain), or 5 rounds.
 */
import { parseSite, type Site } from '../core';
import type { ExportOptions, ExportTarget } from '../export/files';
import { audit, type Report } from './audit';
import { autoFix } from './autofix';
import type { Issue } from './rules';

export interface Round { n: number; errors: number; warnings: number; score: number; fixed: string[] }
export interface CycleResult {
  site: Site;
  status: 'ready' | 'needs_input' | 'stalled' | 'max_rounds';
  rounds: Round[];
  final: Report;
  /** Issues that need a human decision (domain, form endpoint …). */
  needsInput: Issue[];
}

export function runQaCycle(input: Site, kind: ExportTarget = 'html', opts?: ExportOptions, maxRounds = 5): CycleResult {
  let site = input;
  const rounds: Round[] = [];
  let report = audit(site, kind, opts);
  for (let n = 1; ; n++) {
    if (report.errors === 0) {
      rounds.push({ n, errors: 0, warnings: report.warnings, score: report.score, fixed: [] });
      // Warnings that are auto-fixable get one extra polish pass (still re-checked).
      const polish = autoFix(site, report.issues);
      if (polish.applied.length && n < maxRounds) {
        const after = audit(polish.site, kind, opts);
        if (after.errors === 0 && after.warnings <= report.warnings) { site = polish.site; report = after; rounds.push({ n: n + 1, errors: 0, warnings: after.warnings, score: after.score, fixed: polish.applied }); }
      }
      return { site, status: 'ready', rounds, final: report, needsInput: [] };
    }
    const fix = autoFix(site, report.issues.filter((i) => i.severity === 'error' || i.fix));
    rounds.push({ n, errors: report.errors, warnings: report.warnings, score: report.score, fixed: fix.applied });
    const needsInput = report.issues.filter((i) => i.severity === 'error' && i.fix?.startsWith('input:'));
    if (!fix.applied.length) {
      return { site, status: needsInput.length ? 'needs_input' : 'stalled', rounds, final: report, needsInput };
    }
    const valid = parseSite(fix.site);
    if (!valid.ok) return { site, status: 'stalled', rounds, final: report, needsInput }; // never hand back an invalid project
    site = valid.site;
    report = audit(site, kind, opts); // re-check
    if (n >= maxRounds) return { site, status: report.errors ? 'max_rounds' : 'ready', rounds: [...rounds, { n: n + 1, errors: report.errors, warnings: report.warnings, score: report.score, fixed: [] }], final: report, needsInput: report.issues.filter((i) => i.severity === 'error' && i.fix?.startsWith('input:')) };
  }
}
