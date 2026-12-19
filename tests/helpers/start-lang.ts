// Stage 3.2g: RU pages of main-port copies start in Russian (src/catalogue/main-port/render.ts, MAIN_PORT_START_LANG).
// The export digests pinned before 3.2g stay the reference: undoStartLang turns the one substitution back in every
// exported file, so a digest still proves that the substitution is the only change.
import { readFileSync } from 'node:fs';
import { MAIN_PORT_START_LANG } from '../../src/catalogue/main-port/render';
import type { MainPortId } from '../../src/catalogue/main-port/specs';

const SAFE = (ch: string | undefined) => ch !== undefined && !/["\n\r<>&\\]/.test(ch);

/** The substituted snippet (with a little unescaped context) and the original one, or null without a substitution. */
export function startLangSnippets(id: string): { patched: string; original: string } | null {
  const expr = MAIN_PORT_START_LANG[id as MainPortId];
  if (!expr) return null;
  const html = readFileSync(new URL(`../../src/catalogue/main-port/${id}/site.html`, import.meta.url), 'utf8');
  const at = html.indexOf(expr);
  let l = at;
  while (at - l < 24 && SAFE(html[l - 1])) l--;
  let r = at + expr.length;
  while (r - at - expr.length < 24 && SAFE(html[r])) r++;
  const L = html.slice(l, at);
  const R = html.slice(at + expr.length, r);
  return { patched: `${L}'ru'${R}`, original: `${L}${expr}${R}` };
}

/** Exported file content with the start-language substitution turned back; `undone` counts substitutions. */
export function undoStartLang(id: string, content: string | Uint8Array, count: { undone: number }): string | Uint8Array {
  const s = startLangSnippets(id);
  if (!s || typeof content !== 'string' || !content.includes(s.patched)) return content;
  count.undone += content.split(s.patched).length - 1;
  return content.split(s.patched).join(s.original);
}

// Stage 3.3: the Next.js export ships the site schema (lib/core/schema.ts), which gained meta.templateVersion. The
// pinned digests stay the reference: the two added lines are taken out of that one file before hashing.
export const SCHEMA_33_LINES = "    /** Stage 3.3: version of the template the site was built with or last migrated to; absent = version 1. */\n    templateVersion: z.number().int().min(1).optional(),\n";
export function undoSchema33(path: string, content: string | Uint8Array, count: { undone: number }): string | Uint8Array {
  if (path !== 'lib/core/schema.ts' || typeof content !== 'string' || !content.includes(SCHEMA_33_LINES)) return content;
  count.undone++;
  return content.replace(SCHEMA_33_LINES, '');
}
