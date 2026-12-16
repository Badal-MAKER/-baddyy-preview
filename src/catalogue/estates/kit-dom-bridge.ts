/**
 * Universal RAF-debounced and disconnect-guarded DOM bridge injected for Kit templates.
 * Source is a plain string so it ships unchanged into previews and exports (no CDN, no build step).
 */
export const KIT_DOM_BRIDGE = String.raw`/* Universal guarded DOM bridge for Kit templates (texts, photos + focus, hidden sections).
 * Safe inside sandbox="allow-scripts"; uses RAF debounce and disconnects MutationObserver
 * during own mutations so it can never trigger infinite re-render loops. */
(function () {
  var KIT = window.__KIT;
  if (!KIT || !KIT.rootId) return;

  var busy = false;
  var rafId = 0;
  var obs = null;
  var htmlObs = null;
  var txtKeys = KIT.txtKeys && Object.keys(KIT.txtKeys).length ? KIT.txtKeys : null;
  var origMap = { en: {}, ru: {} };
  var hasOwnTxt = false;
  if (txtKeys) {
    Object.keys(txtKeys).forEach(function (k) {
      var o = txtKeys[k] || {};
      if (typeof o.en === 'string') origMap.en[norm(o.en)] = k;
      if (typeof o.ru === 'string') origMap.ru[norm(o.ru)] = k;
      if (KIT.t && KIT.t[k]) hasOwnTxt = true;
    });
  }

  /* The owner's text for one language only: an edit made in EN must not leak into the RU page (and vice versa). */
  function pickText(entry, lang) {
    if (!entry) return null;
    if (typeof entry === 'string') return entry;
    return typeof entry[lang] === 'string' ? entry[lang] : null;
  }

  function parseSel(key) {
    var at = key.lastIndexOf('@');
    if (at > 4 && /^[0-9]+$/.test(key.slice(at + 1)) && key.charCodeAt(at - 1) !== 92) {
      return { sel: key.slice(4, at), node: Number(key.slice(at + 1)) };
    }
    return { sel: key.slice(4), node: -1 };
  }

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  /* The page can switch EN/RU by itself (document.documentElement.lang); follow it, fall back to the rendered language. */
  function currentLang() {
    var l = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (l === 'ru' || l === 'en') return l;
    return KIT.lang === 'ru' ? 'ru' : 'en';
  }

  /* Never overwrite a text the owner is typing on the canvas right now. */
  function typing(el) {
    return !!(el && (el.isContentEditable || el.getAttribute('contenteditable')));
  }

  function apply() {
    if (busy) return;
    var root = document.getElementById(KIT.rootId);
    if (!root) return;
    busy = true;
    if (obs) {
      try { obs.disconnect(); } catch (e) {}
    }
    try {
      var lang = currentLang();
      var texts = KIT.t || {};
      var edit = KIT.edit || '';

      // 1. Apply [data-i18n] text overrides and editor field hooks
      var i18nNodes = root.querySelectorAll('[data-i18n]');
      for (var i = 0; i < i18nNodes.length; i++) {
        var el = i18nNodes[i];
        var key = el.getAttribute('data-i18n');
        if (!key) continue;
        el.setAttribute('data-kit-bound', '1');
        if (edit && el.dataset.wbField !== edit + '|kit.t.' + key) {
          el.dataset.wbField = edit + '|kit.t.' + key;
        }
        if (typing(el)) continue;
        var val = pickText(texts[key], lang);
        if (val !== null && el.textContent !== val) {
          el.textContent = val;
        }
      }

      // 2. Apply selector-based overrides:
      //    - sel:<css> or sel:<css>@<n> (textContent or n-th child text node)
      //    - ph:<css> (input/textarea placeholder attribute)
      //    - aria:<css> (aria-label attribute)
      var keys = Object.keys(texts);
      for (var k = 0; k < keys.length; k++) {
        var tk = keys[k];
        if (tk.indexOf('ph:') === 0) {
          var valPh = pickText(texts[tk], lang);
          if (valPh === null) continue;
          try {
            var phTarget = root.querySelector(tk.slice(3));
            if (phTarget && phTarget.getAttribute('placeholder') !== valPh) phTarget.setAttribute('placeholder', valPh);
          } catch (e) {}
          continue;
        }
        if (tk.indexOf('aria:') === 0) {
          var valAria = pickText(texts[tk], lang);
          if (valAria === null) continue;
          try {
            var ariaTarget = root.querySelector(tk.slice(5));
            if (ariaTarget && ariaTarget.getAttribute('aria-label') !== valAria) ariaTarget.setAttribute('aria-label', valAria);
          } catch (e) {}
          continue;
        }
        if (tk.indexOf('sel:') !== 0) continue;
        var valSel = pickText(texts[tk], lang);
        if (valSel === null) continue;
        var parsed = parseSel(tk);
        try {
          var target = root.querySelector(parsed.sel);
          if (!target) continue;
          target.setAttribute('data-kit-bound', '1');
          if (parsed.node >= 0) {
            var tnode = target.childNodes[parsed.node];
            if (!tnode || tnode.nodeType !== 3) continue;
            var raw = tnode.nodeValue;
            var lead = raw.match(/^\s*/)[0];
            var trail = raw.match(/\s*$/)[0];
            if (norm(raw) !== norm(valSel)) tnode.nodeValue = lead + valSel + trail;
            continue;
          }
          if (edit && target.dataset.wbField !== edit + '|kit.t.' + tk) {
            target.dataset.wbField = edit + '|kit.t.' + tk;
          }
          if (typing(target)) continue;
          if (target.textContent !== valSel) {
            target.textContent = valSel;
          }
        } catch (e) {}
      }

      // Also stamp editor hooks for selector keys defined in KIT.selKeys when editing
      if (edit && Array.isArray(KIT.selKeys)) {
        for (var sk = 0; sk < KIT.selKeys.length; sk++) {
          var fullKey = KIT.selKeys[sk];
          if (typeof fullKey !== 'string' || fullKey.indexOf('sel:') !== 0) continue;
          var ps = parseSel(fullKey);
          if (ps.node >= 0) continue;
          try {
            var node = root.querySelector(ps.sel);
            if (node && node.dataset.wbField !== edit + '|kit.t.' + fullKey) {
              node.dataset.wbField = edit + '|kit.t.' + fullKey;
            }
          } catch (e) {}
        }
      }

      // 2b. Texts the page script generates (cards, lists, subpages): matched by their original text (txt:<EN text>),
      // remembered on the element (data-kit-txt) and re-applied after every re-render of the page.
      if (txtKeys && (edit || hasOwnTxt)) {
        var leaves = root.querySelectorAll('*');
        for (var n = 0; n < leaves.length; n++) {
          var lf = leaves[n];
          if (lf.children.length || lf.hasAttribute('data-kit-bound') || lf.hasAttribute('data-i18n')) continue;
          if (lf.closest('[data-lang-to],[data-lang]')) continue;
          var tn = lf.tagName;
          if (tn === 'SCRIPT' || tn === 'STYLE' || tn === 'OPTION' || tn === 'TEXTAREA' || tn === 'SELECT') continue;
          var cur = norm(lf.textContent);
          if (!cur) continue;
          var mk = lf.getAttribute('data-kit-txt') || '';
          var ov = null;
          if (mk) {
            var o0 = txtKeys[mk];
            ov = pickText(texts[mk], lang);
            // the page reused this element for another text: forget the old binding
            if (!o0 || (cur !== norm(o0[lang]) && cur !== (ov === null ? '' : norm(ov)))) {
              lf.removeAttribute('data-kit-txt');
              if (lf.dataset.wbField) lf.removeAttribute('data-wb-field');
              mk = '';
              ov = null;
            }
          }
          if (!mk) {
            mk = origMap[lang][cur] || '';
            if (!mk) continue;
            lf.setAttribute('data-kit-txt', mk);
            ov = pickText(texts[mk], lang);
          }
          if (edit && lf.dataset.wbField !== edit + '|kit.t.' + mk) lf.dataset.wbField = edit + '|kit.t.' + mk;
          if (typing(lf)) continue;
          if (ov !== null && cur !== norm(ov)) lf.textContent = ov;
        }
      }

      // 3. Apply photo overrides + object-position focus
      var photos = KIT.photos || {};
      var slots = Array.isArray(KIT.slots) ? KIT.slots : [];
      var imgs = root.querySelectorAll('img');
      var detect = function (src) {
        if (!src) return '';
        for (var s = 0; s < slots.length; s++) {
          var cand = slots[s];
          if (
            src.indexOf('/' + KIT.rootId + '-' + cand + '.') !== -1 ||
            src.indexOf('images/' + cand + '.') !== -1 ||
            src.indexOf('/' + cand + '.') !== -1
          ) return cand;
        }
        return '';
      };
      for (var m = 0; m < imgs.length; m++) {
        var img = imgs[m];
        // In the editor the preview rewrites template photo paths to data URIs and keeps the original path in data-kit-src;
        // the server also tags the photos of the static markup with data-kit-slot.
        var orig = img.getAttribute('data-kit-src') || '';
        var slot = '';
        if (orig) slot = detect(orig);
        else if (img.getAttribute('data-kit-slot')) slot = img.getAttribute('data-kit-slot');
        else {
          slot = detect(img.getAttribute('src') || '');
          if (slot) img.setAttribute('data-kit-slot', slot);
        }
        if (!slot) continue;
        if (edit && img.dataset.wbField !== edit + '|kit.photos.' + slot) {
          img.dataset.wbField = edit + '|kit.photos.' + slot;
        }
        var p = photos[slot];
        if (p && p.url) {
          if (img.getAttribute('src') !== p.url) img.setAttribute('src', p.url);
          if (p.focus && typeof p.focus.x === 'number' && typeof p.focus.y === 'number') {
            var pos = p.focus.x + '% ' + p.focus.y + '%';
            if (img.style.objectPosition !== pos) img.style.objectPosition = pos;
          }
        }
      }

      // 4. Apply safe link href overrides (KIT.links: "sel:<css>" or "href:<original>")
      var links = KIT.links;
      if (links && typeof links === 'object') {
        var lkeys = Object.keys(links);
        for (var li = 0; li < lkeys.length; li++) {
          var lk = lkeys[li];
          var nextHref = links[lk];
          if (typeof nextHref !== 'string' || !nextHref || /^\s*(?:javascript|data|vbscript):/i.test(nextHref)) continue;
          if (lk.indexOf('href:') === 0) {
            var origHref = lk.slice(5);
            var anchors = root.querySelectorAll('a[href]');
            for (var ai = 0; ai < anchors.length; ai++) {
              var a = anchors[ai];
              var baseHref = a.getAttribute('data-kit-href') || a.getAttribute('href') || '';
              if (baseHref === origHref) {
                if (!a.getAttribute('data-kit-href')) a.setAttribute('data-kit-href', baseHref);
                if (a.getAttribute('href') !== nextHref) a.setAttribute('href', nextHref);
              }
            }
          } else {
            var lsel = lk.indexOf('sel:') === 0 ? lk.slice(4) : lk;
            try {
              var la = root.querySelector(lsel);
              if (la && la.getAttribute('href') !== nextHref) la.setAttribute('href', nextHref);
            } catch (e) {}
          }
        }
      }
    } finally {
      busy = false;
      if (obs && root) {
        try { obs.observe(root, { childList: true, subtree: true }); } catch (e) {}
      }
    }
  }

  function schedule() {
    if (busy || rafId) return;
    var raf = typeof window.requestAnimationFrame === 'function'
      ? window.requestAnimationFrame
      : function (fn) { return setTimeout(fn, 16); };
    rafId = raf(function () {
      rafId = 0;
      apply();
    });
  }

  function boot() {
    var root = document.getElementById(KIT.rootId);
    if (!root) return;
    if (typeof MutationObserver === 'function') {
      obs = new MutationObserver(schedule);
      // The page's own EN/RU switch changes <html lang>: re-apply the owner's texts for the new language.
      htmlObs = new MutationObserver(schedule);
      try { htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (e) {}
    }
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
`;
