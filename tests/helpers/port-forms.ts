// Forms step (Lead contract v1 for main-port copies, src/catalogue/main-port/forms.ts): a mapped template now has
// site.forms, and its exported forms carry the lead binding. The export digests pinned before that step stay the
// reference: they are checked on the same site without those forms (nothing is bound then), so a digest still proves
// that the forms are the only change. The binding itself is checked end to end in tests/lead-contract-4a.test.ts.
import { MAIN_PORT_FORMS } from '../../src/catalogue/main-port/forms';
import type { MainPortId } from '../../src/catalogue/main-port/specs';

export function withoutPortForms<T extends { forms: { id: string }[] }>(id: string, site: T): T {
  const mapped = MAIN_PORT_FORMS[id as MainPortId];
  if (!mapped) return site;
  // the built site holds exactly the mapped forms, in order (call before normalising ids)
  if (site.forms.map((f) => f.id).join() !== mapped.map((f) => f.id).join()) throw new Error(`${id}: site.forms ≠ MAIN_PORT_FORMS`);
  return { ...site, forms: [] };
}

// aura-skyline / solaris-riviera: the page script got a live branch for the bound booking form, and the preview-only
// note a data-local-note marker. Both are taken back out before hashing, so the digests pinned before the forms step
// still hold; `undone` counts the changes found (2 per page document).
const LIVE_BRANCH = /if\(form\.dataset\.lead&&typeof window\.siteLead==='function'\)\{const btn=form\.querySelector\('button\[type=submit\]'\),out=\$\('#confirmation'\)[\s\S]*?\.then\(\(\)=>\{btn\.disabled=false;\}\);return;\}/g;
export function undoPortFormScript(id: string, content: string | Uint8Array, count: { undone: number }): string | Uint8Array {
  if (!['aura-skyline', 'solaris-riviera'].includes(id) || typeof content !== 'string') return content;
  return content.replace(LIVE_BRANCH, () => { count.undone++; return ''; }).replaceAll(' data-local-note', () => { count.undone++; return ''; });
}
