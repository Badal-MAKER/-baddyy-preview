var doc = document;
var root = doc.documentElement;
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('vx-js');

var lang = function (el) {
  var n = el.closest('[data-vx-locale]');
  return ((n && n.getAttribute('data-vx-locale')) || root.lang || 'en').slice(0, 2).toLowerCase();
};
var WORDS = { ru: { h: 'ч', mo: 'мес', m: 'млн', b: 'млрд', req: 'Заполните поле', mail: 'Введите корректный email' }, en: { h: 'h', mo: 'mo', m: 'M', b: 'B', req: 'Fill in this field', mail: 'Enter a valid email' } };
var words = function (el) { return WORDS[lang(el)] || WORDS.en; };
var group = function (n, lc, digits) { return n.toLocaleString(lc, { maximumFractionDigits: digits == null ? 0 : digits }); };

// Safe formula parser: numbers, names, + - * / ( ) and min/max/round/floor/ceil. No eval.
function evaluate(src, scope) {
  var tokens = String(src).match(/\d+(?:\.\d+)?|[A-Za-z_]\w*|[-+*/(),]/g) || [];
  var at = 0;
  var peek = function () { return tokens[at]; };
  var take = function () { return tokens[at++]; };
  var FN = { min: Math.min, max: Math.max, round: Math.round, floor: Math.floor, ceil: Math.ceil };
  function primary() {
    var t = take();
    if (t === undefined) return NaN;
    if (t === '(') { var v = sum(); take(); return v; }
    if (t === '-') return -primary();
    if (t === '+') return primary();
    if (/^\d/.test(t)) return parseFloat(t);
    if (peek() === '(' && FN[t]) {
      take();
      var args = [];
      if (peek() !== ')') { args.push(sum()); while (peek() === ',') { take(); args.push(sum()); } }
      take();
      return FN[t].apply(null, args);
    }
    return Object.prototype.hasOwnProperty.call(scope, t) ? scope[t] : NaN;
  }
  function product() { var v = primary(); while (peek() === '*' || peek() === '/') { var o = take(); var r = primary(); v = o === '*' ? v * r : v / r; } return v; }
  function sum() { var v = product(); while (peek() === '+' || peek() === '-') { var o = take(); var r = product(); v = o === '+' ? v + r : v - r; } return v; }
  var out = sum();
  return at < tokens.length ? NaN : out;
}

function money(v, cur, el) {
  var lc = lang(el), w = words(el), a = Math.abs(v);
  if (a >= 1e9) return group(v / 1e9, lc, 1) + ' ' + w.b + ' ' + cur;
  if (a >= 1e6) return group(v / 1e6, lc, 1) + ' ' + w.m + ' ' + cur;
  return group(v, lc, 0) + ' ' + cur;
}
function fmt(kind, v, cfg, el) {
  if (!isFinite(v)) return '—';
  var lc = lang(el), w = words(el);
  if (kind === 'money') return money(v, cfg.currency || '', el);
  if (kind === 'hours') return group(v, lc, 0) + ' ' + w.h;
  if (kind === 'months') return group(v, lc, 1) + ' ' + w.mo;
  if (kind === 'percent') return group(v, lc, 1) + ' %';
  return group(v, lc, v % 1 ? 1 : 0);
}

function calc(box) {
  var cfg;
  try { cfg = JSON.parse(box.querySelector('script[type="application/json"]').textContent); } catch { return; }
  var inputs = [].slice.call(box.querySelectorAll('input[type=range]'));
  var outs = [].slice.call(box.querySelectorAll('[data-vx-out]'));
  var scope = {};
  (cfg.consts || []).forEach(function (c) { scope[c.key] = Number(c.value); });
  var summary = '';
  function run() {
    inputs.forEach(function (input, i) {
      var def = cfg.inputs[i];
      var v = Number(input.value);
      scope[def.key] = v;
      var pct = ((v - Number(input.min)) / ((Number(input.max) - Number(input.min)) || 1)) * 100;
      input.style.setProperty('--p', pct + '%');
      var text = fmt(def.format, v, cfg, box) + (def.format === 'number' && def.unit ? ' ' + def.unit : '');
      var label = input.closest('.vx-range').querySelector('output');
      label.textContent = text;
      input.setAttribute('aria-valuetext', text);
    });
    var lines = [];
    outs.forEach(function (out, i) {
      var def = cfg.results[i];
      var text = fmt(def.format, evaluate(def.formula, scope), cfg, box);
      out.textContent = text;
      lines.push(def.label + ': ' + text);
    });
    summary = lines.join('; ');
  }
  box.addEventListener('input', run);
  run();
  var go = box.querySelector('[data-vx-send]');
  if (go) go.addEventListener('click', function () {
    var message = doc.querySelector('.vx-form textarea[name=message]');
    if (message && !message.value.trim()) message.value = (go.getAttribute('data-vx-prefix') || '') + ' ' + summary;
  });
}

function tabs(list) {
  var all = [].slice.call(list.querySelectorAll('[role=tab]'));
  var panels = all.map(function (t) { return doc.getElementById(t.getAttribute('aria-controls')); });
  function pick(i, focus) {
    all.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (panels[k]) panels[k].hidden = !on;
    });
    if (focus) all[i].focus();
  }
  all.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); });
  list.addEventListener('keydown', function (e) {
    var i = all.indexOf(doc.activeElement);
    if (i < 0) return;
    var next = { ArrowRight: (i + 1) % all.length, ArrowLeft: (i + all.length - 1) % all.length, Home: 0, End: all.length - 1 }[e.key];
    if (next == null) return;
    e.preventDefault();
    pick(next, true);
  });
  pick(Math.max(0, all.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; })));
}

function counter(el) {
  var final = el.textContent;
  var target = parseFloat(final.replace(/\s/g, '').replace(',', '.'));
  if (!isFinite(target) || reduce) return;
  var dec = (final.split(/[.,]/)[1] || '').length;
  var lc = lang(el);
  var t0 = null;
  el.textContent = group(0, lc, dec);
  function step(now) {
    if (t0 == null) t0 = now;
    var p = Math.min(1, (now - t0) / 1200);
    el.textContent = group(target * (1 - Math.pow(1 - p, 3)), lc, dec);
    if (p < 1) requestAnimationFrame(step); else el.textContent = final;
  }
  requestAnimationFrame(step);
}

function queue(box) {
  var count = box.querySelector('[data-vx-count-out]');
  var empty = box.querySelector('[data-vx-empty]');
  function sync() {
    var left = box.querySelectorAll('.vx-q:not(.vx-out)').length;
    if (count) count.textContent = String(left);
    if (empty) empty.hidden = left > 0;
  }
  box.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-vx-approve]');
    if (!btn) return;
    var row = btn.closest('.vx-q');
    row.classList.add('vx-out');
    sync();
    setTimeout(function () { row.hidden = true; }, reduce ? 0 : 260);
  });
  sync();
}

function pricing(box) {
  var btns = [].slice.call(box.querySelectorAll('[data-vx-period]'));
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      box.classList.toggle('vx-yearly', b.getAttribute('data-vx-period') === 'year');
    });
  });
}

function burger(btn) {
  var menu = doc.getElementById(btn.getAttribute('aria-controls'));
  function set(open) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (menu) menu.hidden = !open; }
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  if (menu) {
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }
  set(false);
}

function form(f) {
  function show() {
    [].forEach.call(f.elements, function (el) {
      var slot = el.closest('.vx-field, .vx-check');
      var err = slot && slot.querySelector('.vx-err');
      if (!err || !el.name) return;
      var bad = el.getAttribute('aria-invalid') === 'true';
      var w = words(f);
      err.textContent = bad ? (el.type === 'email' && el.value.trim() ? w.mail : w.req) : '';
    });
  }
  f.addEventListener('submit', function () { setTimeout(show, 0); });
  f.addEventListener('input', function (e) {
    if (e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', 'false'); show(); }
  });
}

var seen = typeof IntersectionObserver === 'function' && !reduce ? new IntersectionObserver(function (list) {
  list.forEach(function (e) {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.add('vx-in');
    [].forEach.call(e.target.querySelectorAll('[data-vx-counter]'), counter);
    if (e.target.hasAttribute('data-vx-counter')) counter(e.target);
  });
}, { threshold: 0.15 }) : null;

function init() {
  [].forEach.call(doc.querySelectorAll('.vx:not([data-vx-ready])'), function (el) {
    el.setAttribute('data-vx-ready', '');
    if (el.hasAttribute('data-vx-static')) {
      [].forEach.call(el.querySelectorAll('[data-vx-calc]'), calc);
      return;
    }
    [].forEach.call(el.querySelectorAll('[data-vx-reveal],.vx-bars'), function (n) {
      if (seen) seen.observe(n); else n.classList.add('vx-in');
    });
    [].forEach.call(el.querySelectorAll('[data-vx-calc]'), calc);
    [].forEach.call(el.querySelectorAll('[role=tablist]'), tabs);
    [].forEach.call(el.querySelectorAll('[data-vx-queue]'), queue);
    [].forEach.call(el.querySelectorAll('[data-vx-pricing]'), pricing);
    [].forEach.call(el.querySelectorAll('[data-vx-burger]'), burger);
    [].forEach.call(el.querySelectorAll('form.vx-form'), form);
  });
}
init();
if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
// The studio preview re-renders sections in place.
if (window.MutationObserver) {
  var pending = 0;
  new MutationObserver(function () { if (!pending) pending = setTimeout(function () { pending = 0; init(); }, 60); }).observe(doc.body || root, { childList: true, subtree: true });
}
