/**
 * Stage 7.2 — every English interface string of the editor, found in the source: `T('ru', 'en')`-style calls,
 * `{ ru, en }` objects, `['ru', 'en']` pairs and `ru ? 'ru' : 'en'` choices. Interpolations become `{}`.
 * The coverage test requires a translation of each in every dictionary language.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const WORKSPACE_EDITOR = ['workspace.js', 'workspace-mode.js', 'workspace-dialog.js', 'project-state.js', 'project-archive-ui.js', 'delete-project-button.js'];
const FILES = ['src/billing', 'src/ai/client.ts', 'src/publish', 'src/core/sections/registry.ts'];

function walk(root, dir, out) {
  for (const name of readdirSync(join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) walk(root, rel, out);
    else if (/\.(ts|tsx|js)$/.test(name) && !/\.d\.ts$/.test(name)) out.push(rel);
  }
  return out;
}

export function uiFiles(root) {
  const files = walk(root, 'src/app', []).filter((f) => !/\/i18n(-\w+)?\.ts$/.test(f));
  for (const f of WORKSPACE_EDITOR) files.push(`src/workspace/${f}`);
  for (const f of FILES) files.push(...(statSync(join(root, f)).isDirectory() ? walk(root, f, []) : [f]));
  return files;
}

const LIT = String.raw`(?:'(?:[^'\\\n]|\\.)*'|\`(?:[^\`\\]|\\.)*\`)`;
const CYR = /[А-Яа-яЁё]/;
/** Source literal → runtime text: quotes off, escapes resolved, `${…}` → `{}`. */
export function unquote(lit) {
  let body = lit.slice(1, -1);
  if (lit[0] === '`') {
    let out = '', depth = 0;
    for (let i = 0; i < body.length; i++) {
      if (depth === 0 && body[i] === '$' && body[i + 1] === '{') { depth = 1; i++; out += '{}'; continue; }
      if (depth > 0) { if (body[i] === '{') depth++; else if (body[i] === '}') depth--; continue; }
      out += body[i];
    }
    body = out;
  }
  return body.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1');
}

const PATTERNS = [
  // T('ru', 'en'), R(...), t(...), text(...), L(...), pick(lang, 'ru', 'en')
  { re: new RegExp(String.raw`(?:\b(?:T|R|t|text|L)\(|\bpick\([^,()]+(?:\([^()]*\))?,)\s*(${LIT})\s*,\s*(${LIT})\s*\)`, 'g'), en: 2, ru: 1 },
  { re: new RegExp(String.raw`\bru:\s*(${LIT})\s*,\s*en:\s*(${LIT})`, 'g'), en: 2, ru: 1 },
  { re: new RegExp(String.raw`\bru \? (${LIT}) : (${LIT})`, 'g'), en: 2, ru: 1 },
  { re: new RegExp(String.raw`\[\s*(${LIT})\s*,\s*(${LIT})\s*[\],]`, 'g'), pair: true },
];

const TABLES = [
  new RegExp(String.raw`\blocalize\([^,()]+(?:\([^()]*\))?[^,()]*,\s*\{([^{}]*)\}`, 'g'), // localize(lang, { key: 'English' })
  /\ben:\s*\{([^{}]*)\}/g, // { ru: {…}, en: { key: 'English' } } copy tables
];

export function uiStrings(root) {
  const out = new Map(); // en → first file
  for (const file of uiFiles(root)) {
    const src = readFileSync(join(root, file), 'utf8');
    for (const re of TABLES) {
      for (const m of src.matchAll(re)) {
        for (const v of m[1].matchAll(new RegExp(String.raw`:\s*(${LIT})`, 'g'))) {
          const en = unquote(v[1]);
          if (/[A-Za-z]/.test(en) && !/^[A-Z]{2}$/.test(en) && !out.has(en)) out.set(en, file);
        }
      }
    }
    for (const p of PATTERNS) {
      for (const m of src.matchAll(p.re)) {
        let en;
        if (p.pair) {
          const a = unquote(m[1]), b = unquote(m[2]);
          if (CYR.test(a) && !CYR.test(b)) en = b;
          else if (CYR.test(b) && !CYR.test(a)) en = a;
          else continue;
        } else {
          if (!CYR.test(unquote(m[p.ru])) && unquote(m[p.ru]) !== unquote(m[p.en])) continue; // not a ru/en pair
          en = unquote(m[p.en]);
        }
        if (!/[A-Za-z]/.test(en) || /^\{\}$/.test(en.trim())) continue;
        if (!out.has(en)) out.set(en, file);
      }
    }
  }
  return out;
}
