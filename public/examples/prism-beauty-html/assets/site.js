/* Site runtime (≈2 KB, no dependencies). Forms with validation + anti-spam, menu. */
(function () {
  'use strict';
  // The demo runs in a srcdoc frame, so its navigation query is supplied by the embedding script.
  var demoSearch = document.currentScript?.getAttribute('data-demo-search');
  function queryParams() {
    if (demoSearch == null) return new URLSearchParams(location.search);
    return new URLSearchParams(decodeURIComponent(demoSearch));
  }
  var loaded = Math.floor(Date.now() / 1000);
  var lang = document.documentElement.lang || 'en';
  var T = {
    en: { required: 'Please fill in the required fields.', email: 'Please enter a valid email address.', sending: 'Sending…', error: 'Could not send. Please try again or contact us by email.' },
    ru: { required: 'Заполните обязательные поля.', email: 'Введите корректный адрес эл. почты.', sending: 'Отправка…', error: 'Не удалось отправить. Попробуйте ещё раз или напишите нам на почту.' }
  };
  var t = T[lang.slice(0, 2)] || T.en;
  // Static export with neither an endpoint nor an e-mail: nothing can be sent, so the form says so (words of lead-client.js).
  var OFF = {
    en: 'This form is not connected — please use the contact details on this page.',
    ru: 'Форма не подключена — свяжитесь по контактам на странице.',
    id: 'Formulir ini belum terhubung — silakan gunakan kontak yang tercantum di halaman ini.',
    zh: '此表单尚未接通——请通过本页上的联系方式与我们联系。'
  };

  function status(form, msg, state) {
    var el = form.querySelector('.wb-form-status');
    if (el) { el.textContent = msg; el.setAttribute('data-state', state || ''); }
  }

  function validate(form) {
    var ok = true;
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.type === 'hidden' || el.closest('.wb-hp')) return;
      var bad = el.required && (el.type === 'checkbox' ? !el.checked : !String(el.value).trim());
      if (!bad && el.type === 'email' && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value)) { bad = true; status(form, t.email, 'error'); }
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    });
    return ok;
  }

  function mailto(form, to) {
    var lines = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name.charAt(0) === '_' || el.name === 'website' || el.type === 'submit') return;
      lines.push(el.name + ': ' + (el.type === 'checkbox' ? (el.checked ? 'yes' : 'no') : el.value));
    });
    location.href = 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(document.title) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  function csrf(form) {
    if (form.getAttribute('data-wb-csrf') !== 'fetch') return Promise.resolve(null);
    return fetch(form.action, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { return j.token; });
  }

  // Links such as /contact?product=Steel%20billets pre-fill visible fields of the same name (selects only with an existing option).
  var params = queryParams();
  function prefill(form) {
    params.forEach(function (v, k) {
      if (k.charAt(0) === '_' || k === 'website') return;
      var el = form.elements.namedItem(k);
      if (!el || !el.tagName || el.type === 'hidden' || el.type === 'checkbox' || el.closest('.wb-hp')) return;
      if (el.tagName === 'SELECT') { if (Array.prototype.some.call(el.options, function (o) { return o.value === v; })) el.value = v; return; }
      el.value = v.slice(0, el.maxLength > 0 ? el.maxLength : 2000);
    });
  }

  // Lead contract v1: a retry key per form, kept until the server confirms (a retry after a network failure is stored once).
  function leadKey(form, clear) {
    var f = form.querySelector('input[name="_form"]');
    var slot = 'wb-lead-key:' + location.pathname + ':' + (f ? f.value : '');
    try {
      if (clear) { sessionStorage.removeItem(slot); return ''; }
      var k = sessionStorage.getItem(slot);
      if (!k) { k = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); sessionStorage.setItem(slot, k); }
      return k;
    } catch (e) {
      if (clear) { form._wbKey = ''; return ''; }
      return form._wbKey || (form._wbKey = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12));
    }
  }

  document.querySelectorAll('form[data-wb-form]').forEach(function (form) {
    var ts = form.querySelector('input[name="_ts"]');
    if (ts && ts.value === '0') ts.value = String(loaded);
    prefill(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) { if (!form.querySelector('.wb-form-status').textContent) status(form, t.required, 'error'); return; }
      status(form, '', '');
      var to = form.getAttribute('data-wb-mailto');
      var action = form.getAttribute('action');
      if ((!action || action === '#') && to) return mailto(form, to);
      if (!action || action === '#') {
        if (demoSearch == null) return status(form, OFF[lang.slice(0, 2)] || OFF.en, 'error');
        return status(form, form.getAttribute('data-wb-success'), 'ok'); // the builder's demo shows the finished path
      }
      var btn = form.querySelector('[type="submit"]');
      if (btn) btn.disabled = true;
      status(form, t.sending, '');
      csrf(form).then(function (token) {
        var body = new FormData(form);
        body.append('_key', leadKey(form));
        var headers = { Accept: 'application/json', 'X-Requested-With': 'fetch' };
        if (token) headers['X-CSRF-Token'] = token;
        return fetch(action, { method: 'POST', body: body, headers: headers, credentials: 'same-origin' });
      }).then(function (r) {
        return r.json().catch(function () { return { ok: r.ok }; }).then(function (j) { if (!r.ok || j.ok === false) throw new Error(j.error || 'error'); });
      }).then(function () {
        leadKey(form, true);
        form.reset();
        status(form, form.getAttribute('data-wb-success'), 'ok');
        form.dispatchEvent(new CustomEvent('wb:sent', { bubbles: true }));
      }).catch(function () {
        status(form, t.error, 'error');
      }).then(function () { if (btn) btn.disabled = false; });
    });
  });

  // ---- Quiz calculator: one step at a time, live estimate, every question answered before submit.
  document.querySelectorAll('form[data-wb-quiz]').forEach(function (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll('.wb-quiz-step'));
    var base = Number(form.getAttribute('data-wb-base') || 0);
    var cur = form.getAttribute('data-wb-currency') || '';
    var out = form.querySelector('.wb-quiz-estimate');
    var hidden = form.querySelector('input[name="estimate"]');
    var at = 0;
    function estimate() {
      var sum = base;
      form.querySelectorAll('input[type="radio"]:checked').forEach(function (r) { sum += Number(r.getAttribute('data-price') || 0); });
      var text = sum > 0 ? (lang.slice(0, 2) === 'ru' ? 'от ' : 'from ') + cur + sum.toLocaleString(lang) : '';
      if (out) out.textContent = text;
      if (hidden) hidden.value = text;
    }
    function answered(step) {
      var radios = step.querySelectorAll('input[type="radio"]');
      if (!radios.length) return true;
      return Array.prototype.some.call(radios, function (r) { return r.checked; });
    }
    function show(i) {
      at = Math.max(0, Math.min(i, steps.length - 1));
      steps.forEach(function (st, k) { st.hidden = k !== at; });
      var first = steps[at].querySelector('input, select, textarea, button');
      if (first && i !== 0) first.focus();
      estimate();
    }
    form.addEventListener('click', function (e) {
      var next = e.target.closest('.wb-quiz-next');
      var prev = e.target.closest('.wb-quiz-prev');
      if (next) {
        if (!answered(steps[at])) { status(form, t.required, 'error'); return; }
        status(form, '', '');
        show(at + 1);
      }
      if (prev) show(at - 1);
    });
    form.addEventListener('change', estimate);
    form.addEventListener('submit', function (e) {
      var missing = steps.findIndex(function (st) { return !answered(st); });
      if (missing >= 0) { e.preventDefault(); e.stopImmediatePropagation(); show(missing); status(form, t.required, 'error'); }
    }, true);
    if (steps.length) show(0);
  });

  // ---- Knowledge base: instant search + category chips over the embedded index.
  document.querySelectorAll('.wb-search').forEach(function (box) {
    var data = box.querySelector('script[data-wb-search-index]');
    var input = box.querySelector('[data-wb-search-input]');
    var list = box.querySelector('.wb-search-results');
    var empty = box.querySelector('.wb-search-empty');
    if (!data || !input || !list) return;
    var items = [];
    try { items = JSON.parse(data.textContent || '[]'); } catch (err) { items = []; }
    var cat = '';
    function norm(x) { return String(x || '').toLowerCase(); }
    function render() {
      var q = norm(input.value).trim().split(/\s+/).filter(Boolean);
      var hits = items.filter(function (it) {
        if (cat && it.c !== cat) return false;
        var hay = norm(it.t + ' ' + it.s + ' ' + it.c);
        return q.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      list.textContent = '';
      hits.slice(0, 50).forEach(function (it) {
        var li = document.createElement('li');
        li.className = 'rounded-(--wb-radius) bg-background p-4 ring-1 ring-black/10';
        var a = document.createElement('a');
        a.href = it.u; a.textContent = it.t; a.className = 'font-semibold text-primary hover:underline';
        var p = document.createElement('p');
        p.textContent = (it.c ? it.c + ' · ' : '') + (it.s || '');
        p.className = 'mt-1 text-sm text-muted';
        li.appendChild(a); li.appendChild(p); list.appendChild(li);
      });
      if (empty) empty.classList.toggle('hidden', hits.length > 0);
    }
    input.addEventListener('input', render);
    box.querySelectorAll('.wb-search-cat').forEach(function (b) {
      b.addEventListener('click', function () {
        cat = cat === b.getAttribute('data-cat') ? '' : b.getAttribute('data-cat');
        box.querySelectorAll('.wb-search-cat').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-cat') === cat)); });
        render();
      });
    });
    render();
  });

  // ---- Schedule: filter sessions by hall.
  document.querySelectorAll('.wb-filter').forEach(function (bar) {
    var scope = bar.closest('section') || document;
    bar.querySelectorAll('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-filter');
        bar.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        scope.querySelectorAll('.wb-filter-item').forEach(function (row) { row.hidden = !!v && row.getAttribute('data-filter-value') !== v; });
      });
    });
  });

  // Close the mobile menu after navigation inside the page.
  document.querySelectorAll('details.wb-menu a').forEach(function (a) {
    a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.removeAttribute('open'); });
  });

  // ---- Shop: set builder, cart and order request (made-to-order sets; nothing is paid on the site).
  // Selection and cart live in localStorage (per site) and survive reloads; inside sandboxed previews storage is
  // unavailable, so everything still works in memory for the current page.
  var mem = {};
  var store = {
    get: function (k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return mem[k] || null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
  };
  var SEL = 'wb-shop-selection', CART = 'wb-shop-cart';
  function cfgOf(el) { try { return JSON.parse(el.querySelector('[data-wb-shop-config]').textContent); } catch (e) { return null; } }
  function money(n, cur) { return cur + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function setText(set, cur, qtyWord) {
    var lines = [set.fabric + ', ' + set.color + ' — ' + set.sizeLabel];
    set.items.forEach(function (it) { lines.push('· ' + it.label + ' × ' + it.qty + ' ' + qtyWord + ' — ' + it.dims + ' — ' + money(it.price, cur)); });
    lines.push(set.totalLabel + ': ' + money(set.total, cur));
    return lines.join('\n');
  }

  document.querySelectorAll('[data-wb-shop="builder"]').forEach(function (form) {
    var cfg = cfgOf(form); if (!cfg) return;
    var params = queryParams();
    var editId = params.get('edit');
    var cart = store.get(CART) || [];
    var editing = editId ? cart.filter(function (x) { return x.id === editId; })[0] : null;
    var sel = editing ? editing.sel : (store.get(SEL) || {});
    if (params.get('fabric')) { sel.fabric = params.get('fabric'); sel.color = ''; }
    if (params.get('type')) { sel.qty = {}; cfg.items.forEach(function (it) { sel.qty[it.key] = it.key === params.get('type') ? (it.key === 'pillow' ? 2 : 1) : 0; }); }
    var summary = form.querySelector('.wb-shop-summary'), msg = form.querySelector('.wb-shop-msg'), btn = form.querySelector('.wb-shop-add');
    function radios(group) { return form.querySelectorAll('input[type="radio"][name$="-' + group + '"]'); }
    function checked(group) { var r = Array.prototype.filter.call(radios(group), function (x) { return x.checked; })[0]; return r ? r.value : ''; }
    function apply() {
      radios('size').forEach(function (r) { r.checked = r.value === sel.size; });
      radios('fabric').forEach(function (r) { r.checked = r.value === sel.fabric; });
      form.querySelectorAll('.wb-shop-qty').forEach(function (q) { var k = q.name.replace('qty-', ''); if (sel.qty && sel.qty[k] !== undefined) q.value = sel.qty[k]; });
      colours();
      radios('color').forEach(function (r) { r.checked = r.value === sel.color && !r.closest('label').hidden; });
    }
    function colours() {
      var fab = checked('fabric');
      form.querySelectorAll('.wb-shop-colors [data-fabric]').forEach(function (l) { l.hidden = l.getAttribute('data-fabric') !== fab; if (l.hidden) l.querySelector('input').checked = false; });
    }
    function read() {
      sel = { size: checked('size'), fabric: checked('fabric'), color: checked('color'), qty: {} };
      form.querySelectorAll('.wb-shop-qty').forEach(function (q) { var n = Math.max(0, Math.min(Number(q.max) || 9, Math.floor(Number(q.value) || 0))); q.value = n; sel.qty[q.name.replace('qty-', '')] = n; });
      if (!editId) store.set(SEL, sel);
    }
    function compute() {
      var size = cfg.sizes.filter(function (z) { return z.key === sel.size; })[0];
      var fab = cfg.fabrics.filter(function (f) { return f.key === sel.fabric; })[0];
      var problems = [];
      if (!size || !fab || !sel.color) return { ready: false, problems: [cfg.pick] };
      var items = cfg.items.filter(function (it) { return (sel.qty[it.key] || 0) > 0; }).map(function (it) {
        return { key: it.key, label: it.label, qty: sel.qty[it.key], dims: size[it.key] || '', price: (fab.price[it.key] || 0) * size.factor * sel.qty[it.key] };
      });
      if (!items.length) problems.push(cfg.none);
      cfg.rules.forEach(function (r) {
        if (r.fabric && r.fabric !== fab.key) return;
        if (r.size && r.size !== size.key) return;
        if (r.item && !(sel.qty[r.item] > 0)) return;
        problems.push(r.reason);
      });
      var total = items.reduce(function (a, b) { return a + b.price; }, 0);
      return { ready: true, ok: !problems.length, problems: problems, set: { fabric: fab.label, fabricKey: fab.key, color: sel.color, size: size.key, sizeLabel: size.label, items: items, total: total, totalLabel: cfg.total } };
    }
    function render() {
      var r = compute();
      summary.innerHTML = '';
      if (r.ready) {
        var head = document.createElement('p'); head.className = 'font-semibold'; head.textContent = r.set.fabric + ', ' + r.set.color + ' — ' + r.set.sizeLabel; summary.appendChild(head);
        var ul = document.createElement('ul'); ul.className = 'space-y-1';
        r.set.items.forEach(function (it) { var li = document.createElement('li'); li.textContent = it.label + ' × ' + it.qty + ' — ' + it.dims + ' — ' + money(it.price, cfg.currency); ul.appendChild(li); });
        summary.appendChild(ul);
        var tot = document.createElement('p'); tot.className = 'wb-shop-total pt-2 text-base font-semibold'; tot.textContent = cfg.total + ': ' + money(r.set.total, cfg.currency); summary.appendChild(tot);
      } else { var p = document.createElement('p'); p.textContent = cfg.pick; summary.appendChild(p); }
      var blocked = !r.ready || !r.ok;
      btn.disabled = blocked;
      btn.textContent = editing ? cfg.update : cfg.add;
      if (r.ready && !r.ok) { msg.hidden = false; msg.classList.remove('hidden'); msg.setAttribute('data-state', 'error'); msg.textContent = r.problems.join(' '); }
      else if (msg.getAttribute('data-state') === 'error') { msg.hidden = true; msg.classList.add('hidden'); msg.removeAttribute('data-state'); msg.textContent = ''; }
      return r;
    }
    form.addEventListener('change', function (e) { if (e.target.name && /-fabric$/.test(e.target.name)) colours(); read(); render(); });
    form.addEventListener('input', function (e) { if (e.target.classList.contains('wb-shop-qty')) { read(); render(); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      read(); var r = render(); if (!r.ready || !r.ok) return;
      var list = store.get(CART) || [];
      var id = editing ? editing.id : 'set-' + Date.now().toString(36);
      var entry = { id: id, sel: sel, set: r.set, cur: cfg.currency };
      var at = list.map(function (x) { return x.id; }).indexOf(id);
      if (at >= 0) list[at] = entry; else list.push(entry);
      store.set(CART, list);
      editing = entry; editId = id;
      msg.hidden = false; msg.classList.remove('hidden'); msg.setAttribute('data-state', 'ok');
      msg.textContent = cfg.added + ' ';
      var a = document.createElement('a'); a.href = cfg.cart; a.className = 'font-semibold underline'; a.textContent = '→ ' + cfg.cart; msg.appendChild(a);
      btn.textContent = cfg.update;
    });
    apply(); render();
  });

  document.querySelectorAll('[data-wb-shop="cart"]').forEach(function (box) {
    var cfg = cfgOf(box); if (!cfg) return;
    var ul = box.querySelector('.wb-shop-sets'), empty = box.querySelector('.wb-shop-empty'), order = box.querySelector('.wb-shop-order');
    function draw() {
      var list = store.get(CART) || [];
      ul.innerHTML = '';
      empty.hidden = list.length > 0;
      if (order) order.hidden = !list.length;
      list.forEach(function (x) {
        var li = document.createElement('li'); li.className = 'wb-shop-set rounded-(--wb-radius) bg-surface p-5 ring-1 ring-black/5'; li.setAttribute('data-set', x.id);
        var h = document.createElement('p'); h.className = 'font-heading text-lg'; h.textContent = x.set.fabric + ', ' + x.set.color + ' — ' + x.set.sizeLabel; li.appendChild(h);
        var items = document.createElement('ul'); items.className = 'mt-2 space-y-1 text-sm';
        x.set.items.forEach(function (it) { var i = document.createElement('li'); i.textContent = it.label + ' — ' + x.set.fabric + ', ' + x.set.color + ' — ' + it.dims + ' — ' + it.qty + ' ' + cfg.qty + ' — ' + money(it.price, cfg.currency); items.appendChild(i); });
        li.appendChild(items);
        var t = document.createElement('p'); t.className = 'mt-2 font-semibold'; t.textContent = cfg.total + ': ' + money(x.set.total, cfg.currency); li.appendChild(t);
        var row = document.createElement('div'); row.className = 'mt-3 flex flex-wrap gap-3';
        var ed = document.createElement('a'); ed.className = 'inline-flex min-h-11 items-center font-semibold text-primary underline'; ed.href = cfg.builder + (cfg.builder.indexOf('?') >= 0 ? '&' : '?') + 'edit=' + encodeURIComponent(x.id); ed.textContent = cfg.edit; row.appendChild(ed);
        var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'wb-shop-remove inline-flex min-h-11 items-center font-semibold underline'; rm.textContent = cfg.remove;
        rm.addEventListener('click', function () { store.set(CART, (store.get(CART) || []).filter(function (y) { return y.id !== x.id; })); draw(); });
        row.appendChild(rm); li.appendChild(row);
        ul.appendChild(li);
      });
    }
    draw();
  });

  // Order request: the cart (every set and item) goes into the read-only "cart" field; cleared only after the
  // server (or nothing, for mailto) has confirmed — a failed send keeps the fields and the cart.
  document.querySelectorAll('form[data-wb-form]').forEach(function (form) {
    var field = form.elements.namedItem('cart');
    if (!field || field.tagName !== 'TEXTAREA') return;
    var list = store.get(CART) || [];
    var cur = (list[0] && list[0].cur) || '€', qtyWord = (document.documentElement.lang || '').indexOf('ru') === 0 ? 'шт.' : 'pcs';
    field.value = list.map(function (x, i) { return (i + 1) + ') ' + setText(x.set, cur, qtyWord); }).join('\n\n');
    field.readOnly = true;
    form.addEventListener('wb:sent', function () { store.set(CART, []); store.set(SEL, {}); });
  });
})();

(function () {
  'use strict';
  document.querySelectorAll('[data-wb-selection]').forEach(function (section) {
    var cards = Array.from(section.querySelectorAll('[data-wb-selection-item]'));
    var buttons = Array.from(section.querySelectorAll('[data-wb-selection-pick]'));
    var filters = Array.from(section.querySelectorAll('[data-wb-selection-filter]'));
    var empty = section.querySelector('[data-wb-selection-no-results]');
    var status = section.querySelector('[data-wb-selection-status]');
    var summary = section.querySelector('[data-wb-selection-summary]');
    var action = section.querySelector('[data-wb-selection-action]');
    var limit = Number(section.getAttribute('data-limit'));
    var storageKey = 'wb-selection:' + section.getAttribute('data-wb-selection');
    var initialHref = action && action.getAttribute('href');
    var selected = [];
    try {
      var saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved)) selected = Array.from(new Set(saved.filter(function (id) {
        return buttons.some(function (button) { return button.dataset.wbSelectionPick === id; });
      }))).slice(0, limit);
    } catch (error) { /* Sandboxed demos use memory. */ }

    function draw() {
      summary.replaceChildren();
      buttons.forEach(function (button) {
        var active = selected.includes(button.dataset.wbSelectionPick);
        button.setAttribute('aria-pressed', String(active));
        if (!active) return;
        var row = document.createElement('li');
        var title = document.createElement('strong');
        var spec = document.createElement('p');
        title.textContent = button.dataset.title;
        spec.textContent = button.dataset.spec;
        row.append(title, spec);
        summary.appendChild(row);
      });
      status.textContent = selected.length ? '' : section.getAttribute('data-empty');
      if (action && initialHref && initialHref.startsWith('/') && !initialHref.startsWith('//')) {
        var picked = buttons.filter(function (button) { return selected.includes(button.dataset.wbSelectionPick); });
        var titles = picked.map(function (button) { return button.dataset.title; }).join(', ');
        var url = new URL(initialHref, 'https://preview.invalid');
        if (titles) url.searchParams.set('selection', titles);
        action.setAttribute('href', url.pathname + url.search + url.hash);
      }
    }
    function filter() {
      var shown = 0;
      cards.forEach(function (card) {
        card.hidden = filters.some(function (input) { return input.value && card.dataset[input.dataset.wbSelectionFilter] !== input.value; });
        if (!card.hidden) shown++;
      });
      empty.hidden = shown > 0;
    }
    filters.forEach(function (input) { input.addEventListener('change', filter); });
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var item = button.dataset.wbSelectionPick;
        if (selected.includes(item)) selected = selected.filter(function (id) { return id !== item; });
        else if (limit === 1) selected = [item];
        else if (selected.length < limit) selected.push(item);
        else { status.textContent = section.getAttribute('data-max'); return; }
        try { localStorage.setItem(storageKey, JSON.stringify(selected)); } catch (error) { /* In-memory fallback. */ }
        draw();
      });
    });
    draw();
    filter();
  });
})();
