/**
 * Audit rules. Each issue says what is wrong, where, which Google / WCAG rule it follows,
 * and whether Auto-Fix can repair it from site.json.
 */
import { themeContrastIssues, type Site } from '../core';
import type { FileMap } from '../export/files';
import { all, byTag, closest, first, parseHtml, textOf, type HNode, type ParsedDoc } from './html-parse';

export type Severity = 'error' | 'warning' | 'info';
export type Category = 'links' | 'markup' | 'seo' | 'cwv' | 'responsive' | 'a11y' | 'security' | 'rights';

export interface Issue {
  rule: string;
  category: Category;
  severity: Severity;
  file: string;
  message: { ru: string; en: string };
  /** Auto-Fix strategy id, or 'input:<what>' when the user must provide data (e.g. a domain). */
  fix?: string;
  ref?: string;
  data?: Record<string, string>;
}

export interface PageDoc { file: string; url: string; html: string; doc: ParsedDoc; head: HNode; body: HNode; main?: HNode }

const L = (en: string, ru: string) => ({ en, ru });
const text = (v: unknown) => String(v ?? '');

export function fileToUrl(file: string): string {
  if (file === 'index.html') return '/';
  if (file.endsWith('/index.html')) return '/' + file.slice(0, -'index.html'.length);
  return '/' + file;
}

export function urlToFile(url: string, files: FileMap): string | null {
  const clean = decodeURIComponent(url.split('#')[0]!.split('?')[0]!);
  if (clean === '' || clean === '/') return files.has('index.html') ? 'index.html' : null;
  const p = clean.replace(/^\//, '');
  for (const c of [p, p.endsWith('/') ? `${p}index.html` : `${p}/index.html`]) if (files.has(c)) return c;
  return null;
}

export function loadPages(files: FileMap): PageDoc[] {
  const out: PageDoc[] = [];
  for (const [file, content] of files) {
    if (!file.endsWith('.html') || file.startsWith('src/')) continue;
    const html = typeof content === 'string' ? content : new TextDecoder().decode(content);
    const doc = parseHtml(html);
    const htmlEl = first(doc.root, 'html') ?? doc.root;
    out.push({ file, url: fileToUrl(file), html, doc, head: first(htmlEl, 'head') ?? htmlEl, body: first(htmlEl, 'body') ?? htmlEl, main: first(htmlEl, 'main') });
  }
  return out;
}

const meta = (p: PageDoc, name: string) => byTag(p.head, 'meta').find((m) => m.attrs.name === name || m.attrs.property === name)?.attrs.content;
const isNoindex = (p: PageDoc) => /noindex/.test(meta(p, 'robots') ?? '');

// ------------------------------------------------------------------ links & routes

export function linkRules(pages: PageDoc[], files: FileMap): Issue[] {
  const out: Issue[] = [];
  const ids = new Map(pages.map((p) => [p.file, new Set(all(p.doc.root, (n) => !!n.attrs.id).map((n) => n.attrs.id!))]));
  for (const p of pages) {
    for (const a of byTag(p.body, 'a')) {
      const href = a.attrs.href;
      if (href === undefined || href.trim() === '') { out.push({ rule: 'link-empty', category: 'links', severity: 'error', file: p.file, message: L(`Link without href (line ${a.line})`, `Ссылка без href (строка ${a.line})`), fix: 'links' }); continue; }
      if (/^javascript:/i.test(href)) { out.push({ rule: 'link-javascript', category: 'security', severity: 'error', file: p.file, message: L('javascript: URL in a link', 'Ссылка с javascript:'), fix: 'links' }); continue; }
      if (a.attrs.target === '_blank' && !/noopener/.test(a.attrs.rel ?? '')) out.push({ rule: 'link-noopener', category: 'security', severity: 'warning', file: p.file, message: L(`target=_blank without rel="noopener" → ${href}`, `target=_blank без rel="noopener" → ${href}`) });
      if (href === '#') { if (!closest(a, 'form')) out.push({ rule: 'link-placeholder', category: 'links', severity: 'warning', file: p.file, message: L(`Placeholder link "#": "${textOf(a).slice(0, 40)}"`, `Ссылка-заглушка «#»: «${textOf(a).slice(0, 40)}»`), fix: 'links' }); continue; }
      if (href.startsWith('#')) {
        if (!ids.get(p.file)?.has(href.slice(1))) out.push({ rule: 'anchor-missing', category: 'links', severity: 'error', file: p.file, message: L(`Anchor ${href} does not exist on the page`, `Якорь ${href} отсутствует на странице`), fix: 'links', data: { href } });
        continue;
      }
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      if (href.startsWith('/')) {
        const target = urlToFile(href, files);
        if (!target) { out.push({ rule: 'link-broken', category: 'links', severity: 'error', file: p.file, message: L(`Broken internal link ${href}`, `Битая внутренняя ссылка ${href}`), fix: 'links', data: { href } }); continue; }
        const hash = href.split('#')[1];
        if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) out.push({ rule: 'anchor-missing', category: 'links', severity: 'error', file: p.file, message: L(`Anchor #${hash} missing on ${target}`, `Якорь #${hash} отсутствует на ${target}`), fix: 'links', data: { href } });
      } else out.push({ rule: 'link-relative', category: 'links', severity: 'warning', file: p.file, message: L(`Relative link "${href}" — use a root-relative path`, `Относительная ссылка «${href}» — используйте путь от корня`) });
    }
    for (const el of all(p.doc.root, (n) => n.tag === 'img' || n.tag === 'script' || (n.tag === 'link' && (n.attrs.rel === 'stylesheet' || n.attrs.rel === 'preload' || n.attrs.rel === 'icon' || n.attrs.rel === 'manifest')))) {
      const src = el.attrs.src ?? el.attrs.href;
      if (!src || /^(https?:|data:)/.test(src)) continue;
      if (!files.has(src.replace(/^\//, ''))) out.push({ rule: 'asset-missing', category: 'links', severity: 'error', file: p.file, message: L(`Missing file ${src}`, `Отсутствует файл ${src}`), fix: 'assets', data: { src } });
    }
  }
  return out;
}

// ------------------------------------------------------------------ markup validity

export function markupRules(pages: PageDoc[]): Issue[] {
  const out: Issue[] = [];
  for (const p of pages) {
    if (!p.doc.doctype) out.push({ rule: 'doctype', category: 'markup', severity: 'error', file: p.file, message: L('Missing <!doctype html>', 'Нет <!doctype html>') });
    const htmlEl = first(p.doc.root, 'html');
    if (!htmlEl?.attrs.lang) out.push({ rule: 'html-lang', category: 'a11y', severity: 'error', file: p.file, message: L('<html> has no lang attribute', 'У <html> нет атрибута lang') });
    if (!byTag(p.head, 'meta').some((m) => 'charset' in m.attrs)) out.push({ rule: 'charset', category: 'markup', severity: 'error', file: p.file, message: L('Missing <meta charset>', 'Нет <meta charset>') });
    for (const e of p.doc.errors.slice(0, 10)) out.push({ rule: 'html-structure', category: 'markup', severity: 'error', file: p.file, message: L(`Line ${e.line}: ${e.message}`, `Строка ${e.line}: ${e.message}`) });
    const seen = new Map<string, number>();
    for (const n of all(p.doc.root, (x) => !!x.attrs.id)) seen.set(n.attrs.id!, (seen.get(n.attrs.id!) ?? 0) + 1);
    for (const [id, n] of seen) if (n > 1) out.push({ rule: 'duplicate-id', category: 'markup', severity: 'error', file: p.file, message: L(`id="${id}" is used ${n} times`, `id="${id}" повторяется ${n} раз`), fix: 'ids', data: { id } });
    for (const a of byTag(p.body, 'a')) if (all(a, (x) => x.tag === 'a' || x.tag === 'button').length) out.push({ rule: 'nested-interactive', category: 'markup', severity: 'error', file: p.file, message: L(`Interactive element inside a link (line ${a.line})`, `Интерактивный элемент внутри ссылки (строка ${a.line})`) });
  }
  return out;
}

// ------------------------------------------------------------------ Google SEO

export function seoRules(pages: PageDoc[], files: FileMap, site: Site): Issue[] {
  const out: Issue[] = [];
  const indexable = pages.filter((p) => !isNoindex(p) && p.file !== '404.html');
  const titles = new Map<string, string[]>();
  const descs = new Map<string, string[]>();
  const crossLang = new Map<string, Set<string>>();
  for (const p of pages) {
    const titleEls = byTag(p.head, 'title');
    const title = titleEls[0]?.text.trim() ?? '';
    const desc = meta(p, 'description')?.trim() ?? '';
    if (titleEls.length !== 1) out.push({ rule: 'title-count', category: 'seo', severity: 'error', file: p.file, message: L(`${titleEls.length} <title> elements (must be exactly 1)`, `${titleEls.length} тегов <title> (нужен ровно 1)`), fix: 'title' });
    if (p.file === '404.html') continue;
    if (!title) out.push({ rule: 'title-missing', category: 'seo', severity: 'error', file: p.file, message: L('Empty <title>', 'Пустой <title>'), fix: 'title' });
    else if (title.length < 10 || title.length > 60) out.push({ rule: 'title-length', category: 'seo', severity: title.length > 70 || title.length < 10 ? 'error' : 'warning', file: p.file, message: L(`Title is ${title.length} characters (must be 10–60, 30–60 recommended)`, `Title — ${title.length} символов (допустимо 10–60, рекомендуется 30–60)`), fix: 'title', ref: 'https://developers.google.com/search/docs/appearance/title-link' });
    if (!desc) out.push({ rule: 'description-missing', category: 'seo', severity: 'error', file: p.file, message: L('Missing meta description', 'Нет meta description'), fix: 'description', ref: 'https://developers.google.com/search/docs/appearance/snippet' });
    else if (desc.length < 50 || desc.length > 160) out.push({ rule: 'description-length', category: 'seo', severity: 'warning', file: p.file, message: L(`Description is ${desc.length} characters (must be 50–160, 120–160 recommended)`, `Description — ${desc.length} символов (допустимо 50–160, рекомендуется 120–160)`), fix: 'description' });
    if (!isNoindex(p)) {
      // Duplicates are judged per language: the same title on /en and /ru means "not translated", not a duplicate.
      const lang = first(p.doc.root, 'html')?.attrs.lang ?? '';
      if (title) titles.set(`${lang}\u0000${title}`, [...(titles.get(`${lang}\u0000${title}`) ?? []), p.file]);
      if (desc) descs.set(`${lang}\u0000${desc}`, [...(descs.get(`${lang}\u0000${desc}`) ?? []), p.file]);
      if (title) crossLang.set(title, new Set([...(crossLang.get(title) ?? []), lang]));
    }
    const scope = p.main ?? p.body;
    const h1 = byTag(p.body, 'h1');
    if (h1.length !== 1) out.push({ rule: 'h1-count', category: 'seo', severity: 'error', file: p.file, message: L(`${h1.length} <h1> on the page (must be exactly 1)`, `${h1.length} <h1> на странице (нужен ровно 1)`), fix: 'headings' });
    let prev = 0;
    for (const h of byTag(scope, 'h1', 'h2', 'h3', 'h4', 'h5', 'h6')) {
      const lvl = Number(h.tag[1]);
      if (prev && lvl > prev + 1) { out.push({ rule: 'heading-order', category: 'seo', severity: 'warning', file: p.file, message: L(`Heading level skipped: h${prev} → h${lvl} ("${textOf(h).slice(0, 40)}")`, `Пропущен уровень заголовка: h${prev} → h${lvl} («${textOf(h).slice(0, 40)}»)`) }); }
      if (!textOf(h)) out.push({ rule: 'heading-empty', category: 'seo', severity: 'error', file: p.file, message: L(`Empty <${h.tag}>`, `Пустой <${h.tag}>`) });
      prev = lvl;
    }
    const canonical = byTag(p.head, 'link').find((l) => l.attrs.rel === 'canonical')?.attrs.href;
    if (!isNoindex(p)) {
      if (!canonical) out.push({ rule: 'canonical-missing', category: 'seo', severity: 'error', file: p.file, message: L('No canonical URL — set the site domain', 'Нет canonical — укажите домен сайта'), fix: 'input:domain', ref: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' });
      else if (!/^https:\/\//.test(canonical)) out.push({ rule: 'canonical-absolute', category: 'seo', severity: 'error', file: p.file, message: L(`Canonical must be an absolute https URL: ${canonical}`, `Canonical должен быть абсолютным https-адресом: ${canonical}`), fix: 'input:domain' });
      else if (!canonical.endsWith(p.url)) out.push({ rule: 'canonical-self', category: 'seo', severity: 'warning', file: p.file, message: L(`Canonical ${canonical} does not point to this page (${p.url})`, `Canonical ${canonical} не указывает на эту страницу (${p.url})`) });
      if (site.meta.locales.length > 1 && site.meta.baseUrl && !byTag(p.head, 'link').some((l) => l.attrs.rel === 'alternate' && l.attrs.hreflang)) out.push({ rule: 'hreflang', category: 'seo', severity: 'error', file: p.file, message: L('Multilingual site without hreflang links', 'Многоязычный сайт без hreflang'), fix: 'input:domain' });
    }
    if (!meta(p, 'og:title')) out.push({ rule: 'og-title', category: 'seo', severity: 'warning', file: p.file, message: L('Missing og:title', 'Нет og:title') });
    for (const s of byTag(p.doc.root, 'script').filter((x) => x.attrs.type === 'application/ld+json')) {
      try {
        const data = JSON.parse(s.text) as Record<string, unknown>;
        const items = Array.isArray(data) ? data : [data];
        for (const d of items as Record<string, unknown>[]) {
          if (!/schema\.org/.test(text(d['@context']))) out.push({ rule: 'jsonld-context', category: 'seo', severity: 'error', file: p.file, message: L('JSON-LD without @context schema.org', 'JSON-LD без @context schema.org') });
          if (!d['@type']) out.push({ rule: 'jsonld-type', category: 'seo', severity: 'error', file: p.file, message: L('JSON-LD without @type', 'JSON-LD без @type') });
        }
      } catch {
        out.push({ rule: 'jsonld-invalid', category: 'seo', severity: 'error', file: p.file, message: L('Invalid JSON-LD (not parseable)', 'Некорректный JSON-LD (не разбирается)') });
      }
    }
  }
  const strip = (k: string) => k.slice(k.indexOf('\u0000') + 1);
  for (const [k, f] of titles) if (f.length > 1) out.push({ rule: 'title-duplicate', category: 'seo', severity: 'error', file: f.join(', '), message: L(`Same title on ${f.length} pages: "${strip(k)}"`, `Одинаковый title на ${f.length} страницах: «${strip(k)}»`), fix: 'title' });
  for (const [k, f] of descs) if (f.length > 1) out.push({ rule: 'description-duplicate', category: 'seo', severity: 'error', file: f.join(', '), message: L(`Same description on ${f.length} pages: "${strip(k).slice(0, 50)}…"`, `Одинаковый description на ${f.length} страницах: «${strip(k).slice(0, 50)}…»`), fix: 'description' });
  for (const [t, langs] of crossLang) if (langs.size > 1) out.push({ rule: 'title-untranslated', category: 'seo', severity: 'warning', file: [...langs].join(', '), message: L(`Title "${t}" is identical in ${[...langs].join(' / ')} — translate it (AI → Translate)`, `Title «${t}» одинаковый в ${[...langs].join(' / ')} — переведите его (ИИ → Перевод)`) });

  const email = site.seo.organization.email;
  if (/@example\.(com|org|net)$/i.test(email)) out.push({ rule: 'contact-placeholder', category: 'seo', severity: 'warning', file: 'site', message: L(`Contact e-mail is a placeholder (${email}) — enter your real address (SEO → Site)`, `E-mail для связи — заглушка (${email}) — укажите настоящий адрес (SEO → Сайт)`), fix: 'input:contact' });

  // robots.txt & sitemap.xml
  const robots = files.get('robots.txt');
  if (!robots) out.push({ rule: 'robots-missing', category: 'seo', severity: 'error', file: 'robots.txt', message: L('robots.txt is missing', 'Нет robots.txt') });
  else {
    const r = text(robots);
    if (!/^Disallow:\s*\/admin/m.test(r)) out.push({ rule: 'robots-admin', category: 'security', severity: 'error', file: 'robots.txt', message: L('/admin is not closed in robots.txt', '/admin не закрыт в robots.txt') });
    if (!/^Sitemap:\s*https:\/\//m.test(r)) out.push({ rule: 'robots-sitemap', category: 'seo', severity: 'error', file: 'robots.txt', message: L('robots.txt has no absolute Sitemap: line', 'В robots.txt нет абсолютной строки Sitemap:'), fix: 'input:domain' });
    if (/^Disallow:\s*\/\s*$/m.test(r)) out.push({ rule: 'robots-blocks-all', category: 'seo', severity: 'error', file: 'robots.txt', message: L('robots.txt blocks the whole site', 'robots.txt закрывает весь сайт') });
  }
  const sm = files.get('sitemap.xml');
  if (!sm) out.push({ rule: 'sitemap-missing', category: 'seo', severity: 'error', file: 'sitemap.xml', message: L('sitemap.xml is missing', 'Нет sitemap.xml') });
  else {
    const xml = text(sm);
    const locs = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.replace(/&amp;/g, '&').replace(/^https?:\/\/[^/]+/, '')));
    for (const p of indexable) if (!locs.has(p.url)) out.push({ rule: 'sitemap-incomplete', category: 'seo', severity: 'error', file: 'sitemap.xml', message: L(`Page ${p.url} is not in sitemap.xml`, `Страницы ${p.url} нет в sitemap.xml`), fix: 'input:domain' });
    for (const p of pages.filter(isNoindex)) if (locs.has(p.url)) out.push({ rule: 'sitemap-noindex', category: 'seo', severity: 'error', file: 'sitemap.xml', message: L(`noindex page ${p.url} is listed in sitemap.xml`, `Страница noindex ${p.url} есть в sitemap.xml`) });
    if (/<loc>\//.test(xml)) out.push({ rule: 'sitemap-absolute', category: 'seo', severity: 'error', file: 'sitemap.xml', message: L('sitemap.xml contains relative URLs — set the domain', 'В sitemap.xml относительные адреса — укажите домен'), fix: 'input:domain' });
  }
  return out;
}

// ------------------------------------------------------------------ Core Web Vitals (static heuristics)

export function cwvRules(pages: PageDoc[], files: FileMap): Issue[] {
  const out: Issue[] = [];
  const size = (f: string) => { const c = files.get(f.replace(/^\//, '')); return c === undefined ? 0 : typeof c === 'string' ? new TextEncoder().encode(c).length : c.length; };
  for (const p of pages) {
    const imgs = byTag(p.main ?? p.body, 'img');
    const lcp = imgs[0];
    if (lcp && closest(lcp, 'section')?.attrs.class?.includes('wb-hero')) {
      if (lcp.attrs.loading === 'lazy') out.push({ rule: 'lcp-lazy', category: 'cwv', severity: 'error', file: p.file, message: L('LCP (hero) image is lazy-loaded — slows LCP', 'Изображение LCP (первый экран) загружается лениво — ухудшает LCP'), fix: 'lcp', ref: 'https://web.dev/articles/lcp' });
      if (lcp.attrs.fetchpriority !== 'high') out.push({ rule: 'lcp-priority', category: 'cwv', severity: 'warning', file: p.file, message: L('LCP image without fetchpriority="high"', 'Изображение LCP без fetchpriority="high"'), fix: 'lcp' });
    }
    for (const img of byTag(p.body, 'img')) {
      if (!img.attrs.width || !img.attrs.height) out.push({ rule: 'img-dimensions', category: 'cwv', severity: 'error', file: p.file, message: L(`<img src="${img.attrs.src}"> without width/height — causes layout shift (CLS)`, `<img src="${img.attrs.src}"> без width/height — сдвиг макета (CLS)`), fix: 'images', ref: 'https://web.dev/articles/cls' });
      if (!('alt' in img.attrs)) out.push({ rule: 'img-alt', category: 'a11y', severity: 'error', file: p.file, message: L(`<img src="${img.attrs.src}"> has no alt`, `<img src="${img.attrs.src}"> без alt`), fix: 'alt' });
      else if (!img.attrs.alt && !closest(img, 'a')) out.push({ rule: 'img-alt-empty', category: 'a11y', severity: 'warning', file: p.file, message: L(`Empty alt on ${img.attrs.src} (fine only for decorative images)`, `Пустой alt у ${img.attrs.src} (допустимо только для декоративных)`), fix: 'alt', data: { src: img.attrs.src ?? '' } });
    }
    for (const s of byTag(p.head, 'script').filter((x) => x.attrs.src)) if (!('defer' in s.attrs) && !('async' in s.attrs) && s.attrs.type !== 'module') out.push({ rule: 'render-blocking-js', category: 'cwv', severity: 'error', file: p.file, message: L(`Render-blocking script ${s.attrs.src}`, `Блокирующий отрисовку скрипт ${s.attrs.src}`), ref: 'https://web.dev/articles/inp' });
    const js = byTag(p.doc.root, 'script').filter((s) => s.attrs.src && !/^https?:/.test(s.attrs.src)).reduce((n, s) => n + size(s.attrs.src!), 0);
    if (js > 150_000) out.push({ rule: 'js-budget', category: 'cwv', severity: 'warning', file: p.file, message: L(`${Math.round(js / 1024)} KB of JavaScript (budget 150 KB) — risk for INP`, `${Math.round(js / 1024)} КБ JavaScript (бюджет 150 КБ) — риск для INP`) });
    const htmlSize = new TextEncoder().encode(p.html).length;
    if (htmlSize > 300_000) out.push({ rule: 'html-weight', category: 'cwv', severity: 'warning', file: p.file, message: L(`HTML is ${Math.round(htmlSize / 1024)} KB`, `HTML весит ${Math.round(htmlSize / 1024)} КБ`) });
    const css = byTag(p.head, 'link').filter((l) => l.attrs.rel === 'stylesheet').reduce((n, l) => n + size(l.attrs.href ?? ''), 0);
    if (css > 200_000) out.push({ rule: 'css-weight', category: 'cwv', severity: 'warning', file: p.file, message: L(`${Math.round(css / 1024)} KB of CSS`, `${Math.round(css / 1024)} КБ CSS`) });
  }
  return out;
}

// ------------------------------------------------------------------ responsive

export function responsiveRules(pages: PageDoc[]): Issue[] {
  const out: Issue[] = [];
  for (const p of pages) {
    const vp = meta(p, 'viewport');
    if (!vp || !/width=device-width/.test(vp)) out.push({ rule: 'viewport', category: 'responsive', severity: 'error', file: p.file, message: L('Missing responsive viewport meta', 'Нет адаптивного meta viewport'), ref: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' });
    if (/user-scalable=no|maximum-scale=1(\.0)?\b/.test(vp ?? '')) out.push({ rule: 'viewport-zoom', category: 'a11y', severity: 'error', file: p.file, message: L('Zoom is disabled in the viewport', 'Масштабирование запрещено во viewport') });
    for (const el of all(p.body, (n) => /(^|\s)grid(\s|$)/.test(n.attrs.class ?? ''))) {
      const cls = el.attrs.class ?? '';
      const base = /(^|\s)grid-cols-(\d+)/.exec(cls);
      if (base && Number(base[2]) > 2) out.push({ rule: 'grid-mobile', category: 'responsive', severity: 'error', file: p.file, message: L(`Grid with ${base[2]} columns on phones (line ${el.line})`, `Сетка в ${base[2]} колонок на телефонах (строка ${el.line})`), fix: 'grid' });
    }
    for (const el of all(p.body, (n) => /width\s*:\s*(\d{3,})px/.test(n.attrs.style ?? ''))) {
      const w = Number(/width\s*:\s*(\d{3,})px/.exec(el.attrs.style!)![1]);
      if (w > 360) out.push({ rule: 'fixed-width', category: 'responsive', severity: 'warning', file: p.file, message: L(`Fixed width ${w}px (line ${el.line}) overflows phones`, `Фиксированная ширина ${w}px (строка ${el.line}) не помещается на телефоне`) });
    }
    const small = all(p.body, (n) => (n.tag === 'a' || n.tag === 'button') && /(^|\s)(h-[1-8]|py-0\.5)(\s|$)/.test(n.attrs.class ?? ''));
    if (small.length) out.push({ rule: 'tap-target', category: 'responsive', severity: 'warning', file: p.file, message: L(`${small.length} tap targets smaller than 44px`, `${small.length} элементов меньше 44px для касания`) });
  }
  return out;
}

// ------------------------------------------------------------------ accessibility & security

export function a11yRules(pages: PageDoc[], site: Site): Issue[] {
  const out: Issue[] = [];
  for (const c of themeContrastIssues(site.theme)) out.push({ rule: 'contrast', category: 'a11y', severity: 'error', file: 'theme', message: L(`Contrast ${c.pair}: ${c.ratio}:1 (WCAG AA needs ${c.required}:1)`, `Контраст ${c.pair}: ${c.ratio}:1 (WCAG AA требует ${c.required}:1)`), fix: 'contrast', ref: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum' });
  for (const p of pages) {
    for (const el of byTag(p.body, 'a', 'button')) if (!textOf(el) && !el.attrs['aria-label'] && !byTag(el, 'img').some((i) => i.attrs.alt)) out.push({ rule: 'name-missing', category: 'a11y', severity: 'error', file: p.file, message: L(`<${el.tag}> without an accessible name (line ${el.line})`, `<${el.tag}> без доступного имени (строка ${el.line})`) });
    const labels = new Set(byTag(p.body, 'label').map((l) => l.attrs.for).filter(Boolean));
    for (const i of byTag(p.body, 'input', 'select', 'textarea')) {
      if (i.attrs.type === 'hidden' || closest(i, 'div')?.attrs.class?.includes('wb-hp')) continue;
      if (!labels.has(i.attrs.id ?? '') && !i.attrs['aria-label'] && !closest(i, 'label')) out.push({ rule: 'label-missing', category: 'a11y', severity: 'error', file: p.file, message: L(`Form field "${i.attrs.name ?? i.tag}" without a label`, `Поле формы «${i.attrs.name ?? i.tag}» без подписи`) });
    }
    if (!byTag(p.body, 'a').some((a) => a.attrs.class?.includes('wb-skip'))) out.push({ rule: 'skip-link', category: 'a11y', severity: 'warning', file: p.file, message: L('No "skip to content" link', 'Нет ссылки «перейти к содержанию»') });
  }
  return out;
}

export function securityRules(pages: PageDoc[], target: FileMap, kind: 'html' | 'php' | 'next'): Issue[] {
  const out: Issue[] = [];
  for (const p of pages) {
    for (const f of byTag(p.body, 'form').filter((x) => x.attrs['data-wb-form'])) {
      const inputs = byTag(f, 'input');
      if (!inputs.some((i) => i.attrs.name === 'website')) out.push({ rule: 'form-honeypot', category: 'security', severity: 'error', file: p.file, message: L('Form without honeypot field', 'Форма без поля-ловушки (honeypot)') });
      if (!inputs.some((i) => i.attrs.name === '_ts')) out.push({ rule: 'form-timetrap', category: 'security', severity: 'error', file: p.file, message: L('Form without time trap', 'Форма без защиты по времени') });
      if (kind === 'html' && (f.attrs.action ?? '#') === '#' && !f.attrs['data-wb-mailto']) out.push({ rule: 'form-destination', category: 'links', severity: 'error', file: p.file, message: L('Form has no destination (set an endpoint or the organisation e-mail)', 'У формы нет адресата (укажите endpoint или e-mail организации)'), fix: 'input:form-endpoint' });
    }
    const cdnHost = /https?:\/\/(?:cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|cdn\.jsdelivr\.net)\b/i;
    for (const el of [...byTag(p.body, 'script'), ...byTag(p.head, 'script'), ...byTag(p.head, 'link'), ...byTag(p.body, 'img')]) {
      const ref = el.attrs.src ?? el.attrs.href ?? '';
      if (/^https?:\/\//i.test(ref) && cdnHost.test(ref)) {
        out.push({ rule: 'offline-cdn', category: 'security', severity: 'error', file: p.file, message: L(`External CDN or font link breaks offline export: ${ref}`, `Внешний CDN или шрифт ломает автономный экспорт: ${ref}`) });
      }
    }
    for (const st of [...byTag(p.head, 'style'), ...byTag(p.body, 'style')]) {
      const css = st.text;
      for (const m of css.matchAll(/@import\s+(?:url\(\s*)?["']?(https?:\/\/[^"')\s]+)/gi)) {
        if (cdnHost.test(m[1]!)) {
          out.push({ rule: 'offline-cdn', category: 'security', severity: 'error', file: p.file, message: L(`External CSS @import breaks offline export: ${m[1]}`, `Внешний CSS @import ломает автономный экспорт: ${m[1]}`) });
        }
      }
    }
  }
  if (kind === 'php') {
    for (const [file, c] of target) {
      if (!file.endsWith('.php') || file.startsWith('admin/') || file.startsWith('inc/') || file.startsWith('api/')) continue;
      const src = text(c);
      if (src.includes('data-wb-form') && !src.includes('wb_csrf_token()')) out.push({ rule: 'php-csrf', category: 'security', severity: 'error', file, message: L('PHP form page without CSRF token', 'PHP-страница с формой без CSRF-токена') });
    }
    if (target.has('admin/index.php') && !text(target.get('data/.htaccess')).includes('denied')) out.push({ rule: 'php-data-exposed', category: 'security', severity: 'error', file: 'data/.htaccess', message: L('data/ is not protected', 'Папка data/ не защищена') });
  }
  if (kind === 'next' && target.has('app/(admin)/admin/page.tsx')) {
    if (!text(target.get('app/robots.ts')).includes("'/admin'")) out.push({ rule: 'next-robots-admin', category: 'security', severity: 'error', file: 'app/robots.ts', message: L('/admin is not disallowed', '/admin не закрыт') });
    if (!text(target.get('app/(admin)/admin/page.tsx')).includes('index: false')) out.push({ rule: 'next-admin-noindex', category: 'security', severity: 'error', file: 'app/(admin)/admin/page.tsx', message: L('/admin is indexable', '/admin индексируется') });
  }
  return out;
}
