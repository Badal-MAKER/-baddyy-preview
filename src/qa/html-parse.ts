/**
 * Tolerant HTML parser for auditing exported pages. Builds a light DOM, records structural errors
 * (unclosed / mismatched tags) with line numbers. No dependencies, runs identically everywhere.
 */
export interface HNode {
  tag: string;
  attrs: Record<string, string>;
  children: HNode[];
  text: string;
  line: number;
  parent?: HNode;
}

export interface ParseError { line: number; message: string }
export interface ParsedDoc { root: HNode; doctype: boolean; errors: ParseError[] }

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
/** Elements whose end tag may be omitted by the HTML spec. */
const OPTIONAL_END = new Set(['p', 'li', 'dt', 'dd', 'option', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'colgroup']);

const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, e: string) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' })[e]!);

function parseAttrs(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([^\s"'=<>`/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) out[m[1]!.toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
}

/** Remove PHP blocks so PHP-export templates can be checked as HTML. */
export function stripPhp(src: string): string {
  return src.replace(/<\?(php|=)[\s\S]*?\?>/g, (m) => m.replace(/[^\n]/g, ''));
}

export function parseHtml(input: string): ParsedDoc {
  const src = stripPhp(input);
  const root: HNode = { tag: '#root', attrs: {}, children: [], text: '', line: 1 };
  const errors: ParseError[] = [];
  const stack: HNode[] = [root];
  let i = 0;
  let line = 1;
  const doctype = /^\s*<!doctype html>/i.test(src);
  const advance = (to: number) => { for (let k = i; k < to; k++) if (src.charCodeAt(k) === 10) line++; i = to; };
  const top = () => stack[stack.length - 1]!;
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt === -1) { top().text += decode(src.slice(i)); break; }
    if (lt > i) { top().text += decode(src.slice(i, lt)); advance(lt); }
    if (src.startsWith('<!--', i)) { const end = src.indexOf('-->', i); advance(end === -1 ? src.length : end + 3); continue; }
    if (src.startsWith('<!', i)) { const end = src.indexOf('>', i); advance(end === -1 ? src.length : end + 1); continue; }
    const close = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(src.slice(i, i + 200));
    if (close) {
      const tag = close[1]!.toLowerCase();
      const idx = stack.map((n) => n.tag).lastIndexOf(tag);
      if (idx <= 0) errors.push({ line, message: `Stray closing tag </${tag}>` });
      else {
        for (let k = stack.length - 1; k > idx; k--) if (!OPTIONAL_END.has(stack[k]!.tag)) errors.push({ line, message: `<${stack[k]!.tag}> (line ${stack[k]!.line}) not closed before </${tag}>` });
        stack.length = idx;
      }
      advance(i + close[0].length);
      continue;
    }
    const open = /^<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/.exec(src.slice(i));
    if (!open) { top().text += '<'; advance(i + 1); continue; }
    const tag = open[1]!.toLowerCase();
    const node: HNode = { tag, attrs: parseAttrs(open[2] ?? ''), children: [], text: '', line, parent: top() };
    // Implicitly close an open <p>/<li> when a sibling of the same kind starts.
    if ((tag === 'li' && top().tag === 'li') || (tag === 'p' && top().tag === 'p') || ((tag === 'dt' || tag === 'dd') && (top().tag === 'dt' || top().tag === 'dd'))) stack.pop();
    node.parent = top();
    top().children.push(node);
    advance(i + open[0].length);
    if (VOID.has(tag) || open[3] === '/') continue;
    if (RAW.has(tag)) {
      const end = src.toLowerCase().indexOf(`</${tag}`, i);
      const stop = end === -1 ? src.length : end;
      node.text = tag === 'title' || tag === 'textarea' ? decode(src.slice(i, stop)) : src.slice(i, stop);
      if (end === -1) errors.push({ line: node.line, message: `<${tag}> is never closed` });
      advance(stop);
      const gt = src.indexOf('>', i);
      advance(gt === -1 ? src.length : gt + 1);
      continue;
    }
    stack.push(node);
  }
  for (let k = stack.length - 1; k > 0; k--) if (!OPTIONAL_END.has(stack[k]!.tag) && !['html', 'body', 'head'].includes(stack[k]!.tag)) errors.push({ line: stack[k]!.line, message: `<${stack[k]!.tag}> is never closed` });
  return { root, doctype, errors };
}

// ---------- query helpers ----------

export function all(node: HNode, pred: (n: HNode) => boolean, out: HNode[] = []): HNode[] {
  for (const c of node.children) { if (pred(c)) out.push(c); all(c, pred, out); }
  return out;
}
export const byTag = (n: HNode, ...tags: string[]) => all(n, (x) => tags.includes(x.tag));
export const first = (n: HNode, tag: string) => byTag(n, tag)[0];
export function textOf(n: HNode): string {
  if (n.tag === 'script' || n.tag === 'style') return '';
  return (n.text + n.children.map(textOf).join(' ')).replace(/\s+/g, ' ').trim();
}
export function closest(n: HNode, tag: string): HNode | undefined {
  for (let p = n.parent; p; p = p.parent) if (p.tag === tag) return p;
  return undefined;
}
