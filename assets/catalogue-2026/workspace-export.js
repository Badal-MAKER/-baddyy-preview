import { readProjectState, restoreProjectState, workspaceCoreExport } from './project-state.js';

const serialize = value => JSON.stringify(value).replace(/</g, '\\u003c');
const escapeHTML = value => String(value).replace(/[&<>"]/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[char]);
const mediaAttributes = [
  ['img[src],source[src],audio[src],video[src]', 'src'],
  ['video[poster]', 'poster']
];
const assetTypes = {
  svg:'image/svg+xml', webp:'image/webp', png:'image/png', jpg:'image/jpeg',
  jpeg:'image/jpeg', gif:'image/gif', avif:'image/avif', woff2:'font/woff2'
};

function navigate(pages, token, embeddedMedia) {
  const origin = 'https://export.invalid';
  // Window.origin describes the sender's security origin, including opaque file URLs.
  const parentOrigin = globalThis.origin;
  const byPath = new Map(pages.map(page => [page.path, page]));
  const returnPoints = new Map();
  const mediaRef = new RegExp('baddyy-embedded://' + token + '/(\\d+)/', 'g');
  let frame = document.querySelector('iframe');
  let activeKey;
  let ready = false;
  let anchor = '';

  function scroll(returnPoint = null) {
    // A sandboxed srcdoc without allow-same-origin has an opaque origin.
    if (ready) frame.contentWindow.postMessage({token, anchor, returnPoint}, '*');
  }

  function open() {
    const fallback = new URL(pages[0].path + location.search, origin);
    let route = fallback;
    if (location.hash.startsWith('#/')) {
      try {
        const candidate = new URL(location.hash.slice(1), origin);
        if (candidate.origin === origin && byPath.has(candidate.pathname)) route = candidate;
      } catch {
        route = fallback;
      }
    } else {
      route.hash = location.hash;
    }
    const nextAnchor = route.hash.slice(1);
    const key = route.pathname + route.search;
    if (key === activeKey) {
      if (anchor !== nextAnchor) {
        anchor = nextAnchor;
        scroll();
      }
      return;
    }
    anchor = nextAnchor;
    activeKey = key;
    ready = false;
    const next = frame.cloneNode(false);
    next.addEventListener('load', () => {
      if (frame !== next) return;
      ready = true;
      const returnPoint = returnPoints.get(key);
      if (anchor || returnPoint) scroll(returnPoint);
    }, {once:true});
    const html = byPath.get(route.pathname).html;
    const hydrated = embeddedMedia.length
      ? html.replace(mediaRef, (_, index) => embeddedMedia[Number(index)] ?? '')
      : html;
    next.srcdoc = hydrated.replace('data-baddyy-export-search="' + token + '"',
      'data-demo-search="' + encodeURIComponent(route.search) + '" data-baddyy-initial="' +
      encodeURIComponent(JSON.stringify({parentOrigin, anchor, returnPoint:returnPoints.get(key) ?? null})) + '"');
    frame.replaceWith(next);
    frame = next;
  }

  addEventListener('hashchange', open);
  addEventListener('message', event => {
    if (event.origin !== 'null' || event.source !== frame.contentWindow || event.data?.token !== token) return;
    const {path, search, hash, linkIndex, scrollTop, choices} = event.data;
    if (!byPath.has(path)) return;
    if (typeof search !== 'string' || (search && !search.startsWith('?')) || search.includes('#') ||
        typeof hash !== 'string' || (hash && !hash.startsWith('#')) || search.length + hash.length > 32768) return;
    if (activeKey !== path + search && Number.isSafeInteger(linkIndex) && linkIndex >= 0 &&
        Number.isFinite(scrollTop) && scrollTop >= 0) {
      if (!returnPoints.has(activeKey) && returnPoints.size >= 50) {
        returnPoints.delete(returnPoints.keys().next().value);
      }
      const values = Array.isArray(choices)
        ? choices.slice(0, 64).map(value => typeof value === 'string' && value.length <= 256 ? value : null)
        : [];
      returnPoints.set(activeKey, {linkIndex, scrollTop, choices:values});
    }
    const next = path + search + hash;
    if (location.hash.slice(1) === next) scroll();
    else location.hash = next;
  });
  open();
}

function frameNavigation(token, paths, current) {
  const source = document.currentScript;
  const search = decodeURIComponent(source.dataset.demoSearch || '');
  const origin = 'https://export.invalid';
  const base = new URL(current + search, origin);
  const choiceControls = () => document.querySelectorAll('select:not([multiple]),input[type="date"],input[type="time"]');
  function restore({anchor, returnPoint}) {
    if (!anchor) {
      if (Array.isArray(returnPoint?.choices)) {
        choiceControls().forEach((control, index) => {
          const value = returnPoint.choices[index];
          if (typeof value !== 'string' || control.value === value) return;
          if (control.tagName === 'SELECT' && !Array.from(control.options).some(option => option.value === value)) return;
          control.value = value;
          control.dispatchEvent(new Event('change', {bubbles:true}));
        });
      }
      scrollTo(0, Number.isFinite(returnPoint?.scrollTop) ? returnPoint.scrollTop : 0);
      if (Number.isSafeInteger(returnPoint?.linkIndex) && returnPoint.linkIndex >= 0) {
        const link = document.querySelectorAll('a[href]')[returnPoint.linkIndex];
        if (link) {
          if (!link.hasAttribute('tabindex')) link.tabIndex = 0;
          requestAnimationFrame(() => requestAnimationFrame(() => {
            if (link.isConnected) link.focus({preventScroll:true});
          }));
        }
      }
      return;
    }
    try {
      document.getElementById(decodeURIComponent(anchor))?.scrollIntoView();
    } catch {
      document.getElementById(anchor)?.scrollIntoView();
    }
  }
  const initial = JSON.parse(decodeURIComponent(source.dataset.baddyyInitial || '{}'));
  const parentOrigin = initial.parentOrigin;
  const targetParent = parentOrigin === 'null' ? '*' : parentOrigin;
  if (initial.anchor || initial.returnPoint) {
    addEventListener('load', () => restore(initial), {once:true});
  }
  addEventListener('message', event => {
    if (event.source === parent && event.origin === parentOrigin && event.data?.token === token && typeof event.data.anchor === 'string') {
      restore(event.data);
    }
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;
    const href = link.getAttribute('href')?.trim();
    if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return;
    let route;
    try {
      route = new URL(href, base);
    } catch {
      return;
    }
    const path = route.pathname.replace(/(?:index\.html)?\/$|index\.html$/g, '') || '/';
    if (route.origin !== origin || !paths.includes(path)) return;
    event.preventDefault();
    parent.postMessage({token, path, search:route.search, hash:route.hash,
      linkIndex:Array.prototype.indexOf.call(document.querySelectorAll('a[href]'), link),
      scrollTop:Math.max(0, scrollY),
      choices:Array.from(choiceControls()).slice(0, 64).map(control => control.value.slice(0, 256))}, targetParent);
  });
}

function toBase64(bytes) {
  if (typeof bytes.toBase64 === 'function') return bytes.toBase64();
  const parts = [];
  const chunkSize = 12288;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    parts.push(btoa(String.fromCharCode(...bytes.subarray(offset, offset + chunkSize))));
  }
  return parts.join('');
}

function createExportPlan(site, lang) {
  const enumeratePages = workspaceCoreExport('enumeratePages');
  const renderPage = workspaceCoreExport('renderPage');
  const siteStyles = workspaceCoreExport('siteStyles');
  const siteAssets = workspaceCoreExport('siteAssets');
  const plan = enumeratePages(site, 'preview');
  const entries = plan.filter(entry => entry.locale === lang).concat(plan.filter(entry => entry.locale !== lang));
  if (!entries.length) throw new Error('No pages to export');
  const paths = entries.map(entry => '/' + entry.path.replace(/^\/+|(?:index\.html)?\/$|index\.html$/g, ''));
  if (new Set(paths).size !== paths.length) throw new Error('Export has duplicate page paths');
  const css = siteStyles(site);
  const dataURLs = new Map();
  for (const [name, value] of siteAssets(site)) {
    const type = assetTypes[name.split('.').pop().toLowerCase()];
    if (!type) continue;
    const bytes = typeof value === 'string' ? new TextEncoder().encode(value)
      : value instanceof Uint8Array ? value : new Uint8Array(value);
    dataURLs.set('/' + name, 'data:' + type + ';base64,' + toBase64(bytes));
  }
  const parser = new DOMParser();
  function render({page, locale, detail}) {
    const html = renderPage(site, page, {target:'preview',locale,inlineCss:css}, detail);
    const doc = parser.parseFromString(html.replace(/\/assets\/[\w./-]+/g, path => dataURLs.get(path) || path), 'text/html');
    for (const node of doc.querySelectorAll('script[src],link[rel~="stylesheet"],link[rel="preconnect"],link[rel="dns-prefetch"],link[rel="prefetch"],link[rel="preload"]')) node.remove();
    for (const style of doc.querySelectorAll('style')) style.textContent = style.textContent.replace(/@import\s+[^;]+;/gi, '');
    return doc;
  }
  return {entries, paths, locale:entries[0].locale, render};
}

function appendRuntime(doc, token, paths, path) {
  const script = doc.createElement('script');
  script.textContent = workspaceCoreExport('siteScript', 'string');
  if (token) {
    script.dataset.baddyyExportSearch = token;
    script.textContent += '\n;(' + frameNavigation.toString() + ')(' +
      serialize(token) + ',' + serialize(paths) + ',' + serialize(path) + ');';
  }
  doc.body.append(script);
  return script;
}

function largeMedia() {
  return /data:(?:image|audio|video|font)\/[a-z0-9.+-]+;base64,[a-z0-9+/=]{1024,}/gi;
}

function hasRepeatedMedia(html) {
  const seen = new Set();
  for (const [media] of html.matchAll(largeMedia())) {
    if (seen.has(media)) return true;
    seen.add(media);
  }
  return false;
}

function createExportAssembly(site, {paths, locale}) {
  const token = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join('-');
  const media = [];
  const known = new Map();
  const documents = [];
  let standalone;

  function add(doc, path) {
    if (paths.length === 1) {
      const script = appendRuntime(doc);
      const html = doc.documentElement.outerHTML;
      if (!hasRepeatedMedia(html)) {
        standalone = ['<!doctype html>', html];
        return;
      }
      script.remove();
    }
    appendRuntime(doc, token, paths, path);
    const html = doc.documentElement.outerHTML.replace(largeMedia(), value => {
      if (!known.has(value)) {
        known.set(value, media.length);
        media.push(value);
      }
      return 'baddyy-embedded://' + token + '/' + known.get(value) + '/';
    });
    documents.push({path, html:'<!doctype html>' + html});
  }

  function finish() {
    if (standalone) return standalone;
    const parts = [
      '<!doctype html><html lang="', escapeHTML(locale),
      '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>',
      escapeHTML(site.meta.name || 'Website'),
      '</title><style>body{margin:0}iframe{display:block;width:100%;height:100vh;height:100dvh;border:0}</style></head>',
      '<body><iframe sandbox="allow-scripts allow-popups" title="Website"></iframe><script>(',
      navigate.toString(), ')(['
    ];
    documents.forEach((page, i) => parts.push(i ? ',' : '', serialize(page)));
    parts.push('],', serialize(token), ',[');
    media.forEach((value, i) => parts.push(i ? ',' : '', serialize(value)));
    parts.push(']);</script></body></html>');
    return parts;
  }

  return {add, finish};
}

export function buildProjectHTML(site, lang) {
  const plan = createExportPlan(site, lang);
  const assembly = createExportAssembly(site, plan);
  plan.entries.forEach((entry, index) => assembly.add(plan.render(entry), plan.paths[index]));
  return assembly.finish().join('');
}

async function readMedia(path) {
  const source = path.startsWith('/assets/') ? new URL('.' + path, location.href) : new URL(path, location.href);
  if (!['http:', 'https:', 'blob:'].includes(source.protocol)) throw new Error('Unsupported media source: ' + source.protocol);
  let response;
  try {
    response = await fetch(source, {credentials:'omit',signal:AbortSignal.timeout(12000)});
  } catch (cause) {
    throw new Error('Media request failed: ' + source.hostname + source.pathname, {cause});
  }
  if (!response.ok) throw new Error('Media could not be embedded: ' + source.hostname + source.pathname);
  const blob = await response.blob();
  if (!/^(?:image|audio|video)\//.test(blob.type)) throw new Error('Invalid media: ' + source.pathname);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function embedReferencedMedia(doc, cache) {
  const references = new Map();
  for (const [selector, attribute] of mediaAttributes) {
    for (const node of doc.querySelectorAll(selector)) {
      const path = node.getAttribute(attribute)?.trim();
      if (!path || /^(?:data:|#)/i.test(path)) continue;
      if (!references.has(path)) references.set(path, []);
      references.get(path).push([node, attribute]);
    }
  }
  const pending = Array.from(references);
  for (let offset = 0; offset < pending.length; offset += 4) {
    await Promise.all(pending.slice(offset, offset + 4).map(async ([path, targets]) => {
      if (!cache.has(path)) cache.set(path, await readMedia(path));
      const url = cache.get(path);
      for (const [node, attribute] of targets) node.setAttribute(attribute, url);
    }));
  }
}

async function prepareExportParts(site, lang, mode, state = readProjectState(site, mode)) {
  const validated = restoreProjectState(state, site);
  const plan = createExportPlan(validated, lang);
  const assembly = createExportAssembly(validated, plan);
  const cache = new Map();
  for (const [index, entry] of plan.entries.entries()) {
    const doc = plan.render(entry);
    await embedReferencedMedia(doc, cache);
    assembly.add(doc, plan.paths[index]);
  }
  return assembly.finish();
}

export async function prepareProjectHTML(site, lang, mode, state) {
  return (await prepareExportParts(site, lang, mode, state)).join('');
}

export async function downloadProject(site, lang, mode, state) {
  const parts = await prepareExportParts(site, lang, mode, state);
  const url = URL.createObjectURL(new Blob(parts, {type:'text/html;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  const name = (site.meta.name || '').replace(/[^\p{L}\p{N}-]+/gu, '-').replace(/^-|-$/g, '');
  link.download = (name || 'baddyy') + '.html';
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}
