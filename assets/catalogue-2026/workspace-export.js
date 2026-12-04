import { Q as enumeratePages, a as renderPage, s as siteStyles, Y as siteScript, _ as siteAssets } from '../index-BIh05mbW.js';

import { readProjectState, restoreProjectState } from './project-state.js';

const serialize = value => JSON.stringify(value).replace(/</g, '\\u003c');

function navigate(pages, token) {
  let frame = document.querySelector('iframe');
  function open() {
    const key = location.hash.slice(1);
    const page = pages.find(item => item.path === key) || pages[0];
    const next = frame.cloneNode(false);
    next.srcdoc = page.html;
    frame.replaceWith(next);
    frame = next;
  }
  addEventListener('hashchange', open);
  addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.data?.token !== token) return;
    const matching = pages.find(page => page.path === event.data.path);
    if (!matching) return;
    if (location.hash.slice(1) === matching.path) open();
    else location.hash = matching.path;
  });
  open();
}

function frameNavigation(token, paths, current) {
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    const href = link?.getAttribute('href');
    if (!href || href.startsWith('#') || /^(?:[a-z]+:|\/\/)/i.test(href) || link.target === '_blank' || link.hasAttribute('download')) return;
    try {
      const path = new URL(href, 'https://export.invalid' + current).pathname.replace(/(?:index\.html)?\/$|index\.html$/g, '') || '/';
      if (!paths.includes(path)) return;
      event.preventDefault();
      parent.postMessage({token, path}, '*');
    } catch {
      return;
    }
  });
}

export function buildProjectHTML(site, lang, additionalAssets = new Map()) {
  const plan = enumeratePages(site, 'preview');
  const entries = plan.filter(entry => entry.locale === lang).concat(plan.filter(entry => entry.locale !== lang));
  if (!entries.length) throw new Error('No pages to export');
  const normalize = path => ('/' + path.replace(/^\/+|(?:index\.html)?\/$|index\.html$/g, '')) || '/';
  const paths = entries.map(entry => normalize(entry.path));
  const token = Math.random().toString(36).slice(2);
  const css = siteStyles(site);
  const dataURLs = new Map(additionalAssets);
  const types = {svg:'image/svg+xml',webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',avif:'image/avif',woff2:'font/woff2'};
  for (const [name, bytes] of siteAssets(site)) {
    const type = types[name.split('.').pop().toLowerCase()];
    if (!type) continue;
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += 8192) binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    dataURLs.set('/' + name, 'data:' + type + ';base64,' + btoa(binary));
  }
  const embedAssets = value => value.replace(/\/assets\/[\w./-]+/g, path => dataURLs.get(path) || path);
  const pages = entries.map(({page, locale, detail}, i) => {
    const document = new DOMParser().parseFromString(embedAssets(renderPage(site, page, {target:'preview',locale,inlineCss:css},detail)), 'text/html');
    for (const element of document.querySelectorAll('script[src],link[rel~="stylesheet"],link[rel="preconnect"],link[rel="dns-prefetch"],link[rel="prefetch"],link[rel="preload"]')) element.remove();
    for (const style of document.querySelectorAll('style')) style.textContent = style.textContent.replace(/@import\s+[^;]+;/gi, '');
    for (const element of document.querySelectorAll('img[src],video[poster],source[src],audio[src],video[src],embed[src],iframe[src]')) {
      for (const key of ['src', 'poster']) {
        const value = element.getAttribute(key);
        if (additionalAssets.has(value)) element.setAttribute(key, additionalAssets.get(value));
      }
    }
    const script = document.createElement('script');
    script.textContent = siteScript + (entries.length > 1
      ? '\n;(' + frameNavigation.toString() + ')(' + serialize(token) + ',' + serialize(paths) + ',' + serialize(paths[i]) + ');'
      : '');
    document.body.append(script);
    return {path:paths[i],html:'<!doctype html>' + document.documentElement.outerHTML};
  });
  if (pages.length === 1) return pages[0].html;
  const outer = new DOMParser().parseFromString('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}iframe{display:block;width:100%;height:100vh;height:100dvh;border:0}</style></head><body><iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" title="Website"></iframe></body></html>', 'text/html');
  outer.title = site.meta.name || 'Website';
  outer.documentElement.lang = entries[0].locale;
  const script = outer.createElement('script');
  script.textContent = '(' + navigate.toString() + ')(' + serialize(pages) + ',' + serialize(token) + ');';
  outer.body.append(script);
  return '<!doctype html>' + outer.documentElement.outerHTML;
}

async function embedReferencedMedia(markup) {
  const document = new DOMParser().parseFromString(markup, 'text/html');
  const pageData = Array.from(document.querySelectorAll('script')).find(script => script.textContent.startsWith('(function navigate('));
  const html = pageData?.textContent.match(/\)\((\[.*\]),"[^"]*"\);$/s)?.[1];
  const pages = html ? JSON.parse(html).map(page => new DOMParser().parseFromString(page.html, 'text/html')) : [document];
  const urls = new Set();
  for (const page of pages) {
    for (const element of page.querySelectorAll('img[src],video[poster],source[src],audio[src],video[src]')) {
      for (const key of ['src', 'poster']) {
        const path = element.getAttribute(key);
        if (path && !/^(?:data:|#)/i.test(path)) urls.add(path);
      }
    }
  }
  const assets = new Map();
  await Promise.all(Array.from(urls, async path => {
    const source = path.startsWith('/assets/') ? new URL('.' + path, location.href) : new URL(path, location.href);
    if (!['http:', 'https:', 'blob:'].includes(source.protocol)) throw new Error('Unsupported media source');
    const response = await fetch(source, {credentials:'omit',signal:AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error('Media could not be embedded: ' + source.hostname + source.pathname);
    const blob = await response.blob();
    if (!/^(?:image|audio|video)\//.test(blob.type)) throw new Error('Invalid media: ' + source.pathname);
    const value = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    assets.set(path, value);
  }));
  return assets;
}

export async function downloadProject(site, lang, mode) {
  site = restoreProjectState(readProjectState(site, mode), site);
  const initial = buildProjectHTML(site, lang);
  const assets = await embedReferencedMedia(initial);
  const final = assets.size ? buildProjectHTML(site, lang, assets) : initial;
  const url = URL.createObjectURL(new Blob([final], {type:'text/html;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = (site.meta.name || 'baddyy').replace(/[^\p{L}\p{N}-]+/gu, '-').replace(/^-|-$/g, '') + '.html';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
