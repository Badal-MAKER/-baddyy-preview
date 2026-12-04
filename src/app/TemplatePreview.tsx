/**
 * Template previews from the real renderer: a cover (home page, scaled) on every catalogue card and a
 * full demo (all pages, phone / tablet / desktop widths) before a project is created. Nothing here
 * creates or saves a project — only "Use template" does.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { pagePath, renderDocument, t, type Site, type TemplateInfo } from '../core';
import { SITE_JS, siteCss } from '../export/files';
import { useApp } from './store';
import { Button, Modal, cls } from './ui';

const cache = new Map<string, Site>();
/** The template as a site in the UI language (built once per template and language). */
export function templateSite(tpl: TemplateInfo, lang: 'ru' | 'en'): Site {
  const key = `${tpl.id}:${lang}`;
  if (!cache.has(key)) cache.set(key, tpl.build({ locales: lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'] }));
  return cache.get(key)!;
}

/** Links inside the demo switch pages (same site) and never navigate the frame. */
const DEMO_JS = `document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();parent.postMessage({wbDemo:1,href:a.getAttribute('href')},'*');},true);document.addEventListener('submit',function(e){e.preventDefault();},true);`;

function pageDoc(site: Site, pageIndex: number, withScript: boolean, search = ''): string {
  const page = site.pages[pageIndex] ?? site.pages[0]!;
  const assetUrl = (path: string) => {
    const asset = site.assets.find(item => item.path === path);
    return asset ? 'data:' + asset.mime + ';base64,' + asset.data : path;
  };
  const html = renderDocument(site, page, { target: 'preview', locale: site.meta.defaultLocale, editable: false, inlineCss: siteCss(site), assetUrl });
  // The site script runs in the demo too (quiz, search, schedule filter, shop builder); storage is unavailable in the
  // sandboxed frame, so it works in memory. DEMO_JS keeps links and submits inside the demo.
  return withScript ? html.replace('</body>', `<script>${DEMO_JS}</script><script data-demo-search="${encodeURIComponent(search)}">${SITE_JS.replace(/<\/script/gi, '<\\/script')}</script></body>`) : html;
}

/** Card cover: the real home page at desktop width, scaled to the card; rendered when scrolled into view. */
export function TemplateCover({ tpl, lang }: { tpl: TemplateInfo; lang: 'ru' | 'en' }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e!.contentRect.width));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  // Built when the browser is idle, so covers never delay the first click (open a project, use a template).
  const [doc, setDoc] = useState('');
  useEffect(() => {
    if (!visible) return;
    let done = false;
    const run = () => { if (!done) setDoc(pageDoc(templateSite(tpl, lang), 0, false)); };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const id = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 1500 }) : window.setTimeout(run, 200);
    return () => { done = true; if (w.cancelIdleCallback) w.cancelIdleCallback(id); else window.clearTimeout(id); };
  }, [visible, tpl, lang]);
  const site = templateSite(tpl, lang);
  const scale = width ? width / 1280 : 0.25;
  return (
    <div ref={box} className="relative h-44 overflow-hidden" style={{ background: `linear-gradient(135deg, ${site.theme.colors.primary}, ${site.theme.colors.secondary})` }} aria-hidden="true">
      {doc ? <iframe title="" tabIndex={-1} sandbox="" srcDoc={doc} loading="lazy" className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white" style={{ width: 1280, height: 176 / scale, transform: `scale(${scale})` }} /> : null}
    </div>
  );
}

const DEVICES = [[390, 'Телефон', 'Phone'], [768, 'Планшет', 'Tablet'], [1280, 'Компьютер', 'Desktop']] as const;

/** Full demo before creating a project: every page, three widths, then "Use template". */
export function TemplateDemo({ tpl, initialPage, onClose, onUse }: {
  tpl: TemplateInfo; initialPage: string; onClose: () => void; onUse: () => void;
}) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  const site = templateSite(tpl, lang);
  const [demoSearch, setDemoSearch] = useState('');
  const [pageIndex, setPageIndex] = useState(() => Math.max(0, site.pages.findIndex(page => page.slug === initialPage.replace(/^\/|\/$/g, ''))));
  const [device, setDevice] = useState<number>(1280);
  const wrap = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e!.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const d = e.data as { wbDemo?: number; href?: string } | null;
      if (e.source !== iframe.current?.contentWindow || e.origin !== 'null' || !d?.wbDemo || !d.href) return;
      if (!d.href.startsWith('/') || d.href.startsWith('//')) return;
      const destination = new URL(d.href, location.origin);
      if (destination.origin !== location.origin) return;
      const path = destination.pathname.replace(/\/$/, '') || '/';
      const i = site.pages.findIndex((p) => pagePath(site, p.slug, site.meta.defaultLocale, 'preview').replace(/\/$/, '') === path || `/${p.slug}` === path);
      if (i >= 0) { setDemoSearch(destination.search); setPageIndex(i); }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [site]);
  const doc = useMemo(() => pageDoc(site, pageIndex, true, demoSearch), [site, pageIndex, demoSearch]);
  const scale = w ? Math.min(1, w / device) : 1;
  return (
    <Modal title={`${T('Демо', 'Demo')}: ${tpl.name[lang]}`} onClose={onClose} wide>
      <p className="text-sm text-slate-300">{tpl.description[lang]}</p>
      <p className="mt-1 text-xs text-slate-400">{T('Страницы', 'Pages')}: {site.pages.map((p) => t(p.title, site.meta.defaultLocale).split(' — ')[0]).join(' · ')}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={T('Страница демо', 'Demo page')}>
          {site.pages.map((p, i) => (
            <button key={p.id} type="button" onClick={() => { setDemoSearch(''); setPageIndex(i); }} aria-pressed={pageIndex === i} className={cls('min-h-9 rounded-md px-2.5 text-xs font-medium ring-1', pageIndex === i ? 'bg-indigo-600 text-white ring-indigo-500' : 'text-slate-300 ring-slate-700')}>/{p.slug}</button>
          ))}
        </div>
        <span className="flex-1" />
        <div className="flex gap-1" role="group" aria-label={T('Ширина', 'Width')}>
          {DEVICES.map(([px, ru, en]) => <button key={px} type="button" onClick={() => setDevice(px)} aria-pressed={device === px} className={cls('min-h-9 rounded-md px-2.5 text-xs font-medium ring-1', device === px ? 'bg-slate-700 text-white ring-slate-500' : 'text-slate-300 ring-slate-700')}>{lang === 'ru' ? ru : en} {px}</button>)}
        </div>
      </div>
      <div ref={wrap} className="mt-3 h-[60vh] overflow-hidden rounded-lg bg-slate-950 ring-1 ring-slate-800">
        <div className="mx-auto h-full" style={{ width: device * scale }}>
          <iframe key={pageIndex + demoSearch} ref={iframe} title={T('Демо шаблона', 'Template demo')} sandbox="allow-scripts" srcDoc={doc} className="origin-top-left border-0 bg-white" style={{ width: device, height: `calc(60vh / ${scale})`, transform: `scale(${scale})` }} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>{T('Закрыть', 'Close')}</Button>
        <Button onClick={onUse}>{T('Использовать шаблон', 'Use template')}</Button>
      </div>
    </Modal>
  );
}
