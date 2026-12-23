/**
 * Live canvas: the real renderer in a sandboxed iframe. Click a text to edit it in place,
 * click a section to select it. The iframe never navigates (links are intercepted).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { kitFor, kitOwnPhotoSrc, kitPhotoSrc, kitState, kitTextKey } from '../catalogue/estates/kit';
import { defaultAssetUrl, detailPages, getPath, setPath, t, duplicateSection, findSection, isObj, moveSection, removeSection, renderDocument, setText, updateSection, type Site } from '../core';
import { listOwnTexts } from '../catalogue/own-texts';
import { HIGHLIGHT_EVENT, peekField, requestFocus, setSlotAspects } from './focus';
import { siteCss } from '../export/files';
import { getState, goFlexible, select, setLocale, setPage, setPanel, toast, update, useApp } from './store';
import { pick, translate, type UiLang } from './i18n';

/**
 * Runs before the template's scripts: their DOM observers do not see the text being typed on the canvas. Without this some
 * page scripts put the template text back after every letter (URBANKEY, FORMA HOMES, SOLA QUARTER re-translate each node).
 */
const EDITOR_HEAD_JS = `(function(){
  var Native = window.MutationObserver; if (!Native) return;
  function Observer(callback){
    return new Native(function(records, self){
      var typed = window.__wbEditing;
      var rest = typed ? records.filter(function(r){ return !typed.contains(r.target); }) : records;
      if (rest.length) callback.call(self, rest, self);
    });
  }
  Observer.prototype = Native.prototype;
  window.MutationObserver = Observer;
})();`;

/** One-page templates open their subpages by `#/…`: the canvas drawn again after an edit opens the subpage it was on. */
const routeJs = (route: string) => `(function(){
  var route = ${JSON.stringify(route).replace(/</g, '\\u003c')};
  if (route) {
    // set before the template starts, so it opens there by itself; this change is not a visit for its own listeners
    window.addEventListener('hashchange', function(e){ e.stopImmediatePropagation(); }, { capture: true, once: true });
    try { location.hash = route; } catch (e) {}
  }
  window.addEventListener('hashchange', function(){ parent.postMessage({ wb: 1, type: 'route', hash: location.hash }, '*'); });
})();`;

const EDITOR_JS = `
(function(){
  var sel = null, editing = null, cfg = { lang: 'en', pro: false }, bar = null, ebar = null;
  function send(m){ parent.postMessage(Object.assign({ wb: 1 }, m), '*'); }
  function L(ru, en){ return cfg.lang === 'ru' ? ru : cfg.lang === 'en' ? en : (cfg.t && cfg.t[en]) || en; }
  // Small toolbars live in a shadow root, so the site's own CSS never restyles them.
  var BAR_CSS = ':host{all:initial}div{display:flex;gap:4px;padding:4px;border-radius:10px;background:#0f172a;box-shadow:0 6px 20px rgba(15,23,42,.35);font:600 12px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}button{all:unset;cursor:pointer;color:#fff;padding:7px 9px;border-radius:7px;white-space:nowrap}button:hover,button:focus-visible{background:#4f46e5}button[disabled]{opacity:.45;cursor:default;background:none}';
  function makeBar(items){
    var host = document.createElement('div'); host.setAttribute('data-wb-ui', '1');
    var root = host.attachShadow({ mode: 'open' }); var st = document.createElement('style'); st.textContent = BAR_CSS; root.appendChild(st);
    var box = document.createElement('div'); box.setAttribute('role', 'toolbar'); root.appendChild(box);
    items.forEach(function(it){ var b = document.createElement('button'); b.type = 'button'; b.textContent = it[0]; b.title = it[1]; b.setAttribute('aria-label', it[1]); if (it[3]) b.disabled = true; b.addEventListener('mousedown', function(e){ e.preventDefault(); }); b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); it[2](); }); box.appendChild(b); });
    return host;
  }
  function dropBar(){ if (bar) { bar.remove(); bar = null; } }
  function dropEbar(){ if (ebar) { ebar.remove(); ebar = null; } }
  function showBar(info){
    dropBar(); if (!sel || !info || cfg.nobar) return;
    var id = sel.getAttribute('data-wb-section');
    var act = function(a){ return function(){ send({ type: 'act', act: a, id: id }); }; };
    var items = [['⚙ ' + L('Настройки', 'Settings'), L('Открыть настройки секции', 'Open section settings'), act('props')]];
    if (!info.layout) {
      items.push(['↑', L('Секцию выше', 'Move section up'), act('up'), info.first]);
      items.push(['↓', L('Секцию ниже', 'Move section down'), act('down'), info.last]);
      items.push(['🙈 ' + L('Скрыть', 'Hide'), L('Скрыть секцию (вернуть — в «Свойствах» или кнопкой ↶)', 'Hide section (bring back in Properties or with ↶)'), act('hide')]);
      items.push(['⧉', L('Дублировать секцию', 'Duplicate section'), act('dup')]);
      items.push(['🗑', L('Удалить секцию', 'Delete section'), act('del')]);
    }
    bar = makeBar(items);
    // Below a fixed or sticky site header that covers the top of this section.
    var top = 8, hdr = document.querySelector('header');
    if (hdr && !sel.contains(hdr) && /fixed|sticky/.test(getComputedStyle(hdr).position)) { var hb = hdr.getBoundingClientRect().bottom - sel.getBoundingClientRect().top; if (hb > 0) top = hb + 8; }
    var k = 1 / (cfg.scale || 1);
    bar.style.cssText = 'position:absolute;top:' + top + 'px;right:8px;z-index:2147483000;transform:scale(' + k + ');transform-origin:top right';
    sel.appendChild(bar);
  }
  function inner(a){ var h = a && a.tagName === 'A' ? a.getAttribute('href') || '' : ''; return /^\\/(?!\\/)/.test(h) ? h : ''; }
  function showEbar(f){
    dropEbar();
    var field = f.getAttribute('data-wb-field'); var link = f.closest('a,button'); var href = inner(link);
    var items = [];
    if (field) items.push(['⚙ ' + L('В настройках', 'In settings'), L('Показать это поле в панели настроек', 'Show this field in the settings panel'), function(){ send({ type: 'act', act: 'field', field: field }); }]);
    if (link && field) items.unshift(['🔗 ' + L('Ссылка', 'Link'), L('Куда ведёт кнопка или ссылка', 'Where the button or link goes'), function(){ send({ type: 'act', act: 'field', field: field }); }]);
    // A text inside a card or list item: the whole item (photo and texts) moves one place earlier or later.
    var m = field ? /^[^|]+\\|(.+)\\.(\\d+)\\.[^.]+$/.exec(field) : null;
    if (m) {
      var mv = function(dir){ return function(){ if (editing) editing.blur(); dropEbar(); send({ type: 'act', act: 'item', field: field, dir: dir }); }; };
      items.push(['◀ ' + L('Раньше', 'Earlier'), L('Переставить этот пункт на одно место раньше', 'Move this item one place earlier'), mv(-1), m[2] === '0']);
      items.push([L('Позже', 'Later') + ' ▶', L('Переставить этот пункт на одно место позже', 'Move this item one place later'), mv(1)]);
    }
    if (href) items.push(['→ ' + L('Открыть страницу', 'Open page'), L('Перейти к редактированию страницы, куда ведёт ссылка', 'Go and edit the page this link leads to'), function(){ dropEbar(); send({ type: 'nav', href: href }); }]);
    if (!items.length) return;
    ebar = makeBar(items);
    var r = f.getBoundingClientRect();
    var k = 1 / (cfg.scale || 1);
    ebar.style.cssText = 'position:absolute;z-index:2147483001;transform:scale(' + k + ');transform-origin:top left;left:' + Math.max(4, Math.min(r.left + scrollX, innerWidth - 240 * k)) + 'px;top:' + (r.top < 46 * k ? r.bottom + scrollY + 6 : r.top + scrollY - 42 * k) + 'px';
    document.body.appendChild(ebar);
  }
  function startEdit(f){
    if (editing === f) return;
    // CSS such as text-transform:uppercase changes what innerText returns; editing shows the real text,
    // and leaving without a change saves nothing.
    f.style.textTransform = 'none'; f.__wbOrig = f.innerText;
    // Kept on the element: a template's script may drop the attribute while the text differs from the one it knows.
    f.__wbField = f.getAttribute('data-wb-field');
    editing = window.__wbEditing = f; f.setAttribute('contenteditable', 'plaintext-only'); f.focus();
    var r = document.createRange(); r.selectNodeContents(f); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    send({ type: 'edit-start', field: f.__wbField });
    showEbar(f);
  }
  var hl = [];
  function escAttr(v){ var s = String(v); return typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(s) : s.replace(/["\\\\]/g, '\\\\$&'); }
  function highlight(field){
    hl.forEach(function(e){ e.classList.remove('wb-hl'); }); hl = [];
    if (!field) return;
    var list = document.querySelectorAll('[data-wb-field]');
    for (var i = 0; i < list.length; i++) { var k = list[i].getAttribute('data-wb-field'); if (k === field || k.indexOf(field + '.') === 0) hl.push(list[i]); }
    if (!hl.length) { var sec = document.querySelector('[data-wb-section="' + escAttr(field.split('|')[0]) + '"]'); if (sec) hl.push(sec); }
    hl.forEach(function(e){ e.classList.add('wb-hl'); });
    if (hl[0]) { var r = hl[0].getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) hl[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  // Keyboard access: every editable text is focusable; Enter or F2 starts editing.
  document.querySelectorAll('[data-wb-field]').forEach(function(f){ if (f.tagName !== 'IMG') { f.setAttribute('tabindex', '0'); f.setAttribute('role', 'textbox'); f.setAttribute('aria-label', 'Edit text'); } });
  document.addEventListener('keydown', function(e){
    if (editing) return;
    var f = document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-wb-field]');
    if (f && f.tagName !== 'IMG' && (e.key === 'Enter' || e.key === 'F2')) { e.preventDefault(); e.stopImmediatePropagation(); startEdit(f); var sec = f.closest('[data-wb-section]'); if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') }); }
  });
  document.addEventListener('click', function(e){
    if (e.target.closest && e.target.closest('[data-wb-ui]')) return;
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
    if (a && !f && !editing && inner(a)) showEbar(a);
    if (f && f.tagName !== 'IMG') {
      if (editing === f) return;
      e.preventDefault(); e.stopPropagation();
      startEdit(f);
    }
    var sec = e.target.closest('[data-wb-section]');
    if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') });
    // A text the page script renders is not typed on the canvas: the panel opens at its field.
    if (sec && !f && !editing && !e.target.closest(CONTROL)) { var own = textAt(e); if (own) send({ type: 'find', id: sec.getAttribute('data-wb-section'), text: own }); }
  }, true);
  // The text under the pointer («Objects with» in a two-line heading); a tap beside a text is not a tap on it.
  function textAt(e){
    var at = document.caretRangeFromPoint ? document.caretRangeFromPoint(e.clientX, e.clientY) : null, node = at && at.startContainer;
    if (!node || node.nodeType !== 3 || !e.target.contains(node)) return '';
    var line = document.createRange(); line.selectNodeContents(node);
    var hit = Array.prototype.some.call(line.getClientRects(), function(q){ return e.clientX >= q.left - 2 && e.clientX <= q.right + 2 && e.clientY >= q.top - 2 && e.clientY <= q.bottom + 2; });
    var own = node.nodeValue.trim();
    return hit && own.length < 2000 ? own : '';
  }
  // Links and buttons keep working on the canvas (that is how a template's subpages open), and some templates stop the
  // click before it gets here: the panel only shows the field of their text, without taking the focus.
  var CONTROL = 'a,button,input,select,textarea,label,summary,[role=button],[role=tab]';
  document.addEventListener('mouseup', function(e){
    if (e.button || editing || !e.target.closest || !e.target.closest('a,button')) return;
    var f = e.target.closest('[data-wb-field]'), sec = e.target.closest('[data-wb-section]'), own = f ? '' : textAt(e);
    if (f && f.tagName !== 'IMG') send({ type: 'peek', field: f.getAttribute('data-wb-field') });
    else if (sec && own) send({ type: 'find', id: sec.getAttribute('data-wb-section'), text: own, quiet: true });
  }, true);
  document.addEventListener('submit', function(e){ e.preventDefault(); }, true);
  document.addEventListener('input', function(e){ var f = editing && editing.contains(e.target) ? editing : null; if (f) send({ type: 'text', field: f.__wbField, value: f.innerText }); });
  document.addEventListener('keydown', function(e){
    if (!editing) return;
    if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && !/^(P|DIV|BLOCKQUOTE)$/.test(editing.tagName))) { e.preventDefault(); editing.blur(); }
  });
  document.addEventListener('focusout', function(e){
    if (editing && e.target === editing) { var f = editing; editing = window.__wbEditing = null; f.removeAttribute('contenteditable'); setTimeout(dropEbar, 150); var v = f.innerText, same = v === f.__wbOrig; f.style.textTransform = ''; send({ type: 'commit', field: f.__wbField, value: v, same: same }); }
  });
  var t; window.addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(function(){ send({ type: 'scroll', y: scrollY }); }, 80); });
  window.addEventListener('message', function(e){
    if (e.source !== parent) return;
    var d = e.data || {}; if (!d.wb) return;
    if (d.type === 'scroll') window.scrollTo(0, d.y);
    if (d.type === 'cfg') { cfg = d.cfg || cfg; if (cfg.nobar) { dropBar(); dropEbar(); } }
    if (d.type === 'select') {
      if (sel) sel.classList.remove('wb-selected');
      sel = d.id ? document.querySelector('[data-wb-section="' + escAttr(d.id) + '"]') : null;
      if (sel) { sel.classList.add('wb-selected'); if (d.reveal) sel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      showBar(d.bar);
    }
    if (d.type === 'hl') highlight(d.field);
    if (d.type === 'flash') {
      var secs = d.all ? document.querySelectorAll('[data-wb-section]') : (d.ids || []).map(function(id){ return document.querySelector('[data-wb-section="' + escAttr(id) + '"]'); });
      Array.prototype.forEach.call(secs, function(x){ if (!x) return; x.classList.remove('wb-flash'); void x.offsetWidth; x.classList.add('wb-flash'); setTimeout(function(){ x.classList.remove('wb-flash'); }, 1300); });
      if (!d.all && secs[0]) { var r = secs[0].getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) secs[0].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    if (d.type === 'overflow') send({ type: 'overflow', value: document.documentElement.scrollWidth > innerWidth + 1, width: innerWidth });
  });
  // Frame proportions of every photo, so the crop dialog can offer «Fit the block».
  function frames(){ var list = []; document.querySelectorAll('img').forEach(function(i){ var s = i.getAttribute('src') || ''; if (s && i.clientWidth > 20 && i.clientHeight > 20) list.push({ k: s.length + ':' + s.slice(-96), w: i.clientWidth, h: i.clientHeight }); }); send({ type: 'frames', list: list }); }
  window.addEventListener('load', frames); var ft; window.addEventListener('resize', function(){ clearTimeout(ft); ft = setTimeout(frames, 200); });
  send({ type: 'ready' }); setTimeout(frames, 300);
})();`;
/** Stage 7.2: the frame script's English strings (`L('ru', 'en')`) in the interface language, sent with its config. */
const FRAME_EN = [...EDITOR_JS.matchAll(/L\('(?:[^'\\]|\\.)*',\s*'((?:[^'\\]|\\.)*)'\)/g)].map((m) => m[1]!);
function frameStrings(lang: UiLang): Record<string, string> | undefined {
  if (lang === 'ru' || lang === 'en') return undefined;
  return Object.fromEntries(FRAME_EN.map((en) => [en, translate(lang, en)]));
}


const EDITOR_CSS = `[data-wb-section] img{cursor:pointer}[data-wb-section] img:hover{outline:3px dashed rgba(99,102,241,.75);outline-offset:-3px}[data-wb-field]{cursor:text}[data-wb-field]:focus-visible{outline:2px solid #6366F1;outline-offset:2px}[data-wb-field]:hover{outline:2px dashed rgba(99,102,241,.6);outline-offset:2px}[contenteditable]{outline:2px solid #6366F1!important;outline-offset:2px;background:rgba(99,102,241,.06)}[data-wb-section]{position:relative}[data-wb-section]:hover{box-shadow:inset 0 0 0 1px rgba(99,102,241,.35)}.wb-selected{box-shadow:inset 0 0 0 2px #6366F1!important}img[data-wb-field]{cursor:pointer}.wb-hl{outline:3px solid #f59e0b!important;outline-offset:3px;background-color:rgba(245,158,11,.12)!important;border-radius:4px}@keyframes wbflash{0%{box-shadow:inset 0 0 0 4px #22c55e,0 0 0 9999px rgba(34,197,94,0)}100%{box-shadow:inset 0 0 0 4px rgba(34,197,94,0)}}.wb-flash{animation:wbflash 1.2s ease-out}`;

/** Where a tapped canvas photo is edited: its section field, a collection record, or nowhere (template art). */
function openPhoto(site: Site, d: { id?: string; field?: string; src?: string }) {
  const lng = getState().lang;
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
  // A photo the page script of a kit template renders: its slot in the Photos tab.
  const sec = d.id ? findSection(site, d.id)?.section : undefined;
  const kit = sec && kitFor(sec.variant);
  if (sec && kit && src) {
    const own = kitState(sec.props).photos ?? {};
    const slot = kit.manifest.photos.find((name) => resolve(own[name]?.src ? kitOwnPhotoSrc(sec.variant, name, own[name].src) : kitPhotoSrc(sec.variant, kit.hints, name)) === src);
    if (slot) { select(sec.id); requestFocus({ panel: 'inspector', path: `kit.photos.${slot}` }); return; }
  }
  if (d.id) select(d.id);
  toast(pick(lng, 'Это фото — часть оформления шаблона, в редакторе оно не меняется. Тексты и остальные фото секции — в «Свойствах».', 'This photo is part of the template design and is not edited here. The section’s text and other photos are in Properties.'));
}

/** Where a shown text lives in the section's fields (`items.2.title`), for templates that draw it without a canvas field. */
export function textPath(value: unknown, shown: string, locale: string, path = ''): string | undefined {
  const fold = (x: string) => x.replace(/\s+/g, ' ').trim().toLocaleLowerCase();
  if (typeof value === 'string') return path && fold(value) === fold(shown) ? path : undefined;
  if (!value || typeof value !== 'object') return undefined;
  if (!Array.isArray(value) && typeof (value as Record<string, unknown>)[locale] === 'string') return textPath((value as Record<string, unknown>)[locale], shown, locale, path);
  for (const [k, v] of Object.entries(value)) {
    const hit = textPath(v, shown, locale, path ? `${path}.${k}` : k);
    if (hit) return hit;
  }
  return undefined;
}

/** Shows a field in the panel; the focus stays on the canvas. */
function peek(id: string, path: string) { select(id); setTimeout(() => peekField(path), 0); }

/** A text tapped on the canvas that is not typed there: its field opens in the panel, or the person learns that it has none. */
function findText(site: Site, id: string, text: string, locale: string, quiet: boolean) {
  const sec = findSection(site, id)?.section;
  if (!sec) return;
  const kit = kitFor(sec.variant);
  const key = kit && kitTextKey(kit.manifest, kitState(sec.props), text, locale);
  const own = (sec.props.ownTexts ?? {}) as Record<string, Record<string, string> | undefined>;
  const shown = (x: { key: string; text: string }) => (own[x.key]?.[locale] ?? x.text).replace(/\s+/g, ' ').trim();
  const list = key ? [] : listOwnTexts(site, getState().pageId ?? site.pages[0]!.id, sec, locale);
  const words = text.replace(/\s+/g, ' ').trim();
  const mine = list.find((x) => shown(x) === words) ?? list.find((x) => shown(x).length > 3 && words.includes(shown(x)));
  const path = key ? `kit.t.${key}` : textPath(sec.props, text, locale) ?? (mine && `ownTexts.${mine.key}`);
  if (path && quiet) { peek(id, path); return; }
  if (path) { select(id); requestFocus({ panel: 'inspector', path }); return; }
  const lng = getState().lang;
  if (!quiet && /\p{L}{2}/u.test(text)) toast(pick(lng, 'Этот текст — часть шаблона, в редакторе он не меняется. Доступные тексты и фото секции — в «Свойствах».', 'This text is part of the template and is not edited here. The texts and photos you can change are in Properties.'));
}

/** What the section toolbar on the canvas may offer: shared header/footer only open settings. */
function barInfo(site: Site, id: string | null) {
  if (!id) return null;
  const f = findSection(site, id);
  if (!f) return null;
  if (f.loc.where === 'layout') return { layout: true };
  // A kit template is the whole page: its bar only opens the panel (moving, hiding or deleting it would empty the site).
  if (f.section.type === 'hero' && kitFor(f.section.variant)) return { layout: true };
  const list = site.pages[f.loc.pageIndex]!.sections;
  return { layout: false, first: f.loc.index === 0, last: f.loc.index === list.length - 1 };
}

/** Sections whose content changed between two versions (for the green flash on the canvas). */
function changedSections(prev: Site, next: Site): { ids: string[]; all: boolean } {
  if (JSON.stringify(prev.theme) !== JSON.stringify(next.theme)) return { ids: [], all: true };
  const map = (x: Site) => new Map([x.layout.header, x.layout.footer, ...x.pages.flatMap((p) => p.sections)].filter((v): v is NonNullable<typeof v> => !!v).map((v) => [v.id, JSON.stringify(v)]));
  const a = map(prev), b = map(next);
  const ids = [...b].filter(([id, v]) => a.get(id) !== v).map(([id]) => id);
  // A section moved: flash the sections whose place changed (content alone did not).
  prev.pages.forEach((pg, i) => {
    const was = pg.sections.map((x) => x.id);
    next.pages[i]?.sections.forEach((x, k) => { if (was.includes(x.id) && was[k] !== x.id && !ids.includes(x.id)) ids.push(x.id); });
  });
  return ids.length > 4 ? { ids: [], all: true } : { ids, all: false };
}

/** «◀ Раньше / Позже ▶» on a card: the item trades places with its neighbour (photo and texts together). */
function moveItem(site: Site, field: string, dir: number) {
  const [secId, path] = field.split('|');
  const m = path ? /^(.+)\.(\d+)\.[^.]+$/.exec(path) : null;
  const sec = secId ? findSection(site, secId)?.section : undefined;
  if (!m || !sec || !dir) return;
  const list = getPath(sec.props, m[1]!);
  const i = Number(m[2]), j = i + dir;
  if (!Array.isArray(list) || j < 0 || j >= list.length) { toast(pick(getState().lang, 'Дальше двигать некуда.', 'It cannot move further.')); return; }
  const next = [...list]; [next[i], next[j]] = [next[j], next[i]];
  update(updateSection(site, sec.id, { props: setPath(sec.props, m[1]!, next) }));
  select(sec.id);
}

/** A link on the canvas leads to a page of this site: open that page in the editor (collection pages too). */
function openHref(site: Site, href: string) {
  const lng = getState().lang;
  let parts = href.split(/[?#]/)[0]!.split('/').filter(Boolean);
  if (parts[0] && site.meta.locales.includes(parts[0])) { setLocale(parts[0]); parts = parts.slice(1); }
  const slug = parts.join('/');
  const page = site.pages.find((p) => p.slug === slug) ?? detailPages(site).find((d) => d.page.slug === slug)?.page;
  if (!page) { toast(pick(lng, 'Эта ссылка ведёт не на страницу сайта — она откроется на опубликованном сайте.', 'This link does not lead to a page of the site; it opens on the published site.')); return; }
  setPage(page.id);
  const name = t(page.title, getState().locale) || slug;
  toast(pick(lng, `Открыта страница «${name || 'Главная'}». Вернуться — список «Страницы».`, `Opened page “${name || 'Home'}”. Go back from the Pages list.`));
}

/** Section toolbar actions from the canvas. Duplicate and delete switch on Flexible editing (free) first. */
function canvasAction(act: string, id: string, field?: string) {
  const st = getState();
  const site = st.site;
  if (!site) return;
  const lng = st.lang;
  const showPanel = () => window.dispatchEvent(new Event('baddyy:show-panel'));
  if (act === 'field' && field) {
    const [secId, path] = field.split('|');
    if (secId && path) { select(secId); setPanel('inspector'); requestFocus({ panel: 'inspector', path }); }
    return;
  }
  if (act === 'props') { select(id); setPanel('inspector'); showPanel(); return; }
  if (act === 'up' || act === 'down') { update(moveSection(site, id, act === 'up' ? -1 : 1)); return; }
  if (act === 'hide') {
    update(updateSection(site, id, { hidden: true })); select(id);
    toast(pick(lng, 'Секция скрыта и не попадёт на сайт. Вернуть — галочка «Скрыть секцию» в «Свойствах» или кнопка ↶.', 'Section hidden; it is left off the site. Bring it back with “Hide section” in Properties or ↶.'));
    return;
  }
  goFlexible();
  if (act === 'dup') update(duplicateSection(site, id));
  if (act === 'del') { update(removeSection(site, id)); select(null); toast(pick(lng, 'Секция удалена. Вернуть — кнопка ↶.', 'Section deleted. Undo with ↶.')); }
}

/** The subpage (`#/…`) of a one-page template open on the canvas; another page or project starts at its first screen. */
const canvasRoute = { of: '', hash: '' };
function openRoute(siteId: string, pageId: string): string {
  const of = `${siteId}|${pageId}`;
  if (canvasRoute.of !== of) Object.assign(canvasRoute, { of, hash: '' });
  return canvasRoute.hash;
}

/** Full preview HTML for a page (also used by the responsive QA check). */
export function previewHtml(pageId: string, editable: boolean, route = ''): string {
  const s = getState();
  const site = s.site!;
  const page = site.pages.find((p) => p.id === pageId) ?? site.pages[0]!;
  const detail = detailPages(site).find((d) => d.page.id === pageId);
  const html = renderDocument(site, detail?.page ?? page, { target: 'preview', locale: s.locale, editable, inlineCss: siteCss(site, defaultAssetUrl(site, 'preview')) + (editable ? EDITOR_CSS : '') }, detail);
  return editable ? html.replace(/<head[^>]*>/, (head) => `${head}<script>${EDITOR_HEAD_JS}${routeJs(route)}</script>`).replace('</body>', `<script>${EDITOR_JS}</script></body>`) : html;
}

/** `sheet`: phones with the settings sheet open — the sheet has the section controls, so the canvas toolbar stays off the narrow strip. */
export function Canvas({ sheet = false }: { sheet?: boolean } = {}) {
  const site = useApp((s) => s.site);
  const pageId = useApp((s) => s.pageId);
  const locale = useApp((s) => s.locale);
  const device = useApp((s) => s.device);
  const sectionId = useApp((s) => s.sectionId);
  const ref = useRef<HTMLIFrameElement>(null);
  const editing = useRef(false);
  const typing = useRef(false);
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

  const mode = useApp((s) => s.mode);
  const lang = useApp((s) => s.lang);
  const html = useMemo(() => (site ? previewHtml(pageId, true, openRoute(site.id, pageId)) : ''), [site, pageId, locale]); // eslint-disable-line react-hooks/exhaustive-deps
  // Green flash on what an edit changed (not for text typed on the canvas itself: the person sees it).
  const prevSite = useRef(site);
  const flash = useRef<{ ids: string[]; all: boolean } | null>(null);
  const fromCanvas = useRef(false);
  useEffect(() => {
    const prev = prevSite.current;
    prevSite.current = site;
    if (!prev || !site || prev === site) return;
    if (fromCanvas.current) { fromCanvas.current = false; return; }
    const c = changedSections(prev, site);
    flash.current = c.all || c.ids.length ? c : null;
  }, [site]);
  const post = (m: object) => ref.current?.contentWindow?.postMessage({ wb: 1, ...m }, '*');
  const scaleRef = useRef(1);
  const sheetRef = useRef(sheet);
  const fit = box.w ? Math.min(1, box.w / device) : 1;
  useEffect(() => { scaleRef.current = fit; sheetRef.current = sheet; post({ type: 'cfg', cfg: { lang, t: frameStrings(lang), pro: mode === 'pro', scale: fit, nobar: sheet } }); post({ type: 'select', id: getState().sectionId, bar: barInfo(getState().site!, getState().sectionId) }); }, [mode, lang, fit, sheet]);
  useEffect(() => {
    const onHl = (e: Event) => post({ type: 'hl', field: (e as CustomEvent<string | null>).detail });
    window.addEventListener(HIGHLIGHT_EVENT, onHl);
    return () => window.removeEventListener(HIGHLIGHT_EVENT, onHl);
  }, []);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow || !e.data?.wb) return;
      const d = e.data as { type: string; id?: string; field?: string; value?: string; y?: number };
      const st = getState();
      if (d.type === 'ready') {
        post({ type: 'cfg', cfg: { lang: st.lang, t: frameStrings(st.lang), pro: st.mode === 'pro', scale: scaleRef.current, nobar: sheetRef.current } });
        post({ type: 'scroll', y: scrollY.current });
        post({ type: 'select', id: st.sectionId, bar: st.site ? barInfo(st.site, st.sectionId) : null });
        if (flash.current) { post({ type: 'flash', ...flash.current }); flash.current = null; }
      }
      if (d.type === 'act' && (d as { act?: string }).act === 'item' && d.field && st.site) moveItem(st.site, d.field, Number((d as { dir?: number }).dir) || 0);
      else if (d.type === 'act' && d.id !== undefined) canvasAction((e.data as { act: string }).act, d.id ?? '', d.field);
      else if (d.type === 'act' && d.id === undefined && d.field) canvasAction('field', '', d.field);
      if (d.type === 'route') { const hash = String((d as { hash?: unknown }).hash ?? ''); if (/^#\/[\w\-./~%:]*$/.test(hash)) canvasRoute.hash = hash; }
      if (d.type === 'scroll') scrollY.current = d.y ?? 0;
      if (d.type === 'select' && d.id) select(d.id);
      if (d.type === 'frames') setSlotAspects((e.data as { list?: { k: string; w: number; h: number }[] }).list ?? []);
      if (d.type === 'nav' && st.site) openHref(st.site, String((d as { href?: string }).href ?? ''));
      if (d.type === 'photo' && st.site) openPhoto(st.site, d as { id?: string; field?: string; src?: string });
      if (d.type === 'find' && d.id && st.site) findText(st.site, d.id, String((e.data as { text?: unknown }).text ?? ''), st.locale, (e.data as { quiet?: unknown }).quiet === true);
      if (d.type === 'peek' && d.field) {
        const [secId, path] = d.field.split('|');
        if (secId && path) peek(secId, path);
      }
      if (d.type === 'edit-start') {
        editing.current = true; setFrozen(html);
        const [secId, path] = (d.field ?? '').split('|');
        if (secId && path) { if (st.sectionId !== secId) select(secId); peekField(path); }
      }
      if ((d.type === 'text' || d.type === 'commit') && d.field && st.site) {
        const [secId, path] = d.field.split('|');
        if (!secId || !path) return;
        const next = setText(st.site, secId, path, st.locale, (d.value ?? '').replace(/\u00a0/g, ' ').replace(/\n+$/, ''));
        if (d.type === 'commit' && (e.data as { same?: boolean }).same && !typing.current) { editing.current = false; setFrozen(null); return; }
        typing.current = d.type === 'text';
        fromCanvas.current = true;
        if (d.type === 'text') update(next, { transient: true });
        else { editing.current = false; update(next); setFrozen(null); }
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [html]);

  useEffect(() => { const st = getState(); post({ type: 'select', id: sectionId, reveal: true, bar: st.site ? barInfo(st.site, sectionId) : null }); }, [sectionId]);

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
