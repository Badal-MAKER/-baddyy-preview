import { checkedHTML, maxHTMLBytes, utf8Size, validateHTMLParts } from './export-html.js';
import { readProjectState, restoreProjectState, workspaceCoreExport } from './project-state.js';

const serialize = value => JSON.stringify(value).replace(/</g, '\\u003c');
const escapeHTML = value => String(value).replace(/[&<>"]/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[char]);
const mediaAttributes = [
  ['img[src],source[src],audio[src],video[src]', 'src'],
  ['video[poster]', 'poster']
];
const maxMediaBytes = 8 * 1024 * 1024;
const maxMediaTotal = 12 * 1024 * 1024;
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
  let forgefieldState = '';
  let fieldStandardState = '';
  let objectMobileState = '';
  let sprintState = '';
  let prismState = '';
  let crumbState = '';
  let volumeState = '';
  let projectState = '';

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
      encodeURIComponent(JSON.stringify({parentOrigin, anchor, returnPoint:returnPoints.get(key) ?? null, forgefieldState, fieldStandardState, objectMobileState, sprintState, prismState, crumbState, volumeState, projectState})) + '"');
    frame.replaceWith(next);
    frame = next;
  }

  addEventListener('hashchange', open);
  addEventListener('message', event => {
    if (event.origin !== 'null' || event.source !== frame.contentWindow || event.data?.token !== token) return;
    if (typeof event.data.forgefieldState === 'string' && event.data.forgefieldState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-forgefield=')) {
      forgefieldState = event.data.forgefieldState;
      return;
    }
    if (typeof event.data.fieldStandardState === 'string' && event.data.fieldStandardState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-field-standard=')) {
      fieldStandardState = event.data.fieldStandardState;
      return;
    }
    if (typeof event.data.objectMobileState === 'string' && event.data.objectMobileState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-object-mobile=')) {
      objectMobileState = event.data.objectMobileState;
      return;
    }
    if (typeof event.data.projectState === 'string' && event.data.projectState.length <= 262144 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-b2b-project=')) {
      projectState = event.data.projectState;
      return;
    }
    if (typeof event.data.volumeState === 'string' && event.data.volumeState.length <= 65536 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-volume-studio=')) {
      volumeState = event.data.volumeState;
      return;
    }
    if (typeof event.data.crumbState === 'string' && event.data.crumbState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-crumb-field=')) {
      crumbState = event.data.crumbState;
      return;
    }
    if (typeof event.data.prismState === 'string' && event.data.prismState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-prism-beauty=')) {
      prismState = event.data.prismState;
      return;
    }
    if (typeof event.data.sprintState === 'string' && event.data.sprintState.length <= 16384 &&
        byPath.get(activeKey?.split('?')[0])?.html.includes('data-sprint=')) {
      sprintState = event.data.sprintState;
      return;
    }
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
  const forgefield = document.querySelector('[data-forgefield]');
  if (forgefield) {
    forgefield.dataset.exportState = initial.forgefieldState || '{}';
    forgefield.addEventListener('forgefield-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, forgefieldState:event.detail}, targetParent);
    });
  }
  const fieldStandard = document.querySelector('[data-field-standard]');
  if (fieldStandard) {
    fieldStandard.dataset.exportState = initial.fieldStandardState || '{}';
    fieldStandard.addEventListener('field-standard-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, fieldStandardState:event.detail}, targetParent);
    });
  }
  const objectMobile = document.querySelector('[data-object-mobile]');
  if (objectMobile) {
    objectMobile.dataset.exportState = initial.objectMobileState || '{}';
    objectMobile.addEventListener('object-mobile-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, objectMobileState:event.detail}, targetParent);
    });
  }
  const project = document.querySelector('[data-b2b-project]');
  if (project) {
    project.dataset.exportState = initial.projectState || '{}';
    project.addEventListener('baddyy-b2b-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 262144)
        parent.postMessage({token, projectState:event.detail}, targetParent);
    });
  }
  const volume = document.querySelector('[data-volume-studio]');
  if (volume) {
    volume.dataset.exportState = initial.volumeState || '{}';
    volume.addEventListener('wb-demo-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 65536)
        parent.postMessage({token, volumeState:event.detail}, targetParent);
    });
  }
  const crumb = document.querySelector('[data-crumb-field]');
  if (crumb) {
    crumb.dataset.exportState = initial.crumbState || '{}';
    crumb.addEventListener('crumb-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, crumbState:event.detail}, targetParent);
    });
  }
  const prism = document.querySelector('[data-prism-beauty]');
  if (prism) {
    prism.dataset.exportState = initial.prismState || '{}';
    prism.addEventListener('prism-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, prismState:event.detail}, targetParent);
    });
  }
  const sprint = document.querySelector('[data-sprint]');
  if (sprint) {
    sprint.dataset.exportState = initial.sprintState || '{}';
    sprint.addEventListener('sprint-state', event => {
      if (typeof event.detail === 'string' && event.detail.length <= 16384)
        parent.postMessage({token, sprintState:event.detail}, targetParent);
    });
  }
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
  let assetBytes = 0;
  for (const [name, value] of siteAssets(site)) {
    const type = assetTypes[name.split('.').pop().toLowerCase()];
    if (!type) continue;
    const bytes = typeof value === 'string' ? new TextEncoder().encode(value)
      : value instanceof Uint8Array ? value : new Uint8Array(value);
    assetBytes += bytes.length;
    if (assetBytes > maxMediaTotal || bytes.length > maxMediaBytes) throw new Error('Embedded assets exceed the media budget');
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
  return {entries, paths, locale:entries[0].locale, render, assetBytes};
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
  let size = 0;
  const count = value => {
    size += utf8Size(value);
    if (size > maxHTMLBytes) throw new Error('HTML export exceeds 24 MiB');
  };

  function add(doc, path) {
    if (paths.length === 1) {
      const script = appendRuntime(doc);
      const html = doc.documentElement.outerHTML;
      if (!hasRepeatedMedia(html)) {
        count(html);
        standalone = ['<!doctype html>', html];
        return;
      }
      script.remove();
    }
    appendRuntime(doc, token, paths, path);
    const html = doc.documentElement.outerHTML.replace(largeMedia(), value => {
      if (!known.has(value)) {
        known.set(value, media.length);
        count(value);
        media.push(value);
      }
      return 'baddyy-embedded://' + token + '/' + known.get(value) + '/';
    });
    const page = {path, html:'<!doctype html>' + html};
    count(serialize(page));
    documents.push(page);
  }

  function finish() {
    if (standalone) return standalone;
    const parts = [
      '<!doctype html><html lang="', escapeHTML(locale),
      '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>',
      escapeHTML(site.meta.name || 'Website'),
      '</title><style>body{margin:0}iframe{display:block;width:100%;height:100vh;height:100dvh;border:0}</style></head>',
      '<body><iframe sandbox="allow-scripts allow-popups',
      documents.some(page=>/data-(?:forgefield|property-config)=/.test(page.html))?' allow-downloads':'',
      documents.some(page=>/data-(?:crumb-field|volume-studio|b2b-project)=/.test(page.html))?' allow-forms':'',
      '" title="Website"></iframe><script>(',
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

async function readMedia(path, budget) {
  const source = new URL(path.startsWith('/assets/') ? '.' + path : path, location.href);
  if (!['http:', 'https:', 'blob:'].includes(source.protocol)) throw new Error('Unsupported media source: ' + source.protocol);
  const response = await fetch(source, {credentials:'omit', signal:AbortSignal.timeout(12000)});
  if (!response.ok || !response.body) throw new Error('Media could not be embedded: ' + source.pathname);
  const type = response.headers.get('content-type')?.split(';')[0] || '';
  if (!/^(?:image|audio|video|font)\//.test(type)) throw new Error('Invalid media: ' + source.pathname);
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      budget.bytes += value.byteLength;
      if (size > maxMediaBytes || budget.bytes > maxMediaTotal) throw new Error('Media exceeds the export budget');
      chunks.push(value);
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  return new Promise((resolve, reject) => {
    const file = new FileReader();
    file.onload = () => resolve(file.result);
    file.onerror = () => reject(file.error);
    file.readAsDataURL(new Blob(chunks, {type}));
  });
}

async function embedReferencedMedia(doc, cache, budget) {
  async function source(path) {
    path = path.trim();
    if (!path || /^(?:data:|#)/i.test(path)) return path;
    if (!cache.has(path)) cache.set(path, await readMedia(path, budget));
    return cache.get(path);
  }
  async function replace(value, pattern, replacement) {
    const parts = [];
    let end = 0;
    for (const match of value.matchAll(pattern)) {
      parts.push(value.slice(end, match.index), await replacement(match));
      end = match.index + match[0].length;
    }
    parts.push(value.slice(end));
    return parts.join('');
  }
  for (const [selector, attribute] of mediaAttributes) {
    for (const node of doc.querySelectorAll(selector)) {
      node.setAttribute(attribute, await source(node.getAttribute(attribute)));
    }
  }
  for (const node of doc.querySelectorAll('img[srcset],source[srcset]')) {
    const candidates = /(?:^|,)(\s*)(data:[^\s]+|[^\s,]+)/gi;
    const value = await replace(node.getAttribute('srcset'), candidates, async ([match, space, path]) =>
      (match.startsWith(',') ? ',' : '') + space + await source(path));
    node.setAttribute('srcset', value);
  }
  const urls = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)]+))\s*\)/gi;
  for (const node of doc.querySelectorAll('style,[style]')) {
    for (const attr of [null, 'style']) {
      if (attr ? !node.hasAttribute(attr) : node.localName !== 'style') continue;
      const value = await replace(attr ? node.getAttribute(attr) : node.textContent, urls,
        async ([, double, single, plain]) => 'url("' + await source(double ?? single ?? plain) + '")');
      if (attr) node.setAttribute(attr, value);
      else node.textContent = value;
    }
  }
}

async function prepareExportParts(site, lang, mode, state = readProjectState(site, mode)) {
  const validated = restoreProjectState(state, site);
  const plan = createExportPlan(validated, lang);
  const assembly = createExportAssembly(validated, plan);
  const cache = new Map();
  const budget = {bytes:plan.assetBytes};
  for (const [index, entry] of plan.entries.entries()) {
    const doc = plan.render(entry);
    await embedReferencedMedia(doc, cache, budget);
    assembly.add(doc, plan.paths[index]);
  }
  return assembly.finish();
}

export async function prepareProjectHTML(site, lang, mode, state) {
  const parts = await prepareExportParts(site, lang, mode, state);
  validateHTMLParts(parts);
  return parts.join('');
}

export async function downloadProject(site, lang, mode, state, verify) {
  const parts = await prepareExportParts(site, lang, mode, state);
  const blob = checkedHTML(parts);
  if (verify) await verify();
  const url = URL.createObjectURL(blob);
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
