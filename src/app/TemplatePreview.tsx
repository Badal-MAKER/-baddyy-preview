/**
 * Template previews from the real renderer: a cover (home page, scaled) on every catalogue card and a
 * full demo (all pages, phone / tablet / desktop widths) before a project is created. Nothing here
 * creates or saves a project — only "Use template" does.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { detailPages, pagePath, renderDocument, t, type DetailPage, type Site, type TemplateInfo } from '../core';
import { SITE_JS, siteCss } from '../export/files';
import { ensurePhotos } from '../catalogue/photo-loader';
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

export function pageDoc(site: Site, pageIndex: number, withScript: boolean, search = '', detail?: DetailPage): string {
  const page = detail?.page ?? site.pages[pageIndex] ?? site.pages[0]!;
  const assetUrl = (path: string) => {
    const asset = site.assets.find(item => item.path === path);
    return asset ? 'data:' + asset.mime + ';base64,' + asset.data : path;
  };
  const html = renderDocument(site, page, { target: 'preview', locale: site.meta.defaultLocale, editable: false, inlineCss: siteCss(site), assetUrl }, detail);
  // The site script runs in the demo too (quiz, search, schedule filter, shop builder); storage is unavailable in the
  // sandboxed frame, so it works in memory. DEMO_JS keeps links and submits inside the demo.
  return withScript ? html.replace('</body>', `<script>${DEMO_JS}</script><script data-demo-search="${encodeURIComponent(search)}">${SITE_JS.replace(/<\/script/gi, '<\\/script')}</script></body>`) : html;
}

const DEVICES = [[390, 'Телефон', 'Phone'], [768, 'Планшет', 'Tablet'], [1280, 'Компьютер', 'Desktop']] as const;

/** Full demo before creating a project (main `zE`): every page and item page, three widths, then "Use template". */
type DemoProps = { tpl: TemplateInfo; initialPage: string; onClose: () => void; onUse: () => void; tip?: ReactNode };

/** Фото шаблона загружаются при первом открытии демо (шаг 4: photo-loader); до этого — то же окно с индикатором. */
export function TemplateDemo(props: DemoProps) {
  const lang = useApp((s) => s.lang);
  const [status, setStatus] = useState<{ id: string; ok: boolean } | null>(null);
  useEffect(() => {
    let live = true;
    const id = props.tpl.id;
    ensurePhotos(id).then(() => { if (live) setStatus({ id, ok: true }); }, () => { if (live) setStatus({ id, ok: false }); });
    return () => { live = false; };
  }, [props.tpl.id]);
  const failed = status?.id === props.tpl.id && !status.ok;
  if (status?.id === props.tpl.id && status.ok) return <DemoView {...props} />;
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  return (
    <Modal title={`${T('Демо', 'Demo')}: ${props.tpl.name[lang]}`} onClose={props.onClose} wide>
      <p role="status" className="p-8 text-center text-sm text-slate-400">
        {failed ? T('Не удалось загрузить фото шаблона. Проверьте соединение и откройте демо снова.', 'Could not load the template photos. Check the connection and open the demo again.') : T('Загружаем фото шаблона…', 'Loading template photos…')}
      </p>
    </Modal>
  );
}

function DemoView({ tpl, initialPage, onClose, onUse, tip }: DemoProps) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  const site = templateSite(tpl, lang);
  const [{ pageIndex, search, detail }, setView] = useState<{ pageIndex: number; search: string; detail?: DetailPage }>(() => ({
    pageIndex: Math.max(0, site.pages.findIndex(page => page.slug === initialPage.replace(/^\/|\/$/g, ''))), search: '',
  }));
  const details = useMemo(() => detailPages(site), [site]);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [device, setDevice] = useState<number>(1280);
  const wrap = useRef<HTMLDivElement>(null);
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
      const d = e.data as { wbDemo?: number; href?: unknown } | null;
      if (e.source !== iframe.current?.contentWindow || e.origin !== 'null' || !d?.wbDemo || typeof d.href !== 'string') return;
      if (!d.href.startsWith('/') || d.href.startsWith('//')) return;
      const destination = new URL(d.href, location.origin);
      if (destination.origin !== location.origin) return;
      const path = destination.pathname.replace(/\/$/, '') || '/';
      const file = site.assets.find(a => a.path === path && a.mime === 'application/octet-stream');
      if (file) {
        const link = document.createElement('a');
        link.download = path.slice(path.lastIndexOf('/') + 1);
        link.href = `data:${file.mime};base64,${file.data}`;
        link.click();
        return;
      }
      const item = details.find(x => `/${x.page.slug}` === path || pagePath(site, x.page.slug, site.meta.defaultLocale, 'preview').replace(/\/$/, '') === path);
      if (item) { setView({ pageIndex: -1, search: destination.search, detail: item }); return; }
      const i = site.pages.findIndex((p) => pagePath(site, p.slug, site.meta.defaultLocale, 'preview').replace(/\/$/, '') === path || `/${p.slug}` === path);
      if (i >= 0) setView({ pageIndex: i, search: destination.search });
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [site, details]);
  const doc = useMemo(() => pageDoc(site, pageIndex, true, search, detail), [site, pageIndex, search, detail]);
  const scale = w ? Math.min(1, w / device) : 1;
  return (
    <Modal title={`${T('Демо', 'Demo')}: ${tpl.name[lang]}`} onClose={onClose} wide>
      <p className="text-sm text-slate-300">{tpl.description[lang]}</p>
      {tip ? <p className="mt-2 text-sm">{tip}</p> : null}
      <p className="mt-1 text-xs text-slate-400">{T('Демо использует пример данных. Формы не отправляются.', 'Demo data is for illustration. Forms are not submitted.')}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={T('Страница демо', 'Demo page')}>
          {site.pages.map((p, i) => (
            <button key={p.id} type="button" onClick={() => setView({ pageIndex: i, search: '' })} aria-pressed={pageIndex === i} className={cls('min-h-9 rounded-md px-2.5 text-xs font-medium ring-1', pageIndex === i ? 'bg-indigo-600 text-white ring-indigo-500' : 'text-slate-300 ring-slate-700')}>{p.slug ? t(p.title, site.meta.defaultLocale).split(' — ')[0] : T('Главная', 'Home')}</button>
          ))}
        </div>
        <span className="flex-1" />
        <div className="flex gap-1" role="group" aria-label={T('Ширина', 'Width')}>
          {DEVICES.map(([px, ru, en]) => <button key={px} type="button" onClick={() => setDevice(px)} aria-pressed={device === px} className={cls('min-h-9 rounded-md px-2.5 text-xs font-medium ring-1', device === px ? 'bg-slate-700 text-white ring-slate-500' : 'text-slate-300 ring-slate-700')}>{lang === 'ru' ? ru : en} {px}</button>)}
        </div>
      </div>
      <div ref={wrap} className="mt-3 h-[60vh] overflow-hidden rounded-lg bg-slate-950 ring-1 ring-slate-800">
        <div className="mx-auto h-full" style={{ width: device * scale }}>
          <iframe key={JSON.stringify([lang, pageIndex, search, detail?.page.id])} ref={iframe} title={T('Демо шаблона', 'Template demo')} sandbox="allow-scripts" srcDoc={doc} className="origin-top-left border-0 bg-white" style={{ width: device, height: `calc(60vh / ${scale})`, transform: `scale(${scale})` }} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>{T('Закрыть', 'Close')}</Button>
        <Button onClick={onUse}>{T('Использовать шаблон', 'Use template')}</Button>
      </div>
    </Modal>
  );
}
