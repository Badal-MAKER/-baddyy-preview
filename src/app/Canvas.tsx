/**
 * Live canvas: the real renderer in a sandboxed iframe. Click a text to edit it in place,
 * click a section to select it. The iframe never navigates (links are intercepted).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { defaultAssetUrl, detailPages, isObj, renderDocument, setText, type Site } from '../core';
import { requestFocus, setSlotAspects } from './focus';
import { siteCss } from '../export/files';
import { getState, select, setPanel, toast, update, useApp } from './store';

const EDITOR_JS = `
(function(){
  var sel = null, editing = null;
  function send(m){ parent.postMessage(Object.assign({ wb: 1 }, m), '*'); }
  function startEdit(f){
    if (editing === f) return;
    editing = f; f.setAttribute('contenteditable', 'plaintext-only'); f.focus();
    var r = document.createRange(); r.selectNodeContents(f); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    send({ type: 'edit-start' });
  }
  // Keyboard access: every editable text is focusable; Enter or F2 starts editing.
  document.querySelectorAll('[data-wb-field]').forEach(function(f){ if (f.tagName !== 'IMG') { f.setAttribute('tabindex', '0'); f.setAttribute('role', 'textbox'); f.setAttribute('aria-label', 'Edit text'); } });
  document.addEventListener('keydown', function(e){
    if (editing) return;
    var f = document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-wb-field]');
    if (f && f.tagName !== 'IMG' && (e.key === 'Enter' || e.key === 'F2')) { e.preventDefault(); e.stopImmediatePropagation(); startEdit(f); var sec = f.closest('[data-wb-section]'); if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') }); }
  });
  document.addEventListener('click', function(e){
    var a = e.target.closest('a'); if (a) e.preventDefault();
    // A photo opens the place where it is changed (section field or a Data record).
    var img = e.target.closest('img, picture'); if (img && img.tagName === 'PICTURE') img = img.querySelector('img');
    if (img && !editing) {
      e.preventDefault(); e.stopPropagation();
      var ps = img.closest('[data-wb-section]'), pf = img.getAttribute('data-wb-field');
      send({ type: 'photo', id: ps ? ps.getAttribute('data-wb-section') : '', field: pf || '', src: img.getAttribute('src') || '' });
      return;
    }
    var f = e.target.closest('[data-wb-field]');
    if (f && f.tagName !== 'IMG') {
      if (editing === f) return;
      e.preventDefault(); e.stopPropagation();
      startEdit(f);
    }
    var sec = e.target.closest('[data-wb-section]');
    if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') });
  }, true);
  document.addEventListener('submit', function(e){ e.preventDefault(); }, true);
  document.addEventListener('input', function(e){ var f = e.target.closest && e.target.closest('[data-wb-field]'); if (f) send({ type: 'text', field: f.getAttribute('data-wb-field'), value: f.innerText }); });
  document.addEventListener('keydown', function(e){
    if (!editing) return;
    if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && !/^(P|DIV|BLOCKQUOTE)$/.test(editing.tagName))) { e.preventDefault(); editing.blur(); }
  });
  document.addEventListener('focusout', function(e){
    if (editing && e.target === editing) { var f = editing; editing = null; f.removeAttribute('contenteditable'); send({ type: 'commit', field: f.getAttribute('data-wb-field'), value: f.innerText }); }
  });
  var t; window.addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(function(){ send({ type: 'scroll', y: scrollY }); }, 80); });
  window.addEventListener('message', function(e){
    var d = e.data || {}; if (!d.wb) return;
    if (d.type === 'scroll') window.scrollTo(0, d.y);
    if (d.type === 'select') {
      if (sel) sel.classList.remove('wb-selected');
      sel = d.id ? document.querySelector('[data-wb-section="' + d.id + '"]') : null;
      if (sel) { sel.classList.add('wb-selected'); if (d.reveal) sel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    if (d.type === 'overflow') send({ type: 'overflow', value: document.documentElement.scrollWidth > innerWidth + 1, width: innerWidth });
  });
  // Frame proportions of every photo, so the crop dialog can offer «Fit the block».
  function frames(){ var list = []; document.querySelectorAll('img').forEach(function(i){ var s = i.getAttribute('src') || ''; if (s && i.clientWidth > 20 && i.clientHeight > 20) list.push({ k: s.length + ':' + s.slice(-96), w: i.clientWidth, h: i.clientHeight }); }); send({ type: 'frames', list: list }); }
  window.addEventListener('load', frames); var ft; window.addEventListener('resize', function(){ clearTimeout(ft); ft = setTimeout(frames, 200); });
  send({ type: 'ready' }); setTimeout(frames, 300);
})();`;

const EDITOR_CSS = `[data-wb-section] img{cursor:pointer}[data-wb-section] img:hover{outline:3px dashed rgba(99,102,241,.75);outline-offset:-3px}[data-wb-field]{cursor:text}[data-wb-field]:focus-visible{outline:2px solid #6366F1;outline-offset:2px}[data-wb-field]:hover{outline:2px dashed rgba(99,102,241,.6);outline-offset:2px}[contenteditable]{outline:2px solid #6366F1!important;outline-offset:2px;background:rgba(99,102,241,.06)}[data-wb-section]{position:relative}[data-wb-section]:hover{box-shadow:inset 0 0 0 1px rgba(99,102,241,.35)}.wb-selected{box-shadow:inset 0 0 0 2px #6366F1!important}img[data-wb-field]{cursor:pointer}`;

/** Where a tapped canvas photo is edited: its section field, a collection record, or nowhere (template art). */
function openPhoto(site: Site, d: { id?: string; field?: string; src?: string }) {
  const ru = getState().lang === 'ru';
  if (d.field) {
    const [secId, path] = d.field.split('|');
    // kit images mark their alt text (`image.alt`); the field itself is `image`.
    if (secId && path) { select(secId); requestFocus({ panel: 'inspector', path: path.replace(/\.alt$/, '') }); return; }
  }
  const src = d.src ?? '';
  const resolve = defaultAssetUrl(site, 'preview');
  for (const col of site.collections) {
    for (const f of col.fields.filter((x) => x.type === 'image')) {
      for (const item of col.items) {
        const v = item.data[f.key];
        const own = isObj(v) ? String(v.src ?? '') : typeof v === 'string' ? v : '';
        if (own && src && (src === own || src === resolve(own) || src.endsWith(own))) {
          if (d.id) select(d.id);
          setPanel('data');
          requestFocus({ panel: 'data', collection: col.id, item: item.id, path: `${item.id}.${f.key}` });
          return;
        }
      }
    }
  }
  if (d.id) select(d.id);
  toast(ru ? 'Это фото — часть оформления шаблона, в редакторе оно не меняется. Тексты и остальные фото секции — в «Свойствах».' : 'This photo is part of the template design and is not edited here. The section’s text and other photos are in Properties.');
}

/** Full preview HTML for a page (also used by the responsive QA check). */
export function previewHtml(pageId: string, editable: boolean): string {
  const s = getState();
  const site = s.site!;
  const page = site.pages.find((p) => p.id === pageId) ?? site.pages[0]!;
  const detail = detailPages(site).find((d) => d.page.id === pageId);
  const html = renderDocument(site, detail?.page ?? page, { target: 'preview', locale: s.locale, editable, inlineCss: siteCss(site) + (editable ? EDITOR_CSS : '') }, detail);
  return editable ? html.replace('</body>', `<script>${EDITOR_JS}</script></body>`) : html;
}

export function Canvas() {
  const site = useApp((s) => s.site);
  const pageId = useApp((s) => s.pageId);
  const locale = useApp((s) => s.locale);
  const device = useApp((s) => s.device);
  const sectionId = useApp((s) => s.sectionId);
  const ref = useRef<HTMLIFrameElement>(null);
  const editing = useRef(false);
  const scrollY = useRef(0);
  const [frozen, setFrozen] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth - 32, h: el.clientHeight - 32 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const html = useMemo(() => (site ? previewHtml(pageId, true) : ''), [site, pageId, locale]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow || !e.data?.wb) return;
      const d = e.data as { type: string; id?: string; field?: string; value?: string; y?: number };
      const st = getState();
      if (d.type === 'ready') {
        ref.current?.contentWindow?.postMessage({ wb: 1, type: 'scroll', y: scrollY.current }, '*');
        ref.current?.contentWindow?.postMessage({ wb: 1, type: 'select', id: st.sectionId }, '*');
      }
      if (d.type === 'scroll') scrollY.current = d.y ?? 0;
      if (d.type === 'select' && d.id) select(d.id);
      if (d.type === 'frames') setSlotAspects((e.data as { list?: { k: string; w: number; h: number }[] }).list ?? []);
      if (d.type === 'photo' && st.site) openPhoto(st.site, d as { id?: string; field?: string; src?: string });
      if (d.type === 'edit-start') { editing.current = true; setFrozen(html); }
      if ((d.type === 'text' || d.type === 'commit') && d.field && st.site) {
        const [secId, path] = d.field.split('|');
        if (!secId || !path) return;
        const next = setText(st.site, secId, path, st.locale, (d.value ?? '').replace(/\u00a0/g, ' ').replace(/\n+$/, ''));
        if (d.type === 'text') update(next, { transient: true });
        else { editing.current = false; update(next); setFrozen(null); }
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [html]);

  useEffect(() => { ref.current?.contentWindow?.postMessage({ wb: 1, type: 'select', id: sectionId, reveal: true }, '*'); }, [sectionId]);

  if (!site) return null;
  // The page is always laid out at the chosen device width (390 / 768 / 1280 px) and scaled to fit,
  // so the preview shows the same breakpoints as the exported site (audit F10).
  const scale = box.w ? Math.min(1, box.w / device) : 1;
  return (
    <div ref={wrap} className="h-full overflow-auto bg-slate-950 p-2 sm:p-4">
      <div className="mx-auto" style={{ width: device * scale, height: box.h ? box.h : undefined }}>
        <iframe
          ref={ref}
          title="Canvas"
          sandbox="allow-scripts"
          srcDoc={frozen ?? html}
          className="origin-top-left rounded-lg bg-white shadow-2xl ring-1 ring-slate-800"
          style={{ width: device, height: box.h ? box.h / scale : '70vh', transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

/** Responsive check: render every page at 360 / 768 / 1280 px and detect horizontal overflow. */
export async function responsiveCheck(pageIds: string[]): Promise<{ pageId: string; width: number; overflow: boolean }[]> {
  const out: { pageId: string; width: number; overflow: boolean }[] = [];
  for (const pageId of pageIds) {
    for (const width of [360, 768, 1280]) {
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.style.cssText = `position:fixed;left:-20000px;top:0;width:${width}px;height:800px;border:0`;
      frame.srcdoc = previewHtml(pageId, true);
      document.body.appendChild(frame);
      const overflow = await new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => { window.removeEventListener('message', onMsg); resolve(false); }, 4000);
        function onMsg(e: MessageEvent) {
          if (e.source !== frame.contentWindow || !e.data?.wb) return;
          if (e.data.type === 'ready') setTimeout(() => frame.contentWindow?.postMessage({ wb: 1, type: 'overflow' }, '*'), 150);
          if (e.data.type === 'overflow') { clearTimeout(timer); window.removeEventListener('message', onMsg); resolve(!!e.data.value); }
        }
        window.addEventListener('message', onMsg);
      });
      frame.remove();
      out.push({ pageId, width, overflow });
    }
  }
  return out;
}
