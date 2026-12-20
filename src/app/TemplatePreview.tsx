/**
 * Template previews from the real renderer: a cover (home page, scaled) on every catalogue card and a
 * full demo (all pages, phone / tablet / desktop widths) before a project is created. Nothing here
 * creates or saves a project — only "Use template" does.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { defaultAssetUrl, detailPages, pagePath, renderDocument, t, type DetailPage, type Site, type TemplateInfo } from '../core';
import { SITE_JS, siteCss } from '../export/files';
import { isPropertyTemplate } from '../catalogue/property';
import { isB2bProjectTemplate } from '../catalogue/b2b-projects';
import { ensurePhotos } from '../catalogue/photo-loader';
import { assetSource } from '../catalogue/asset-sources';
import { useApp } from './store';
import { loc, pick, type UiLang } from './i18n';


const cache = new Map<string, Site>();
/** The template as a site in the UI language (built once per template and language). */
export function templateSite(tpl: TemplateInfo, lang: UiLang): Site {
  const key = `${tpl.id}:${lang}`;
  if (!cache.has(key)) cache.set(key, (tpl.buildPreview ?? tpl.build).call(tpl, { locales: lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'] }));
  return cache.get(key)!;
}

/** Links inside the demo switch pages (same site) and never navigate the frame. */
const DEMO_JS = (captureNavigation: boolean) => `document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();parent.postMessage({wbDemo:1,href:a.getAttribute('href')},'*');},${captureNavigation});document.addEventListener('submit',function(e){e.preventDefault();},true);`;

const statefulDemo = (id: string | undefined) => id === 'crumb-field' || id === 'volume-studio' || isB2bProjectTemplate(id) || isPropertyTemplate(id);

/** `linkFiles`: photos loaded from the site's own files are referenced by URL instead of inlined (live demo window only). */
export function pageDoc(site: Site, pageIndex: number, withScript: boolean, search = '', detail?: DetailPage, locale = site.meta.defaultLocale, frameState = '', linkFiles = false): string {
  const page = detail?.page ?? site.pages[pageIndex] ?? site.pages[0]!;
  // Built-in placeholder art has no file on the site: the preview inlines it (as the editor canvas does).
  const fallbackUrl = defaultAssetUrl(site, 'preview');
  const assetUrl = (path: string) => {
    const asset = site.assets.find(item => item.path === path);
    if (!asset) return fallbackUrl(path);
    // Images only: the sandboxed frame has an opaque origin, and fonts by URL would need CORS headers.
    return (linkFiles && asset.mime.startsWith('image/') && assetSource(asset.data)) || 'data:' + asset.mime + ';base64,' + asset.data;
  };
  let html = renderDocument(site, page, { target: 'preview', locale, editable: false, inlineCss: siteCss(site, assetUrl), assetUrl }, detail);
  // Demo only: long words (Russian especially) in narrow hero columns wrap instead of pushing the page sideways.
  // Exports keep the published catalogue's markup and CSS byte for byte (tests/golden).
  html = html.replace('</head>', '<style>.wb-hero :is(h1,h2){overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}</style></head>');
  if (statefulDemo(site.meta.templateId) && withScript) {
    const state = frameState.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    if (isB2bProjectTemplate(site.meta.templateId) || isPropertyTemplate(site.meta.templateId)) {
      html = html.replace('data-b2b-project=""', 'data-b2b-project="" data-export-state="' + state + '"');
      html = html.replace('</head>', '<script>document.addEventListener("site-b2b-state",function(event){parent.postMessage({wbDemo:1,projectState:event.detail},"*")},true);</script></head>');
    } else if (site.meta.templateId === 'volume-studio') {
      html = html.replace('data-volume-studio=""', 'data-volume-studio="" data-export-state="' + state + '"');
      html = html.replace('</head>', '<script>document.addEventListener("wb-demo-state",function(event){parent.postMessage({wbDemo:1,volumeState:event.detail},"*")},true);</script></head>');
    } else {
      html = html.replace('data-crumb-field=""', 'data-crumb-field="" data-export-state="' + state + '"');
      html = html.replace('</head>', '<script>document.addEventListener("crumb-state",function(event){parent.postMessage({wbDemo:1,crumbState:event.detail},"*")},true);</script></head>');
    }
  }
  // The site script runs in the demo too (quiz, search, schedule filter, shop builder); storage is unavailable in the
  // sandboxed frame, so it works in memory. DEMO_JS keeps links and submits inside the demo.
  const demoHost = isPropertyTemplate(site.meta.templateId) && typeof location !== 'undefined' ? ` data-property-demo-host="${encodeURIComponent(location.href)}"` : '';
  return withScript ? html.replace('</body>', `<script>${DEMO_JS(!statefulDemo(site.meta.templateId))}</script><script data-demo-search="${encodeURIComponent(search)}"${demoHost}>${SITE_JS.replace(/<\/script/gi, '<\\/script')}</script></body>`) : html;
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
    (props.tpl.preparePreview ? props.tpl.preparePreview() : ensurePhotos(id)).then(() => { if (live) setStatus({ id, ok: true }); }, () => { if (live) setStatus({ id, ok: false }); });
    return () => { live = false; };
    // Keyed by the template id on purpose: a parent may pass a new object for the same template on every render,
    // and photos must load once per template, not once per render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.tpl.id]);
  const failed = status?.id === props.tpl.id && !status.ok;
  if (status?.id === props.tpl.id && status.ok) return <DemoView {...props} />;
  const T = (r: string, e: string) => pick(lang, r, e);
  return (
    <DemoShell name={loc(lang, props.tpl.name)} label={`${T('Демо', 'Demo')}: ${loc(lang, props.tpl.name)}`} onClose={props.onClose} device={1280} setDevice={() => {}}
      status={<p role="status" className="baddyy-field-demo-status">
        {failed ? T('Не удалось загрузить фото шаблона. Проверьте соединение и откройте демо снова.', 'Could not load the template photos. Check the connection and open the demo again.') : T('Загружаем фото шаблона…', 'Loading template photos…')}
      </p>} />
  );
}

function DemoView({ tpl, initialPage, onClose, onUse, tip }: DemoProps) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => pick(lang, r, e);
  const site = templateSite(tpl, lang);
  // Open in the app's language whenever the template has it: some templates keep Russian as their default locale.
  const [locale, setLocale] = useState(() => (site.meta.locales.includes(lang) ? lang : site.meta.defaultLocale));
  const frameState = useRef('');
  const [initialFrameState, setInitialFrameState] = useState('');
  const [{ pageIndex, search, detail }, setView] = useState<{ pageIndex: number; search: string; detail?: DetailPage }>(() => {
    const [slug, query] = isPropertyTemplate(tpl.id) ? initialPage.split('?', 2) : [initialPage];
    return {
      pageIndex: Math.max(0, site.pages.findIndex(page => page.slug === (slug ?? '').replace(/^\/|\/$/g, ''))),
      search: query && query.length <= 4096 ? '?' + query : '',
    };
  });
  const details = useMemo(() => detailPages(site), [site]);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [device, setDevice] = useState<number>(() => (matchMedia('(max-width: 767px)').matches ? 390 : 1280));
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const d = e.data as { wbDemo?: number; href?: unknown; crumbState?: unknown; volumeState?: unknown; projectState?: unknown } | null;
      if (e.source !== iframe.current?.contentWindow || e.origin !== 'null' || !d?.wbDemo) return;
      if ((isB2bProjectTemplate(tpl.id) || isPropertyTemplate(tpl.id)) && typeof d.projectState === 'string' && d.projectState.length <= 262144) {
        frameState.current = d.projectState;
        return;
      }
      if (tpl.id === 'volume-studio' && typeof d.volumeState === 'string' && d.volumeState.length <= 65536) {
        frameState.current = d.volumeState;
        return;
      }
      if (tpl.id === 'crumb-field' && typeof d.crumbState === 'string' && d.crumbState.length <= 16384) {
        frameState.current = d.crumbState;
        return;
      }
      if (typeof d.href !== 'string') return;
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
      // A page of any locale (the site's en/ru switcher links to /ru/… and /…): switch the demo's locale too.
      // Only the stateful demos carry their in-memory state across the switch.
      for (const targetLocale of site.meta.locales) {
        const index = site.pages.findIndex(p => (pagePath(site, p.slug, targetLocale, 'preview').replace(/\/$/, '') || '/') === path);
        if (index < 0) continue;
        if (statefulDemo(tpl.id)) setInitialFrameState(frameState.current);
        setLocale(targetLocale);
        setView({ pageIndex: index, search: destination.search });
        return;
      }
      const item = details.find(x => `/${x.page.slug}` === path || pagePath(site, x.page.slug, locale, 'preview').replace(/\/$/, '') === path);
      if (item) { setView({ pageIndex: -1, search: destination.search, detail: item }); return; }
      const i = site.pages.findIndex((p) => pagePath(site, p.slug, locale, 'preview').replace(/\/$/, '') === path || `/${p.slug}` === path);
      if (i >= 0) setView({ pageIndex: i, search: destination.search });
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [site, details, locale, tpl.id]);
  const doc = useMemo(() => pageDoc(site, pageIndex, true, search, detail, locale, initialFrameState, true), [site, pageIndex, search, detail, locale, initialFrameState]);
  const page = detail?.page ?? site.pages[pageIndex] ?? site.pages[0]!;
  const pageName = (p: Site['pages'][number]) => (p.slug ? t(p.title, locale).split(' — ')[0] : T('Главная', 'Home'));
  const pageText = (page.slug ? t(page.description, locale) : '') || loc(lang, tpl.description);
  return (
    <DemoShell name={loc(lang, tpl.name)} label={`${T('Демо', 'Demo')}: ${loc(lang, tpl.name)}`} onClose={onClose} onUse={onUse} device={device} setDevice={setDevice}
      pageSelect={
        <label className="baddyy-field-demo-page">{T('Страница демо', 'Preview page')}
          <select value={detail ? 'detail' : String(pageIndex)} onChange={(e) => { if (e.target.value !== 'detail') { setInitialFrameState(frameState.current); setView({ pageIndex: Number(e.target.value), search: '' }); } }}>
            {site.pages.map((p, i) => <option key={p.id} value={String(i)}>{pageName(p)}</option>)}
            {detail ? <option value="detail">{t(detail.page.title, locale).split(' — ')[0]}</option> : null}
          </select>
        </label>
      }
      footer={<p><strong>{pageName(page)} · </strong>{pageText}{tip ? <> {tip}</> : null} <span className="baddyy-field-demo-note">{T('Пример данных, формы не отправляются.', 'Sample data; forms are not submitted.')}</span></p>}
      frame={(width, height, scale) => (
        <iframe key={JSON.stringify([lang, locale, pageIndex, search, detail?.page.id])} ref={iframe} title={T('Демо шаблона', 'Template demo')} sandbox={statefulDemo(tpl.id) ? 'allow-scripts allow-forms' : 'allow-scripts'} srcDoc={doc}
          style={{ width, height, transform: `scale(${scale})` }} />
      )}
    />
  );
}

type ShellProps = {
  name: string; label: string; onClose: () => void; onUse?: () => void; device: number; setDevice: (n: number) => void;
  pageSelect?: ReactNode; footer?: ReactNode; frame?: (width: number, height: number, scale: number) => ReactNode; status?: ReactNode;
};
/** One demo window for every template, the same as the FIELD STANDARD / PRISM BEAUTY store demos:
 * title and close, three equal width buttons, a page list, the scaled page and a footer with "Use template". */
function DemoShell({ name, label, onClose, onUse, device, setDevice, pageSelect, footer, frame, status }: ShellProps) {
  const lang = useApp((s) => s.lang);
  const T = (r: string, e: string) => pick(lang, r, e);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = dialog.current!;
    if (!el.open) el.showModal();
    const surface = stage.current!;
    const measure = () => setBounds({ width: surface.clientWidth, height: surface.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(surface);
    return () => { ro.disconnect(); el.close(); prev?.focus?.(); };
  }, []);
  const scale = Math.min(1, bounds.width / device) || 1;
  return (
    <dialog ref={dialog} aria-label={label} className="baddyy-workspace-dialog baddyy-field-demo" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <header className="baddyy-field-demo-title">
        <h2>{name}</h2>
        <button type="button" className="baddyy-workspace-close" onClick={onClose} aria-label="Close" title={T('Закрыть демо', 'Close demo')}>×</button>
      </header>
      <div role="group" aria-label={T('Ширина', 'Width')} className="baddyy-field-demo-widths">
        {DEVICES.map(([px, ru, en]) => <button key={px} type="button" aria-pressed={device === px} aria-label={`${pick(lang, ru, en)} ${px}`} onClick={() => setDevice(px)}>{lang === 'ru' ? ru : en}</button>)}
      </div>
      {pageSelect ?? <span />}
      <div ref={stage} className="baddyy-field-demo-stage">
        {status ?? (frame && bounds.height ? (
          <div className="baddyy-field-demo-viewport" style={{ width: Math.min(bounds.width, device), height: bounds.height }}>
            {frame(device, Math.ceil(bounds.height / scale), scale)}
          </div>
        ) : null)}
      </div>
      <footer className="baddyy-field-demo-footer">
        {footer ?? <span />}
        {onUse ? <button type="button" className="baddyy-workspace-choice" onClick={onUse}>{T('Использовать шаблон', 'Use template')}</button> : null}
      </footer>
    </dialog>
  );
}
