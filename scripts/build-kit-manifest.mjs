#!/usr/bin/env node
/**
 * Builds `src/catalogue/estates/<id>/kit.json` (Kit v1 manifest) for a single-file template from its two authored pages
 * (site.en.html / site.ru.html) WITHOUT touching those pages (their bytes are pinned by tests/golden).
 *
 *   node scripts/build-kit-manifest.mjs <id> [--write] [--stable-only]   (without --write: dry run, prints the report)
 *   Also builds src/catalogue/main-port/<id>/kit.json for a main-port page copy (Stage 3.2 TemplateAdapter).
 *
 * Texts come in two flavours, matching what the DOM bridge (src/catalogue/estates/kit-dom-bridge.ts) applies:
 *   - `data-i18n` keys: the key is the text key; EN/RU texts are what the page script renders in each language;
 *   - `sel:<css>` keys: a leaf element that exists in the STATIC markup and keeps its text after the page script ran.
 * Every selector is verified to hit exactly ONE node in the preview DOM (root wrapper `#<id>`) in BOTH languages; the
 * script exits non-zero if one does not. Texts produced by page scripts (listings, cards from JS data, counters,
 * replies) and mixed-markup headings are listed in the report as not editable from the Kit panel.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [id, ...flags] = process.argv.slice(2);
if (!id) { console.error('usage: build-kit-manifest.mjs <estate-id> [--write]'); process.exit(2); }
const write = flags.includes('--write');
const estatesDir = path.join(root, 'src/catalogue/estates', id);
const mainPortDir = path.join(root, 'src/catalogue/main-port', id);
const isEstate = fs.existsSync(estatesDir);
// main-port templates (Stage 3.2 TemplateAdapter): the published page copy lives in src/catalogue/main-port/<id>/site.html.
const isMainPort = !isEstate && fs.existsSync(path.join(mainPortDir, 'site.html'));
const dir = isEstate ? estatesDir : isMainPort ? mainPortDir : path.join(root, 'src/catalogue', id);
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SELECT', 'OPTION', 'TEXTAREA', 'TEMPLATE', 'SVG', 'PATH', 'TITLE']);
const esc = (s) => s.replace(/[^\w-]/g, (c) => `\\${c}`);
const hasLetter = (s) => /\p{L}/u.test(s);

const read = (lang, src) => {
  const splitPath = path.join(dir, `site.${lang}.html`);
  if (src === undefined && fs.existsSync(splitPath)) return fs.readFileSync(splitPath, 'utf8');
  let html = src ?? fs.readFileSync(path.join(dir, 'site.html'), 'utf8');
  const target = lang === 'ru' ? "'ru'" : "'en'";
  html = html
    .replace("safeGetStorage(STORAGE_LANG_KEY, 'en')", target)
    .replace("safeGet('vc_lang', 'en')", target)
    .replace("store.get('ao_lang_v1','en')", target)
    .replace("storage.get('chroma-lang','en')", target)
    .replace("safeStorage.get('np_lang', 'en')", target)
    .replace("getStore('vp_lang', 'en')", target)
    .replace("window.localStorage.getItem('pf_lang')", target)
    .replace("store.get('lang','en')", target);
  return html;
};
function wrap(html, lang) {
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  return { styles, doc: `<!doctype html><html lang="${lang}"><head><style>${styles}</style></head><body><div id="${id}">${body}</div></body></html>` };
}

async function load(lang, runScripts, src) {
  const { doc, styles } = wrap(read(lang, src), lang);
  const dom = new JSDOM(doc, {
    // --data-keys: page scripts that pick the language from `?lang=` (main-port copies) render in the run's language
    url: flags.includes('--data-keys') ? `https://example.test/?lang=${lang}` : 'https://example.test/',
    runScripts: runScripts ? 'dangerously' : undefined,
    pretendToBeVisual: true,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {};
      w.fetch = () => Promise.reject(new Error('offline'));
      w.HTMLCanvasElement.prototype.getContext = () => null;
      w.addEventListener('error', (e) => e.preventDefault());
    },
  });
  if (runScripts) await new Promise((r) => setTimeout(r, 500));
  return { dom, document: dom.window.document, styles };
}

function selectorOf(el, rootEl) {
  const doc = el.ownerDocument;
  const parts = [];
  for (let n = el; n && n !== rootEl; n = n.parentElement) {
    if (n.id && doc.querySelectorAll(`#${esc(n.id)}`).length === 1) { parts.unshift(`#${esc(n.id)}`); return parts.join(' > '); }
    const same = [...n.parentElement.children].filter((c) => c.tagName === n.tagName);
    const tag = n.tagName.toLowerCase();
    parts.unshift(same.length === 1 ? tag : `${tag}:nth-of-type(${same.indexOf(n) + 1})`);
  }
  return `#${id} > ${parts.join(' > ')}`;
}

const pageOf = (el) => el.closest('[data-page]')?.getAttribute('data-page') ?? 'all';
const inSkipped = (el) => { for (let n = el; n; n = n.parentElement) if (SKIP.has(n.tagName.toUpperCase())) return true; return false; };

function leaves(document) {
  const rootEl = document.getElementById(id);
  const out = [];
  for (const el of rootEl.querySelectorAll('*')) {
    if (inSkipped(el)) continue;
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text || !hasLetter(text)) continue;
    if (el.children.length === 0) out.push({ el, text });
  }
  return out;
}
/** Elements that mix text and inline markup (`Find your <em>new</em> address.`): each own text node is one key `sel:<css>@<node index>`. */
function mixed(document) {
  const rootEl = document.getElementById(id);
  const out = [];
  for (const el of rootEl.querySelectorAll('*')) {
    if (inSkipped(el) || el.children.length === 0) continue;
    if ([...el.querySelectorAll('*')].some((c) => SKIP.has(c.tagName.toUpperCase()))) continue;
    [...el.childNodes].forEach((n, idx) => {
      if (n.nodeType !== 3) return;
      const text = n.textContent.replace(/\s+/g, ' ').trim();
      if (text.length >= 2 && hasLetter(text)) out.push({ el, idx, text });
    });
  }
  return out;
}

const report = { id, errors: [], notes: [] };
const stat = {}; const run = {};
for (const lang of ['en', 'ru']) {
  stat[lang] = await load(lang, false);
  run[lang] = await load(lang, true);
}

// ---------- data-i18n texts (rendered by the page script) ----------
const texts = new Map();
const i18n = { en: new Map(), ru: new Map() };
for (const lang of ['en', 'ru']) {
  for (const el of run[lang].document.getElementById(id).querySelectorAll('[data-i18n]')) {
    const k = el.getAttribute('data-i18n');
    const t = el.textContent.replace(/\s+/g, ' ').trim();
    if (!k || !t || el.children.length) continue;
    if (!i18n[lang].has(k)) i18n[lang].set(k, { t, page: pageOf(el) });
  }
}
for (const [k, v] of i18n.en) {
  const ru = i18n.ru.get(k);
  if (!ru) { report.notes.push(`data-i18n "${k}" is missing in RU`); continue; }
  texts.set(k, { k, page: v.page, en: v.t, ru: ru.t });
}

// ---------- sel: texts (static markup, unchanged by the page script) ----------
const rawLeaves = {};
for (const lang of ['en', 'ru']) {
  const rootEl = stat[lang].document.getElementById(id);
  const m = new Map();
  for (const { el, text } of leaves(stat[lang].document)) {
    if (el.hasAttribute('data-i18n')) continue;
    m.set(selectorOf(el, rootEl), { text, page: pageOf(el) });
  }
  rawLeaves[lang] = m;
}
let dropped = { onlyOneLang: 0, changedByScript: 0, ambiguous: 0 };
const dropExamples = [];
for (const [sel, en] of rawLeaves.en) {
  const ru = rawLeaves.ru.get(sel);
  if (!ru) { dropped.onlyOneLang++; dropExamples.push(`only EN: ${sel} "${en.text.slice(0, 40)}"`); continue; }
  let ok = true;
  for (const [lang, v] of [['en', en], ['ru', ru]]) {
    const hit = run[lang].document.querySelectorAll(sel);
    if (hit.length !== 1) { ok = false; dropped.ambiguous++; dropExamples.push(`${lang} ${hit.length} nodes: ${sel}`); break; }
    if (hit[0].textContent.replace(/\s+/g, ' ').trim() !== v.text) { ok = false; dropped.changedByScript++; dropExamples.push(`${lang} text changed by script: ${sel}`); break; }
  }
  if (!ok) continue;
  texts.set(`sel:${sel}`, { k: `sel:${sel}`, page: en.page, en: en.text, ru: ru.text });
}

// ---------- mixed-markup texts: one key per own text node (panel only: the canvas edits whole elements) ----------
const rawMixed = {};
for (const lang of ['en', 'ru']) {
  const rootEl = stat[lang].document.getElementById(id);
  const m = new Map();
  for (const { el, idx, text } of mixed(stat[lang].document)) m.set(`${selectorOf(el, rootEl)}@${idx}`, { text, page: pageOf(el) });
  rawMixed[lang] = m;
}
const mixedKeyed = new Set();
for (const [key, en] of rawMixed.en) {
  const ru = rawMixed.ru.get(key);
  if (!ru) continue;
  const at = key.lastIndexOf('@');
  const sel = key.slice(0, at), idx = Number(key.slice(at + 1));
  let ok = true;
  for (const [lang, v] of [['en', en], ['ru', ru]]) {
    const hit = run[lang].document.querySelectorAll(sel);
    const node = hit.length === 1 ? hit[0].childNodes[idx] : null;
    if (!node || node.nodeType !== 3 || node.textContent.replace(/\s+/g, ' ').trim() !== v.text) { ok = false; break; }
  }
  if (!ok) { dropped.changedByScript++; continue; }
  texts.set(`sel:${key}`, { k: `sel:${key}`, page: en.page, en: en.text, ru: ru.text });
  mixedKeyed.add(key);
}

// ---------- verification: every key hits exactly one node in both languages ----------
for (const t of [...texts.values()].filter((x) => !x.k.startsWith('txt:'))) {
  for (const lang of ['en', 'ru']) {
    const d = run[lang].document.getElementById(id);
    const n = t.k.startsWith('sel:') ? d.querySelectorAll(t.k.slice(4).replace(/@\d+$/, '')).length : d.querySelectorAll(`[data-i18n="${t.k.replace(/"/g, '\\"')}"]`).length;
    // data-i18n keys may legitimately be repeated (same key = same text everywhere); selectors must be unique.
    if (t.k.startsWith('sel:') ? n !== 1 : n < 1) report.errors.push(`${lang}: ${t.k} matches ${n} nodes`);
  }
}

// ---------- JS-generated texts: visit every route, pair EN/RU by DOM position, key = txt:<EN text> ----------
const staticSet = { en: new Set([...rawLeaves.en.values()].map((v) => v.text)), ru: new Set([...rawLeaves.ru.values()].map((v) => v.text)) };
const prevManifest = flags.includes('--merge') && fs.existsSync(path.join(dir, 'kit.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'kit.json'), 'utf8')) : null;
const navRoutes = [...run.en.document.querySelectorAll('a[href^="#/"]')]
  .map((a) => a.getAttribute('href').slice(2).split('/')[0])
  .filter((r) => r && /^[a-z0-9-]+$/i.test(r));
const routes = [...new Set([...stat.en.document.querySelectorAll('[data-page]')].map((e) => e.getAttribute('data-page')), ...navRoutes, ...(prevManifest?.pages ?? []).map((p) => p.id))];
const dynBySel = { en: new Map(), ru: new Map() };
// texts that already have a key (data-i18n / sel:, also from the previous manifest when merging) are not keyed again
const prevTexts = flags.includes('--merge') && fs.existsSync(path.join(dir, 'kit.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'kit.json'), 'utf8')).texts.filter((x) => !x.k.startsWith('txt:')) : [];
const taken = { en: new Set([...texts.values(), ...prevTexts].map((x) => x.en.replace(/\s+/g, ' ').trim())), ru: new Set([...texts.values(), ...prevTexts].map((x) => x.ru.replace(/\s+/g, ' ').trim())) };
async function sweep(lang) {
  const w = run[lang].dom.window;
  const visit = () => {
    const rootEl = run[lang].document.getElementById(id);
    for (const { el, text } of leaves(run[lang].document)) {
      if (el.hasAttribute('data-i18n') || el.closest('[data-lang-to],[data-lang]') || staticSet[lang].has(text) || taken[lang].has(text) || text.length < 3 || text.length > 240) continue;
      const sel = selectorOf(el, rootEl);
      if (!dynBySel[lang].has(sel)) dynBySel[lang].set(sel, text);
    }
  };
  visit();
  for (const r of routes) {
    w.location.hash = `#/${r}`;
    await new Promise((res) => setTimeout(res, 160));
    visit();
  }
}
await sweep('en'); await sweep('ru');
const dyn = { en: [], ru: [] };
const txtKeyed = new Map();
for (const [sel, en] of dynBySel.en) {
  const ru = dynBySel.ru.get(sel);
  dyn.en.push(en);
  if (!ru || txtKeyed.has(`txt:${en}`)) continue;
  txtKeyed.set(`txt:${en}`, { k: `txt:${en}`, page: 'all', en, ru });
}
// --stable-only: no `txt:<EN text>` keys (they change when the source text changes); only data-i18n and sel: keys.
if (!flags.includes('--stable-only')) for (const t of txtKeyed.values()) if (!texts.has(t.k)) texts.set(t.k, t);
dyn.ru = [...dynBySel.ru.values()];
const mixedTexts = { en: [...rawMixed.en].filter(([k]) => !mixedKeyed.has(k)).map(([, v]) => v.text), ru: [...rawMixed.ru].filter(([k]) => !mixedKeyed.has(k)).map(([, v]) => v.text) };

// ---------- photos, colours, pages ----------
const photoPath = ['photos.js', 'aether-photos.js'].map((f) => path.join(dir, f)).find((p) => fs.existsSync(p));
const photosJs = photoPath ? fs.readFileSync(photoPath, 'utf8') : '';
// main-port: one slot per photo of the STATIC markup (`<img src="images/<slot>.<ext>">`); photos the page script inserts
// from its data are rewritten to data URIs in the editor preview before the bridge sees them, so they are not slots yet.
// A photo the page script also names (a speaker card it swaps) is left out: a fixed slot would pin one picture everywhere.
const pageScripts = isMainPort ? [...fs.readFileSync(path.join(dir, 'site.html'), 'utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n') : '';
const photoKeys = isMainPort
  ? [...new Set([...stat.en.document.querySelectorAll('img[src]')].map((img) => img.getAttribute('src').match(/^(?:\.\/)?(?:images|assets)\/([\w-]+)\.(?:jpe?g|png|webp|avif)$/)?.[1]).filter(Boolean))]
    .filter((slot) => !pageScripts.includes(slot))
  : [...photosJs.matchAll(/^\s*"([\w-]+)"\s*:/gm)].map((m) => m[1]);
const pageAttrs = [...stat.en.document.querySelectorAll('[data-page]')].map((e) => e.getAttribute('data-page'));
const viewIds = [...stat.en.document.querySelectorAll('[id^="page-"]')].map((e) => e.id.replace(/^page-/, ''));
const hashRoutes = [...run.en.document.querySelectorAll('a[href^="#/"]')]
  .map((a) => a.getAttribute('href').slice(2).split('/')[0])
  .filter((r) => r && /^[a-z0-9-]+$/i.test(r));
const pagesIds = [...new Set([...pageAttrs, ...viewIds, ...hashRoutes])];
const label = (lang, p) => {
  const a = run[lang].document.querySelector(`a[href="#/${p}"]`);
  const t = a?.textContent.replace(/\s+/g, ' ').trim();
  return t && t.length < 40 ? t : p.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
};
const colors = [];
const seenVar = new Set();
for (const m of stat.en.styles.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\b/g)) {
  if (m[1].startsWith('--tw-')) continue;
  let v = m[2].toUpperCase();
  if (v.length === 4) v = `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  if (v.length !== 7 || seenVar.has(m[1])) continue;
  seenVar.add(m[1]); colors.push({ var: m[1], value: v });
}

// --merge: keep every key an owner may already have edited (stable keys), add only what is new.
const prev = prevManifest;
const merged = prev ? [...prev.texts, ...[...texts.values()].filter((t) => !prev.texts.some((x) => x.k === t.k))] : [...texts.values()];
const manifest = {
  version: 1,
  texts: merged,
  content: prev?.content ?? {},
  photos: prev?.photos ?? photoKeys,
  colors: prev?.colors ?? colors,
  pages: prev?.pages ?? [{ id: 'home', en: 'Home', ru: 'Главная' }, ...pagesIds.filter((p) => p !== 'home').map((p) => ({ id: p, en: label('en', p), ru: label('ru', p) }))],
};

// ---------- --data-keys (Stage 3.2c): texts and photos the page script renders from its JS data ----------
// Keys are paths in the data (src/catalogue/main-port/data-keys.ts). A unit is kept when the page renders it: every
// route of the page (`[data-page]` navigation) is visited in EN and RU, and the unit's EN text must appear in the EN page
// and its RU text in the RU page. A neutral string (one value for both languages) is kept only when it is a whole text
// of the page and the page code never names it outside the data (filter values, ids stay out).
let dataReport = null;
if (flags.includes('--data-keys')) {
  if (!isMainPort) { console.error('--data-keys: main-port templates only'); process.exit(2); }
  const { findDataBlocks, dataTextUnits, dataPhotoUnits, applyDataEdits } = await import('../src/catalogue/main-port/data-keys.ts');
  const raw = fs.readFileSync(path.join(dir, 'site.html'), 'utf8');
  const blocks = findDataBlocks(raw);
  // the page CODE outside the data literals (inline scripts only: the <title> or a meta tag may repeat the brand)
  let outside = '';
  for (const m of raw.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)) {
    const from = m.index + m[0].indexOf('>') + 1;
    const to = from + m[1].length;
    let at = from;
    for (const b of blocks.filter((x) => x.start >= from && x.end <= to).sort((a, b) => a.start - b.start)) { outside += raw.slice(at, b.start); at = b.end; }
    outside += raw.slice(at, to) + '\n';
  }
  const norm = (t) => t.replace(/\s+/g, ' ').trim();
  const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const word = (v) => new RegExp(`(?<![\\p{L}\\p{N}])${reEsc(norm(v))}(?![\\p{L}\\p{N}])`, 'u');
  const seen = { en: new Map(), ru: new Map() };
  const seenParts = { en: new Map(), ru: new Map() };
  const home = { en: [], ru: [] };
  const routeLabels = { en: new Map(), ru: new Map() };
  const dataRoutes = [];
  for (const lang of ['en', 'ru']) {
    const doc = run[lang].document;
    const collect = (r) => { for (const { el, text } of leaves(doc)) { if (el.closest('[data-lang],[data-lang-to],[data-action="language"],[data-action="lang"]')) continue; if (!seen[lang].has(text)) seen[lang].set(text, r); if (r === 'home') home[lang].push(text); } };
    // `data:L/…` parts (see langCallBlock) also live beside other elements («Objects with<br><em>…») and in placeholders
    const collectParts = (r) => {
      const add = (v) => { const t = norm(v ?? ''); if (t && !seenParts[lang].has(t)) seenParts[lang].set(t, r); };
      const walker = doc.createTreeWalker(doc.getElementById(id), 4);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) if (!inSkipped(n.parentElement)) add(n.nodeValue);
      for (const el of doc.querySelectorAll(`#${id} [placeholder]`)) add(el.getAttribute('placeholder'));
    };
    // navigation of page-script routes: `data-page="<id>"` buttons, `data-route="<id>"` and `#/<id>` hash links
    const routeOf = (e) => e.getAttribute('data-page') ?? e.getAttribute('data-route') ?? e.getAttribute('href')?.slice(2).split('/')[0];
    const navEls = () => [...doc.querySelectorAll(`#${id} [data-page], #${id} [data-route], #${id} a[href^="#/"]`)];
    const nav = async (r) => {
      const el = navEls().find((e) => routeOf(e) === r);
      if (el) el.click(); else run[lang].dom.window.location.hash = `#/${r}`;
      await new Promise((res) => setTimeout(res, 160));
    };
    await nav('home');
    collect('home');
    collectParts('home');
    const rs = [...new Set(navEls().map(routeOf))].filter((r) => r && /^[\w-]+$/.test(r));
    for (const r of rs) {
      if (!dataRoutes.includes(r)) dataRoutes.push(r);
      const label = navEls().filter((e) => routeOf(e) === r).sort((a, b) => Number(!!b.closest('nav')) - Number(!!a.closest('nav'))).map((e) => norm(e.textContent)).find((t) => t && t.length < 40);
      if (label) routeLabels[lang].set(r, label);
      if (r === 'home') continue;
      await nav(r);
      collect(r);
      collectParts(r);
    }
    await nav('home');
  }
  const pageTexts = { en: [...seen.en.keys()], ru: [...seen.ru.keys()] };
  const shown = (lang, v) => { const n = norm(v); if (!n) return null; if (seen[lang].has(n)) return seen[lang].get(n); const re = word(n); const hit = pageTexts[lang].find((t) => re.test(t)); return hit ? seen[lang].get(hit) : null; };
  // `L('EN','RU')` texts that the live form patches (main-port/forms.ts) look for in the page code: they must stay as they are.
  const patched = fs.readFileSync(path.join(root, 'src/catalogue/main-port/forms.ts'), 'utf8');
  const units = dataTextUnits(blocks).filter((u) => !u.key.startsWith('data:L/') || !patched.includes(`L('${u.en}','${u.ru}')`));
  const kept = [];
  for (const u of units) {
    if (u.shape === 'neutral') {
      const n = norm(u.en);
      if (!seen.en.has(n) || !seen.ru.has(n) || n.length < 2 || outside.includes(u.en)) continue;
      kept.push({ k: u.key, page: seen.en.get(n), en: u.en, ru: u.ru });
      continue;
    }
    const part = u.key.startsWith('data:L/') && seenParts.ru.has(norm(u.ru)) ? seenParts.en.get(norm(u.en)) : null;
    const r = part ?? shown('en', u.en);
    if (!r || (!part && !shown('ru', u.ru))) continue;
    kept.push({ k: u.key, page: r, en: u.en, ru: u.ru });
  }
  // coverage of the home page's script-generated texts: a text is covered when nothing with letters is left after the
  // kept units' values are taken out of it (composites such as "15 years" are covered by the unit "years").
  const statics = staticSet;
  const cover = (lang) => {
    const vals = [...new Set(kept.map((t) => norm(lang === 'ru' ? t.ru : t.en)))].sort((a, b) => b.length - a.length);
    const js = home[lang].filter((t) => !statics[lang].has(t));
    const left = js.filter((t) => { let rest = t; for (const v of vals) rest = rest.replace(new RegExp(word(v).source, 'gu'), ' '); return hasLetter(rest); });
    return { total: js.length, covered: js.length - left.length, uncovered: left };
  };
  const imgs = [...run.en.document.querySelectorAll(`#${id} img[src]`)].map((i) => i.getAttribute('src'));
  // only a value the page uses verbatim as the image URL: a script that prefixes it (`'assets/' + p.image`) would
  // turn the owner's URL into a broken one
  const photoCands = dataPhotoUnits(blocks).filter((p) => imgs.some((src) => src === p.src));
  // photo probe: each candidate gets a marker URL; it stays a slot only if the marker reaches an <img> (a data value the
  // page never draws — e.g. a copy of a static image's URL — is not an edit the owner would see)
  const photoSeen = new Set();
  if (photoCands.length) {
    const ppSrc = applyDataEdits(raw, { photos: Object.fromEntries(photoCands.map((p, i) => [p.key, `probe-photo-${i}.webp`])) }).html;
    for (const lang of ['en', 'ru']) {
      const pr = await load(lang, true, ppSrc);
      const doc = pr.document;
      const routeOf = (e) => e.getAttribute('data-page') ?? e.getAttribute('data-route') ?? e.getAttribute('href')?.slice(2).split('/')[0];
      const navEls = () => [...doc.querySelectorAll(`#${id} [data-page], #${id} [data-route], #${id} a[href^="#/"]`)];
      const look = () => { for (const im of doc.querySelectorAll(`#${id} img`)) { const v = `${im.getAttribute('src')} ${im.getAttribute('srcset') ?? ''}`; photoCands.forEach((_, i) => { if (v.includes(`probe-photo-${i}.webp`)) photoSeen.add(i); }); } };
      look();
      for (const r of dataRoutes) {
        const el = navEls().find((e) => routeOf(e) === r);
        if (el) el.click(); else pr.dom.window.location.hash = `#/${r}`;
        await new Promise((res) => setTimeout(res, 160));
        look();
      }
      pr.dom.window.close();
    }
  }
  const photosD = photoCands.filter((_, i) => photoSeen.has(i));
  const ids = new Set(manifest.texts.map((t) => t.k));
  // A dictionary entry the DOM bridge already edits (`data:I18N/{lang}/X` behind `data-i18n="X"`, same texts) keeps its
  // bridge key — owners' edits may already be stored under it, and one text must not appear twice in the editor — and
  // becomes that key's alias: the adapter applies the bridge edit to the dictionary too, so the texts the script
  // renders from it (card buttons, re-renders on the language switch) follow the edit.
  const bridgeOf = (t) => manifest.texts.find((m) => !m.k.startsWith('data:') && m.k === t.k.split('/').pop() && m.en === t.en && m.ru === t.ru);
  const aliases = kept.filter((t) => bridgeOf(t));
  const shadowed = aliases.length;
  const adding = kept.filter((t) => !ids.has(t.k) && !bridgeOf(t));
  // Sink probe: many page scripts build markup by string concatenation (`el.innerHTML = '<h3>' + r.title + …`). Every
  // unit gets a marker with markup, a quote and an entity; rendered on every route in both languages, a marker that
  // survives literally means a text sink (textContent / setAttribute), a marker the HTML parser consumed means an HTML
  // sink: such a unit is marked `html` and the adapter HTML-escapes the owner's text. Mixed or unseen sinks, and HTML
  // sinks whose template value already holds markup or entities, are not offered for editing.
  const mark = (i) => `\u27e6${i}\u27e7"<u>${i}</u>&amp;`;
  const probed = [...adding, ...aliases];
  const probeSrc = applyDataEdits(raw, { texts: Object.fromEntries(probed.map((t, i) => [t.k, { en: mark(i), ru: mark(i) }])) }).html;
  const sinks = probed.map(() => ({ lit: 0, html: 0 }));
  for (const lang of ['en', 'ru']) {
    const pr = await load(lang, true, probeSrc);
    const doc = pr.document;
    const routeOf = (e) => e.getAttribute('data-page') ?? e.getAttribute('data-route') ?? e.getAttribute('href')?.slice(2).split('/')[0];
    const navEls = () => [...doc.querySelectorAll(`#${id} [data-page], #${id} [data-route], #${id} a[href^="#/"]`)];
    const look = () => {
      const strs = [];
      const walker = doc.createTreeWalker(doc.getElementById(id), 4 | 1);
      for (let n = walker.currentNode; n; n = walker.nextNode()) {
        if (n.nodeType === 3) { if (!inSkipped(n.parentElement)) strs.push(n.nodeValue); }
        else for (const a of n.attributes ?? []) strs.push(a.value);
      }
      const all = strs.join('\n');
      probed.forEach((_, i) => {
        const m = mark(i), open = `\u27e6${i}\u27e7`;
        let at = all.indexOf(open);
        while (at >= 0) { if (all.slice(at, at + m.length).toLowerCase() === m.toLowerCase()) sinks[i].lit++; else sinks[i].html++; at = all.indexOf(open, at + 1); }
      });
    };
    look();
    for (const r of dataRoutes) {
      const el = navEls().find((e) => routeOf(e) === r);
      if (el) el.click(); else pr.dom.window.location.hash = `#/${r}`;
      await new Promise((res) => setTimeout(res, 160));
      look();
    }
    pr.dom.window.close();
  }
  const unsafe = [];
  probed.forEach((t, i) => {
    const sk = sinks[i];
    const markup = /[<&]/.test(t.en + t.ru);
    let esc = sk.html ? 'html' : undefined;
    if (!sk.lit && !sk.html) { esc = 'plain'; unsafe.push(`${t.k} (not seen: plain)`); }
    else if (sk.lit && sk.html) { esc = 'plain'; unsafe.push(`${t.k} (mixed sinks: plain)`); }
    else if (sk.html && markup) { esc = 'plain'; unsafe.push(`${t.k} (markup in an HTML sink: plain)`); }
    if (i >= adding.length) {
      const br = bridgeOf(t);
      delete br.esc;
      br.data = t.k;
      if (esc) br.esc = esc;
    } else manifest.texts.push({ ...t, page: dataRoutes.includes(t.page) ? t.page : 'all', ...(esc ? { esc } : {}) });
  });
  for (const p of photosD) if (!manifest.photos.includes(p.key)) manifest.photos.push(p.key);
  if (!prev && dataRoutes.length > 1) {
    const pg = (r) => r.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
    manifest.pages = ['home', ...dataRoutes.filter((r) => r !== 'home')].map((r) => (r === 'home' ? { id: 'home', en: 'Home', ru: 'Главная' } : { id: r, en: routeLabels.en.get(r) ?? pg(r), ru: routeLabels.ru.get(r) ?? pg(r) }));
  }
  dataReport = {
    blocks: blocks.map((b) => b.name), units: units.length, kept: kept.length, shadowedByBridge: shadowed, aliases: aliases.length, htmlSinks: manifest.texts.filter((t) => t.esc === 'html').length, plain: unsafe,
    shapes: Object.fromEntries(['pair', 'object', 'table', 'neutral'].map((s) => [s, kept.filter((t) => units.find((u) => u.key === t.k)?.shape === s).length])),
    photos: photosD.map((p) => p.key), routes: dataRoutes, homeCoverage: { en: cover('en'), ru: cover('ru') },
  };
}

console.log(JSON.stringify({
  id, texts: manifest.texts.length, keptFromPrevious: prev ? prev.texts.length : 0, dataI18n: manifest.texts.filter((t) => !t.k.startsWith('sel:') && !t.k.startsWith('txt:')).length, sel: manifest.texts.filter((t) => t.k.startsWith('sel:')).length, txt: manifest.texts.filter((t) => t.k.startsWith('txt:')).length,
  photos: photoKeys, colors: colors.map((c) => `${c.var}=${c.value}`), pages: manifest.pages.map((p) => p.id),
  dropped, txtKeyed: txtKeyed.size, jsGeneratedLeaves: { en: dyn.en.length, ru: dyn.ru.length }, mixedMarkupTexts: { en: mixedTexts.en.length, ru: mixedTexts.ru.length },
}, null, 1));
if (dataReport) console.log('\nData keys:', JSON.stringify(dataReport, null, 1));
console.log('\nDropped examples:', dropExamples.slice(0, 8));
console.log('\ntxt: examples (EN):', [...txtKeyed.keys()].slice(0, 12));
console.log('\nMixed-markup examples (EN):', mixedTexts.en.slice(0, 12));
if (report.notes.length) console.log('\nNotes:', report.notes.slice(0, 10));
if (report.errors.length) { console.error('\nSELECTOR ERRORS:\n' + report.errors.join('\n')); process.exit(1); }
if (write) {
  fs.writeFileSync(path.join(dir, 'kit.json'), JSON.stringify(manifest, null, 1) + '\n');
  fs.mkdirSync('/tmp/kit-reports', { recursive: true });
  fs.writeFileSync(`/tmp/kit-reports/${id}.json`, JSON.stringify({ jsGenerated: dyn, mixedMarkup: mixedTexts, dropped, dropExamples }, null, 1) + '\n');
  console.log(`\nwritten: ${path.relative(root, path.join(dir, 'kit.json'))}`);
}
process.exit(0);
