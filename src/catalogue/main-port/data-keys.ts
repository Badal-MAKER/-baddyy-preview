/**
 * Stage 3.2c — data keys: stable, path-based keys for the texts (EN/RU) and photos that a page script keeps in its JS data.
 *
 * Many main-port page copies render most of the page from data literals in an inline script (`const DICT={...}`,
 * `var ROOMS=[...]`, `<script type="application/json" id="...">`). Their texts never exist in the static markup, so the
 * Kit DOM bridge (data-i18n / sel: keys) cannot reach them. A data key addresses the value inside the data instead:
 *
 *   data:<block><JSON pointer>       e.g.  data:DICT/home   data:CONFIG/items/0/name   data:FALLBACK   data:T/{lang}/nav.catalog
 *
 * - `<block>` is the variable name of the literal (`DICT`), `#<id>` for a JSON script element, `NAME@2` for a second
 *   declaration of the same name; `<JSON pointer>` is RFC 6901 (`~0` = `~`, `~1` = `/`), empty for the literal itself.
 * - A text unit resolves per language by the shape of the data, the three shapes the catalogue uses:
 *     pair      `["EN", "RU"]`                       (aura-skyline, solaris-riviera, the medical trio's JSON copy)
 *     object    `{ en: "EN", ru: "RU" }`              (valmont-palace rooms, prism-flow STATIC_COPY, forma-atelier products)
 *     table     `{ en: { k: "EN" }, ru: { k: "RU" } }` → the `{lang}` segment (valmont/prism I18N, forma T)
 *   and `neutral`: one string shown in both languages (a brand name): one value, the EN edit wins over the RU one.
 * - Applying an edit replaces ONLY the bytes of the string token at that path with a JSON string literal (valid in JS
 *   and JSON; `<`, U+2028 and U+2029 escaped, so quotes, new lines, backslashes and `</script>` cannot break the script).
 *   Nothing else is touched: with no edit the page is byte-identical.
 *
 * Self-contained on purpose (no imports): `scripts/build-kit-manifest.mjs --data-keys` imports this file directly.
 */

export type DataSeg = string | number;
export type DataSyntax = 'json' | 'js';

export type DataNode =
  | { kind: 'obj'; start: number; end: number; keys: string[]; entries: Record<string, DataNode> }
  | { kind: 'arr'; start: number; end: number; items: DataNode[] }
  /** `bare`: a part of a string literal (between its tags), so the offsets do not include the quotes. */
  | { kind: 'str'; start: number; end: number; value: string; bare?: boolean }
  | { kind: 'num'; start: number; end: number; value: number }
  | { kind: 'lit'; start: number; end: number; value: boolean | null }
  | { kind: 'opaque'; start: number; end: number };

export interface DataBlock {
  /** Stable block name: the variable name, `#<id>` for a JSON script element, `NAME@<n>` for a repeated name. */
  name: string;
  syntax: DataSyntax;
  /** Offsets of the literal in the scanned HTML. */
  start: number;
  end: number;
  root: DataNode;
}

export type DataShape = 'pair' | 'object' | 'table' | 'neutral';
export interface DataTextUnit {
  key: string;
  shape: DataShape;
  en: string;
  ru: string;
}
export interface DataPhotoUnit {
  key: string;
  src: string;
}

export const DATA_KEY_PREFIX = 'data:';
export const LANG_SEG = '{lang}';
const LANGS = ['en', 'ru'] as const;
type Lang = (typeof LANGS)[number];

// ---------- literal parser (JSON and the JS object-literal subset data uses) ----------

class ParseError extends Error {}

const IDENT = /[A-Za-z_$][\w$]*/y;
const NUMBER = /-?(?:0[xX][0-9a-fA-F]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/y;

function decodeEscapes(raw: string): string {
  return raw.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|\r\n|[\s\S])/g, (_, e: string) => {
    if (e[0] === 'u') return String.fromCodePoint(parseInt(e[1] === '{' ? e.slice(2, -1) : e.slice(1), 16));
    if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
    const map: Record<string, string> = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', '0': '\0' };
    if (e === '\n' || e === '\r' || e === '\r\n' || e === '\u2028' || e === '\u2029') return ''; // line continuation
    return map[e] ?? e;
  });
}

class LiteralParser {
  private readonly s: string;
  pos: number;
  private readonly limit: number;
  constructor(s: string, pos: number, limit: number) {
    this.s = s;
    this.pos = pos;
    this.limit = limit;
  }

  ws(): void {
    const s = this.s;
    while (this.pos < this.limit) {
      const c = s[this.pos]!;
      if (c === ' ' || c === '\n' || c === '\r' || c === '\t' || c === '\f' || c === '\v' || c === '\u00a0' || c === '\ufeff' || c === '\u2028' || c === '\u2029') this.pos++;
      else if (c === '/' && s[this.pos + 1] === '/') { const n = s.indexOf('\n', this.pos); this.pos = n < 0 ? this.limit : n; }
      else if (c === '/' && s[this.pos + 1] === '*') { const n = s.indexOf('*/', this.pos + 2); if (n < 0) throw new ParseError('comment'); this.pos = n + 2; }
      else break;
    }
  }

  string(): DataNode {
    const s = this.s;
    const start = this.pos;
    const q = s[start]!;
    let i = start + 1;
    for (; i < this.limit; i++) {
      const c = s[i];
      if (c === '\\') { i++; continue; }
      if (c === q) break;
      if (q === '`' && c === '$' && s[i + 1] === '{') return this.skipOpaque(start);
      if (q !== '`' && (c === '\n' || c === '\r')) throw new ParseError('newline in string');
    }
    if (i >= this.limit) throw new ParseError('unterminated string');
    this.pos = i + 1;
    return { kind: 'str', start, end: this.pos, value: decodeEscapes(s.slice(start + 1, i)) };
  }

  /** An expression that is not a literal (`p.image`, `fn(x)`): skipped up to the next `,` `}` `]` of this level. */
  skipOpaque(start: number): DataNode {
    const s = this.s;
    let depth = 0;
    let i = start;
    for (; i < this.limit; i++) {
      const c = s[i]!;
      if (c === '"' || c === "'" || c === '`') {
        const q = c;
        for (i++; i < this.limit && s[i] !== q; i++) if (s[i] === '\\') i++;
        continue;
      }
      if (c === '(' || c === '[' || c === '{') depth++;
      else if (c === ')' || c === ']' || c === '}') { if (depth === 0) break; depth--; }
      else if (c === ',' && depth === 0) break;
    }
    let end = i;
    while (end > start && /\s/.test(s[end - 1]!)) end--;
    this.pos = i;
    if (end === start) throw new ParseError('empty value');
    return { kind: 'opaque', start, end };
  }

  value(): DataNode {
    this.ws();
    const s = this.s;
    const start = this.pos;
    const c = s[start];
    if (c === undefined || start >= this.limit) throw new ParseError('end of input');
    if (c === '{') return this.object();
    if (c === '[') return this.array();
    if (c === '"' || c === "'" || c === '`') return this.string();
    NUMBER.lastIndex = start;
    const num = NUMBER.exec(s);
    if (num && !/[\w$.]/.test(s[start + num[0].length] ?? '')) {
      this.pos = start + num[0].length;
      return { kind: 'num', start, end: this.pos, value: Number(num[0]) };
    }
    IDENT.lastIndex = start;
    const id = IDENT.exec(s);
    if (id && ['true', 'false', 'null'].includes(id[0]) && !/[\w$.([]/.test(s[start + id[0].length] ?? '')) {
      this.pos = start + id[0].length;
      return { kind: 'lit', start, end: this.pos, value: id[0] === 'null' ? null : id[0] === 'true' };
    }
    return this.skipOpaque(start);
  }

  key(): string {
    this.ws();
    const s = this.s;
    const c = s[this.pos];
    if (c === '"' || c === "'") {
      const node = this.string();
      return (node as { value: string }).value;
    }
    IDENT.lastIndex = this.pos;
    const id = IDENT.exec(s);
    if (id) { this.pos += id[0].length; return id[0]; }
    NUMBER.lastIndex = this.pos;
    const num = NUMBER.exec(s);
    if (num && !num[0].startsWith('-')) { this.pos += num[0].length; return String(Number(num[0])); }
    throw new ParseError('unsupported key');
  }

  object(): DataNode {
    const start = this.pos++;
    const keys: string[] = [];
    const entries: Record<string, DataNode> = Object.create(null);
    for (;;) {
      this.ws();
      if (this.s[this.pos] === '}') { this.pos++; break; }
      const k = this.key();
      this.ws();
      if (this.s[this.pos] !== ':') throw new ParseError('shorthand or method property');
      this.pos++;
      const v = this.value();
      if (!(k in entries)) keys.push(k);
      entries[k] = v;
      this.ws();
      if (this.s[this.pos] === ',') { this.pos++; continue; }
      if (this.s[this.pos] === '}') { this.pos++; break; }
      throw new ParseError('expected , or }');
    }
    return { kind: 'obj', start, end: this.pos, keys, entries };
  }

  array(): DataNode {
    const start = this.pos++;
    const items: DataNode[] = [];
    for (;;) {
      this.ws();
      if (this.s[this.pos] === ']') { this.pos++; break; }
      if (this.s[this.pos] === ',') throw new ParseError('array hole');
      items.push(this.value());
      this.ws();
      if (this.s[this.pos] === ',') { this.pos++; continue; }
      if (this.s[this.pos] === ']') { this.pos++; break; }
      throw new ParseError('expected , or ]');
    }
    return { kind: 'arr', start, end: this.pos, items };
  }
}

/** Parses one literal at `start`; null when the text there is not a data literal. */
export function parseDataLiteral(s: string, start = 0, limit = s.length): { node: DataNode; end: number } | null {
  try {
    const p = new LiteralParser(s, start, limit);
    const node = p.value();
    if (node.kind === 'opaque') return null;
    return { node, end: p.pos };
  } catch (e) {
    if (e instanceof ParseError) return null;
    throw e;
  }
}

// ---------- blocks ----------

const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const DECL_RE = /(?:^|[^\w$.])(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?=[[{"'`])/g;

let cacheKey = '';
let cacheVal: DataBlock[] = [];

/**
 * Data literals of the inline scripts of a page: `const|let|var NAME = <literal>` whose literal ends the statement
 * (followed by `;`, `,`, a new line or the end of the block — `[...].map(...)` is code, not data), and the content of
 * `<script type="application/json" id="...">` elements. External scripts are ignored.
 */
export function findDataBlocks(html: string): DataBlock[] {
  if (html === cacheKey) return cacheVal;
  const out: DataBlock[] = [];
  const seen = new Map<string, number>();
  const named = (base: string) => {
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}@${n}`;
  };
  for (const m of html.matchAll(SCRIPT_RE)) {
    const attrs = m[1] ?? '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const codeStart = m.index! + m[0].indexOf('>') + 1;
    const codeEnd = codeStart + (m[2] ?? '').length;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase();
    if (type && /json/.test(type)) {
      const id = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
      if (!id) continue;
      let i = codeStart;
      while (i < codeEnd && /\s/.test(html[i]!)) i++;
      const lit = parseDataLiteral(html, i, codeEnd);
      if (!lit) continue;
      if (html.slice(lit.end, codeEnd).trim()) continue;
      out.push({ name: named(`#${id}`), syntax: 'json', start: lit.node.start, end: lit.end, root: lit.node });
      continue;
    }
    if (type && !/^(?:text\/javascript|application\/javascript|module)$/.test(type)) continue;
    const code = m[2] ?? '';
    for (const d of code.matchAll(DECL_RE)) {
      const at = codeStart + d.index! + d[0].length;
      const lit = parseDataLiteral(html, at, codeEnd);
      if (!lit) continue;
      const rest = html.slice(lit.end, Math.min(codeEnd, lit.end + 200));
      if (!/^[ \t]*(?:;|,|\r?\n|\}|$)/.test(rest)) continue;
      out.push({ name: named(d[1]!), syntax: 'js', start: lit.node.start, end: lit.end, root: lit.node });
    }
  }
  const calls = langCallBlock(html);
  if (calls) out.push(calls);
  cacheKey = html;
  cacheVal = out;
  return out;
}

const LANG_CALL_RE = /(?<![\w$.])L\((?='(?:[^'\\\n]|\\.)*',\s*'(?:[^'\\\n]|\\.)*'\))/g;
const TAG_RE = /<\/?[a-z][^>]*>/gi;

/**
 * Texts written into the page code as `L('EN','RU')` (forma-atelier: the helper `const L=(en,ru)=>…`), as one more data
 * block: `data:L/<the EN text as a slug>` → an EN/RU pair, `<slug>-2` for a repeated text. A text with tags
 * (`Objects with<br><em>quiet gravity.</em>`) becomes its parts between the tags (`…/0`, `…/1`), so the tags stay
 * the template's. Only calls with two plain string literals count; anything else is code.
 */
function langCallBlock(html: string): DataBlock | null {
  if (!/\bconst L=\(en,ru\)=>/.test(html)) return null;
  const root: Extract<DataNode, { kind: 'obj' }> = { kind: 'obj', start: 0, end: 0, keys: [], entries: {} };
  const seen = new Map<string, number>();
  type Str = Extract<DataNode, { kind: 'str' }>;
  const pair = (en: Str, ru: Str): DataNode => ({ kind: 'arr', start: en.start, end: ru.end, items: [en, ru] });
  const parts = (n: Str): { tags: string; texts: Str[] } => {
    const src = html.slice(n.start + 1, n.end - 1);
    const texts: Str[] = [];
    let at = 0;
    const add = (to: number) => { if (src.slice(at, to).trim()) texts.push({ kind: 'str', start: n.start + 1 + at, end: n.start + 1 + to, value: src.slice(at, to), bare: true }); };
    for (const t of src.matchAll(TAG_RE)) { add(t.index!); at = t.index! + t[0].length; }
    add(src.length);
    return { tags: (src.match(TAG_RE) ?? []).join(''), texts };
  };
  for (const m of html.matchAll(LANG_CALL_RE)) {
    const a = parseDataLiteral(html, m.index! + m[0].length);
    const b = a && parseDataLiteral(html, a.end + /^,\s*/.exec(html.slice(a.end))![0].length);
    if (a?.node.kind !== 'str' || b?.node.kind !== 'str') continue;
    const slug = a.node.value.replace(TAG_RE, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 48);
    if (!slug) continue;
    const n = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, n);
    const key = n === 1 ? slug : `${slug}-${n}`;
    if (/</.test(a.node.value + b.node.value)) {
      const en = parts(a.node), ru = parts(b.node);
      // the parts are read from the source as is: a text with escapes stays the template's
      if (en.tags !== ru.tags || en.texts.length !== ru.texts.length || /\\/.test(html.slice(a.node.start, b.node.end))) continue;
      root.entries[key] = { kind: 'arr', start: a.node.start, end: b.node.end, items: [...en.texts.map((t, i) => pair(t, ru.texts[i]!)), { kind: 'opaque', start: b.node.end, end: b.node.end }] };
    } else root.entries[key] = pair(a.node, b.node);
    root.keys.push(key);
  }
  return root.keys.length ? { name: 'L', syntax: 'js', start: 0, end: 0, root } : null;
}

// ---------- keys ----------

const escSeg = (s: DataSeg) => String(s).replace(/~/g, '~0').replace(/\//g, '~1');
const unescSeg = (s: string) => s.replace(/~1/g, '/').replace(/~0/g, '~');

export function dataKey(block: string, path: readonly DataSeg[]): string {
  return DATA_KEY_PREFIX + block + path.map((p) => '/' + escSeg(p)).join('');
}

export function parseDataKey(key: string): { block: string; path: string[] } | null {
  if (!key.startsWith(DATA_KEY_PREFIX)) return null;
  const rest = key.slice(DATA_KEY_PREFIX.length);
  const slash = rest.indexOf('/');
  const block = slash < 0 ? rest : rest.slice(0, slash);
  if (!block) return null;
  return { block, path: slash < 0 ? [] : rest.slice(slash + 1).split('/').map(unescSeg) };
}

export const isDataKey = (k: string) => k.startsWith(DATA_KEY_PREFIX);

function nodeAt(root: DataNode, path: readonly string[]): DataNode | null {
  let n: DataNode | undefined = root;
  for (const seg of path) {
    if (!n) return null;
    if (n.kind === 'obj') n = Object.prototype.hasOwnProperty.call(n.entries, seg) ? n.entries[seg] : undefined;
    else if (n.kind === 'arr') n = /^\d+$/.test(seg) ? n.items[Number(seg)] : undefined;
    else return null;
  }
  return n ?? null;
}

const hasLetter = (s: string) => /\p{L}/u.test(s);
const hasCyrillic = (s: string) => /\p{Script=Cyrillic}/u.test(s);
const isStr = (n: DataNode | undefined): n is Extract<DataNode, { kind: 'str' }> => !!n && n.kind === 'str';
const isLangObj = (n: DataNode) => n.kind === 'obj' && n.keys.length >= 2 && n.keys.includes('en') && n.keys.includes('ru') && n.keys.every((k) => /^[a-z]{2}$/.test(k));
// an EN/RU pair: two strings, the RU one in Cyrillic or the same text in both languages (a product name, `08:00–21:00`)
const isPair = (n: DataNode) => n.kind === 'arr' && n.items.length === 2 && isStr(n.items[0]) && isStr(n.items[1]) && /[\p{L}\p{N}]/u.test(n.items[0].value) && (hasCyrillic(n.items[1].value) || n.items[0].value === n.items[1].value);

/** The string token a data key addresses in one language; null when the key does not resolve in this page. */
export function resolveDataLeaf(blocks: readonly DataBlock[], key: string, lang: Lang): { block: DataBlock; node: Extract<DataNode, { kind: 'str' }>; shape: DataShape } | null {
  const k = parseDataKey(key);
  if (!k) return null;
  const block = blocks.find((b) => b.name === k.block);
  if (!block) return null;
  if (k.path.includes(LANG_SEG)) {
    const n = nodeAt(block.root, k.path.map((p) => (p === LANG_SEG ? lang : p)));
    return isStr(n ?? undefined) ? { block, node: n as Extract<DataNode, { kind: 'str' }>, shape: 'table' } : null;
  }
  const n = nodeAt(block.root, k.path);
  if (!n) return null;
  // The key already says what it addresses: any two-string array is a pair here (the owner's RU text may be Latin);
  // the stricter test (RU with Cyrillic) only decides which arrays the inventory offers as texts.
  if (n.kind === 'arr' && n.items.length === 2 && isStr(n.items[0]) && isStr(n.items[1])) return { block, node: n.items[lang === 'ru' ? 1 : 0] as Extract<DataNode, { kind: 'str' }>, shape: 'pair' };
  if (n.kind === 'obj' && isLangObj(n)) { const c = n.entries[lang]; return isStr(c) ? { block, node: c, shape: 'object' } : null; }
  if (n.kind === 'str') return { block, node: n, shape: 'neutral' };
  return null;
}

// ---------- inventory ----------

const IMAGE_RE = /^(?:\.\/|\/)?(?:[\w.-]+\/)*[\w.-]+\.(?:jpe?g|png|webp|avif|gif)$/i;

/** Every EN/RU text unit and every neutral string of the data blocks (the generator keeps the ones the page renders). */
export function dataTextUnits(blocks: readonly DataBlock[]): DataTextUnit[] {
  const out: DataTextUnit[] = [];
  const walk = (b: DataBlock, n: DataNode, path: DataSeg[]) => {
    if (n.kind === 'arr' && isPair(n)) {
      out.push({ key: dataKey(b.name, path), shape: 'pair', en: (n.items[0] as { value: string }).value, ru: (n.items[1] as { value: string }).value });
      return;
    }
    if (n.kind === 'obj' && isLangObj(n)) {
      const en = n.entries.en!;
      const ru = n.entries.ru!;
      if (isStr(en) && isStr(ru)) { out.push({ key: dataKey(b.name, path), shape: 'object', en: en.value, ru: ru.value }); return; }
      if (en.kind === 'obj' && ru.kind === 'obj') {
        // language table: walk the EN branch, pair each string with the same path in the RU branch
        const table = (e: DataNode, sub: DataSeg[]) => {
          if (e.kind === 'str') {
            const r = nodeAt(ru, sub.map(String));
            if (isStr(r ?? undefined) && hasLetter(e.value)) out.push({ key: dataKey(b.name, [...path, LANG_SEG, ...sub]), shape: 'table', en: e.value, ru: (r as { value: string }).value });
          } else if (e.kind === 'obj') for (const k of e.keys) table(e.entries[k]!, [...sub, k]);
          else if (e.kind === 'arr') e.items.forEach((x, i) => table(x, [...sub, i]));
        };
        table(en, []);
        return;
      }
    }
    if (n.kind === 'obj') for (const k of n.keys) walk(b, n.entries[k]!, [...path, k]);
    else if (n.kind === 'arr') n.items.forEach((x, i) => walk(b, x, [...path, i]));
    else if (n.kind === 'str' && hasLetter(n.value) && !IMAGE_RE.test(n.value)) out.push({ key: dataKey(b.name, path), shape: 'neutral', en: n.value, ru: n.value });
  };
  for (const b of blocks) walk(b, b.root, []);
  return out;
}

/** String values of the data that are image paths (`assets/x.jpg`, `images/x.webp`): candidate photo slots. */
/** Keys that hold another size of the same picture next to `src` (`{ src, small }` → `srcset`): replaced with the slot. */
const VARIANT_KEY = /^(?:small|medium|large|thumb|thumbnail|mobile|desktop|retina|x2|2x|hd|webp|avif)$/i;

/** The variant siblings of a `src` photo leaf: the same picture in other sizes, replaced together with the slot. */
function photoVariants(block: DataBlock, path: readonly string[]): Extract<DataNode, { kind: 'str' }>[] {
  if (path[path.length - 1] !== 'src') return [];
  const parent = nodeAt(block.root, path.slice(0, -1));
  if (!parent || parent.kind !== 'obj') return [];
  return parent.keys.filter((k) => VARIANT_KEY.test(k)).map((k) => parent.entries[k]!).filter((n): n is Extract<DataNode, { kind: 'str' }> => isStr(n) && IMAGE_RE.test(n.value));
}

export function dataPhotoUnits(blocks: readonly DataBlock[]): DataPhotoUnit[] {
  const out: DataPhotoUnit[] = [];
  const walk = (b: DataBlock, n: DataNode, path: DataSeg[]) => {
    if (n.kind === 'obj') for (const k of n.keys) {
      // a size variant of a `src` photo is part of that slot, not a slot of its own
      if (VARIANT_KEY.test(k) && isStr(n.entries.src) && IMAGE_RE.test((n.entries.src as { value: string }).value)) continue;
      walk(b, n.entries[k]!, [...path, k]);
    }
    else if (n.kind === 'arr') n.items.forEach((x, i) => walk(b, x, [...path, i]));
    else if (n.kind === 'str' && IMAGE_RE.test(n.value)) out.push({ key: dataKey(b.name, path), src: n.value });
  };
  for (const b of blocks) walk(b, b.root, []);
  return out;
}

// ---------- applying edits ----------

/** A JSON string literal that is also safe as JS source inside an HTML `<script>` element. */
export function scriptSafeString(value: string): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/[\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16)}`);
}

/** URLs a photo slot accepts: relative and root paths, http(s) and image data URIs — never script schemes. */
export function safePhotoUrl(url: unknown): url is string {
  if (typeof url !== 'string' || !url.trim()) return false;
  const u = url.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return /^https?:/i.test(u) || /^data:image\/(?:png|jpe?g|webp|avif|gif);base64,/i.test(u);
  for (let i = 0; i < u.length; i++) if (u.charCodeAt(i) < 0x20) return false;
  return true;
}

/**
 * How an owner text is made safe for the place the page script puts it (Kit manifest `esc`, found by the generator's
 * sink probe): `html` — the script concatenates it into markup (`innerHTML`), so it is HTML-escaped; `plain` — it goes
 * both into markup and into text (or the probe did not see it), so the characters that differ between the two are
 * replaced by look-alikes (typographic quotes, ‹ › ＆); no flag — a text sink, the text is kept as typed.
 */
export type DataTextEscape = 'html' | 'plain';
const HTML_ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const PLAIN: Record<string, string> = { '&': '\uff06', '<': '\u2039', '>': '\u203a', '"': '\u201d', "'": '\u2019' };
export function sinkSafe(value: string, esc?: DataTextEscape): string {
  if (esc === 'html') return value.replace(/[&<>"']/g, (c) => HTML_ESC[c]!);
  if (esc === 'plain') return value.replace(/[&<>"']/g, (c) => PLAIN[c]!);
  return value;
}

export interface DataEdits {
  /** Owner texts by data key: `{ en?, ru? }`. */
  texts?: Record<string, Record<string, string> | undefined>;
  /** Owner photo URLs by data key (already resolved for the export target). */
  photos?: Record<string, string | undefined>;
}

export interface DataEditResult {
  html: string;
  applied: string[];
  /** Keys that do not resolve in this page or carry an unsafe value: left untouched. */
  skipped: string[];
}

/**
 * Applies the owner's data-key edits to a page. Only the addressed string tokens change; a page without edits (or with
 * edits that equal the template values) is returned unchanged, byte for byte.
 */
export function applyDataEdits(html: string, edits: DataEdits): DataEditResult {
  const texts = Object.entries(edits.texts ?? {}).filter(([k]) => isDataKey(k));
  const photos = Object.entries(edits.photos ?? {}).filter(([k]) => isDataKey(k));
  if (!texts.length && !photos.length) return { html, applied: [], skipped: [] };
  const blocks = findDataBlocks(html);
  const repl = new Map<number, { end: number; text: string; key: string }>();
  const applied = new Set<string>();
  const skipped = new Set<string>();
  const put = (key: string, node: { start: number; end: number; value: string; bare?: boolean }, value: string) => {
    if (value === node.value) return;
    const prev = repl.get(node.start);
    if (prev && prev.key !== key) { skipped.add(key); return; }
    // inside a literal the text also must not close it, whichever quotes it uses
    const text = scriptSafeString(value);
    repl.set(node.start, { end: node.end, text: node.bare ? text.slice(1, -1).replace(/['`]/g, (c) => `\\u00${c.charCodeAt(0).toString(16)}`) : text, key });
    applied.add(key);
  };
  for (const [key, lt] of texts) {
    if (!lt || typeof lt !== 'object') { skipped.add(key); continue; }
    const en = resolveDataLeaf(blocks, key, 'en');
    if (!en) { skipped.add(key); continue; }
    if (en.shape === 'neutral') {
      const v = typeof lt.en === 'string' ? lt.en : typeof lt.ru === 'string' ? lt.ru : undefined;
      if (v === undefined) skipped.add(key);
      else put(key, en.node, v);
      continue;
    }
    for (const lang of LANGS) {
      const v = lt[lang];
      if (v === undefined) continue;
      const leaf = lang === 'en' ? en : resolveDataLeaf(blocks, key, lang);
      if (typeof v !== 'string' || !leaf) { skipped.add(key); continue; }
      put(key, leaf.node, v);
    }
  }
  for (const [key, url] of photos) {
    const leaf = resolveDataLeaf(blocks, key, 'en');
    if (!leaf || leaf.shape !== 'neutral' || !safePhotoUrl(url)) { skipped.add(key); continue; }
    put(key, leaf.node, url.trim());
    for (const v of photoVariants(leaf.block, parseDataKey(key)!.path)) put(key, v, url.trim());
  }
  if (!repl.size) return { html, applied: [], skipped: [...skipped] };
  let out = '';
  let at = 0;
  for (const [start, r] of [...repl].sort(([a], [b]) => a - b)) {
    if (start < at) { skipped.add(r.key); continue; }
    out += html.slice(at, start) + r.text;
    at = r.end;
  }
  out += html.slice(at);
  for (const k of skipped) applied.delete(k);
  return { html: out, applied: [...applied], skipped: [...skipped] };
}
