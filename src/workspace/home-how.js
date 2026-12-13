// «Как это работает» on the homepage: a glass capsule with a portal ring the visitor drags across a page.
// Behind the ring the finished design appears, ahead of it the wireframe stays; past the middle the SEO marks
// light up, and at the end the page drops into a glass ZIP cube. Untouched, the ring sweeps by itself.
// The four steps stay in the DOM as an <ol> with h3 + p (crawlable text); only the visual is decorative.

const COPY = {
  en: {
    title: 'How it works',
    templates: n => (n === 1 ? 'template' : 'templates'), code: 'lines of code', own: 'your code',
    hint: 'Drag the ring with your finger or mouse →',
    slider: 'Reveal the finished design',
    done: 'site.zip is ready ✓',
    cta: 'Create a site',
    steps: [
      ['Wireframe', 'Pick a template', 'Browse 280+ templates by industry and open a live demo before you choose.'],
      ['Design', 'Edit it on the page', 'Change text, photos and sections right on the layout. No coding needed.'],
      ['SEO check', 'Check it for search', 'The built-in check flags missing titles, descriptions, image alt text and other issues covered by Google’s guidelines.'],
      ['ZIP', 'Download the ZIP', 'Get the full code of your site as HTML, PHP or Next.js and host it wherever you like.'],
    ],
    page: { brand: 'Priboy', nav: 'Menu · Booking · Contacts', order: 'Order', h: 'The sea, delivered this morning', p: 'Grilled fish and wine by the sea. Book in a minute.', btn: 'Book a table' },
  },
  ru: {
    title: 'Как это работает',
    templates: n => ({ one: 'шаблон', few: 'шаблона' }[new Intl.PluralRules('ru').select(n)] || 'шаблонов'), code: 'строк кода', own: 'ваш код',
    hint: 'Тяните кольцо пальцем или мышью →',
    slider: 'Проявить готовый дизайн',
    done: 'site.zip готов ✓',
    cta: 'Создать сайт',
    steps: [
      ['Сетка', 'Выберите шаблон', 'Более 280 шаблонов по отраслям. Откройте живое демо, прежде чем выбрать.'],
      ['Дизайн', 'Отредактируйте на странице', 'Меняйте тексты, фото и блоки прямо на макете — без программирования.'],
      ['SEO-ядро', 'Проверьте SEO', 'Встроенная проверка найдёт пропущенные заголовки, описания, подписи к фото и другие недочёты по рекомендациям Google.'],
      ['ZIP', 'Скачайте ZIP', 'Полный код сайта в HTML, PHP или Next.js — разместите его на любом хостинге.'],
    ],
    page: { brand: 'Прибой', nav: 'Меню · Бронь · Контакты', order: 'Заказать', h: 'Море, которое приехало утром', p: 'Рыба на углях и вино у моря. Бронь за минуту.', btn: 'Забронировать' },
  },
};

// Ring position (0–100) → step; the pills and the slider's spoken value follow it.
const STEP_AT = [10, 40, 75, 100];
const stepOf = r => (r < 22 ? 0 : r < 58 ? 1 : r < 92 ? 2 : 3);
const SPEED = 16; // percent per second while sweeping by itself
const IDLE_MS = 5000; // the sweep resumes this long after the visitor lets go

function el(tag, className, attrs) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (attrs) for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function thumb(id, lang) {
  return './assets/catalogue-2026/thumbnails/' + (lang === 'ru' ? 'ru/' : '') + id + '.webp?v=lang-1';
}

function image(src, cls) {
  const img = el('img', cls, { alt: '', loading: 'lazy', decoding: 'async', width: '640', height: '320' });
  img.src = src;
  return img;
}

function designPage(page, lang) {
  const root = el('div', 'bhw-pg bhw-des');
  const head = el('div', 'bhw-ph');
  head.append(el('b'), el('span'), el('em'));
  head.children[0].textContent = page.brand;
  head.children[1].textContent = page.nav;
  head.children[2].textContent = page.order;
  const hero = el('div', 'bhw-hero');
  const copy = el('div');
  const h = el('b', 'bhw-h');
  h.textContent = page.h;
  const p = el('span', 'bhw-p');
  p.textContent = page.p;
  const bt = el('span', 'bhw-bt');
  bt.textContent = page.btn;
  copy.append(h, p, bt);
  hero.append(copy, image(thumb('priboy-restaurant', lang)));
  const cards = el('div', 'bhw-cards');
  for (const id of ['botanical-alchemy', 'vibe-cart', 'pop-arcade-studio']) cards.append(image(thumb(id, lang)));
  root.append(head, hero, cards, el('div', 'bhw-pf'));
  for (const [text, style] of [['H1 ✓', 'left:3cqw;top:15%'], ['alt ✓', 'right:4cqw;top:17%'], ['meta ✓', 'left:40%;top:2%']]) {
    const badge = el('span', 'bhw-badge', { style });
    badge.textContent = text;
    root.append(badge);
  }
  return root;
}

function wirePage() {
  const root = el('div', 'bhw-pg bhw-wire');
  const box = (cls, style, label) => {
    const node = el('div', 'bhw-bx' + (cls ? ' ' + cls : ''), style ? { style } : null);
    if (label) {
      const tag = el('i');
      tag.textContent = label;
      node.append(tag);
    }
    return node;
  };
  const line = style => el('div', 'bhw-ln', { style });
  const head = el('div', 'bhw-ph');
  head.append(el('b'), el('span'), el('em'));
  const hero = el('div', 'bhw-hero');
  const copy = el('div');
  copy.append(line('width:90%;height:3.4cqw'), line('width:70%;height:3.4cqw'), line('width:80%;margin-top:1.6cqw'),
    box('', 'width:14cqw;height:3.4cqw;border-radius:99px;margin-top:1.6cqw', 'BTN'));
  hero.append(copy, box('bhw-x', 'height:100%', 'IMG'));
  const cards = el('div', 'bhw-cards');
  for (let i = 0; i < 3; i++) cards.append(box('bhw-x', '', 'IMG'));
  root.append(head, el('div', 'bhw-dim'), hero, cards, el('div', 'bhw-pf'));
  return root;
}

function ring(front) {
  const node = el('div', 'bhw-ring ' + (front ? 'bhw-front' : 'bhw-back'));
  if (!front) node.append(el('div', 'bhw-gl'));
  node.append(el('div', 'bhw-r'), el('div', 'bhw-r2'));
  return node;
}

function cube() {
  const wrap = el('div', 'bhw-cubew', { 'aria-hidden': 'true' });
  const body = el('div', 'bhw-cube');
  for (let i = 1; i <= 6; i++) {
    const face = el('div', 'bhw-f bhw-f' + i);
    if (i === 1) face.textContent = 'ZIP';
    body.append(face);
  }
  wrap.append(el('div', 'bhw-cubeg'), body);
  return wrap;
}

/** Builds the section for one language; `count` is the number of templates (0 while the catalogue loads). */
export function createHowItWorks(language, count) {
  const lang = language === 'ru' ? 'ru' : 'en';
  const t = COPY[lang];
  const section = el('section', 'baddyy-home-steps bhw', { 'aria-labelledby': 'home-steps-title' });
  section.dataset.lang = lang;

  const title = el('h2', '', { id: 'home-steps-title' });
  title.textContent = t.title;

  const stats = el('p', 'bhw-stats');
  const stat = (value, label) => {
    const span = el('span');
    const b = el('b');
    b.textContent = value;
    span.append(b, ' ' + label);
    return span;
  };
  const countStat = stat(count ? String(count) : '280+', t.templates(count || 280));
  stats.append(countStat, el('i', '', { 'aria-hidden': 'true' }), stat('0', t.code), el('i', '', { 'aria-hidden': 'true' }), stat('100%', t.own));

  const capw = el('div', 'bhw-capw');
  const cap = el('div', 'bhw-cap');
  const stage = el('div', 'bhw-stage');
  const wire = wirePage();
  const design = designPage(t.page, lang);
  wire.setAttribute('aria-hidden', 'true');
  design.setAttribute('aria-hidden', 'true');
  const handleRing = ring(false);
  handleRing.classList.add('bhw-drag');
  handleRing.setAttribute('role', 'slider');
  handleRing.setAttribute('tabindex', '0');
  handleRing.setAttribute('aria-label', t.slider);
  handleRing.setAttribute('aria-valuemin', '0');
  handleRing.setAttribute('aria-valuemax', '100');
  const handle = el('span', 'bhw-handle', { 'aria-hidden': 'true' });
  handle.textContent = '⇆';
  handleRing.append(handle);
  const frontRing = ring(true);
  frontRing.setAttribute('aria-hidden', 'true');
  stage.append(wire, design, handleRing, frontRing);
  const zip = cube();
  const done = el('span', 'bhw-done', { 'aria-hidden': 'true' });
  done.textContent = t.done;
  cap.append(stage, zip, done);
  for (let i = 0; i < 10; i++) {
    const spark = el('i', 'bhw-spark', { 'aria-hidden': 'true' });
    spark.style.left = (8 + ((i * 37) % 84)) + '%';
    spark.style.top = (12 + ((i * 53) % 76)) + '%';
    spark.style.animationDelay = ((i * 0.27) % 2.6).toFixed(2) + 's';
    cap.append(spark);
  }
  const hint = el('p', 'bhw-hint', { 'aria-hidden': 'true' });
  hint.textContent = t.hint;
  capw.append(cap, hint);

  const list = el('ol', 'bhw-steps');
  const buttons = [];
  t.steps.forEach(([label, name, text], i) => {
    const item = el('li');
    const head = el('h3');
    const button = el('button', 'bhw-pill', { type: 'button' });
    const num = el('em');
    num.textContent = '0' + (i + 1);
    button.append(num, label);
    head.append(button);
    const body = el('p');
    const strong = el('strong');
    strong.textContent = name + '. ';
    body.append(strong, text);
    item.append(head, body);
    list.append(item);
    buttons.push(button);
  });

  const cta = el('button', 'bhw-cta', { type: 'button' });
  const arrow = el('span', '', { 'aria-hidden': 'true' });
  arrow.textContent = '→';
  cta.append(t.cta + ' ', arrow);
  cta.addEventListener('click', () => {
    const hero = document.getElementById('start-title')?.closest('section');
    const choose = hero?.querySelector('button.bg-indigo-600');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (choose) choose.click();
    else document.getElementById('start-title')?.focus?.({ preventScroll: true });
  });

  section.append(title, stats, capw, list, cta);

  // ---- behaviour ----
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 700px)');
  let r = reduce.matches ? 62 : 30;
  let step = -1;
  let auto = !reduce.matches;
  let zipping = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let idle = 0;
  const timers = new Set();
  const later = (fn, ms) => {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
    timers.add(id);
    return id;
  };

  function setStep(i) {
    if (i === step) return;
    step = i;
    list.querySelectorAll('li').forEach((item, j) => {
      item.classList.toggle('on', j === i);
      if (j === i) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    handleRing.setAttribute('aria-valuetext', '0' + (i + 1) + ' ' + t.steps[i][0]);
  }

  function set(value) {
    r = Math.max(0, Math.min(100, value));
    stage.style.setProperty('--r', r + '%');
    design.classList.toggle('bhw-seo', r > 58);
    handleRing.setAttribute('aria-valuenow', String(Math.round(r)));
    setStep(stepOf(r));
    if (r >= 99.5 && !zipping) pack();
  }

  function pack() {
    zipping = true;
    layout();
    stage.classList.add('bhw-gone');
    later(() => {
      zip.classList.add('bhw-hit');
      done.classList.add('bhw-on');
      later(() => zip.classList.remove('bhw-hit'), 300);
    }, 850);
    later(() => {
      done.classList.remove('bhw-on');
      stage.style.transition = 'none';
      stage.classList.remove('bhw-gone');
      set(reduce.matches ? 62 : 0);
      void stage.offsetWidth;
      stage.style.transition = '';
      zipping = false;
    }, 2600);
  }

  function pause() {
    auto = false;
    hint.classList.add('bhw-off');
    clearTimeout(idle);
    timers.delete(idle);
  }
  function resumeLater() {
    if (reduce.matches) return;
    idle = later(() => { auto = true; }, IDLE_MS);
  }

  // The cube sits at the right end of the capsule (bottom centre on phones); the page flies into it.
  function layout() {
    const W = cap.clientWidth;
    const H = cap.clientHeight;
    if (!W || !H) return;
    const m = phone.matches;
    const [xr, yr, sz] = m ? [0.5, 0.86, 0.12] : [0.885, 0.52, 0.12];
    const s = Math.round(Math.min(W * sz, H * 0.34));
    zip.style.setProperty('--s', s + 'px');
    zip.style.width = zip.style.height = s + 'px';
    zip.style.left = (W * xr - s / 2) + 'px';
    zip.style.top = (H * yr - s / 2) + 'px';
    if (!zipping) {
      const sr = stage.getBoundingClientRect();
      const cr = cap.getBoundingClientRect();
      stage.style.setProperty('--fx', (cr.left + W * xr - (sr.left + sr.width / 2)) + 'px');
      stage.style.setProperty('--fy', (cr.top + H * yr - (sr.top + sr.height / 2)) + 'px');
    }
    done.style.left = (W * xr) + 'px';
    done.style.top = (H * yr - s * 0.9 - 30) + 'px';
  }

  function tick(time) {
    frame = 0;
    if (!section.isConnected) return stop();
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
    last = time;
    if (auto && !zipping && !reduce.matches) set(r + dt * SPEED);
    if (visible) frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame) { last = 0; frame = requestAnimationFrame(tick); }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  // Dragging the ring.
  handleRing.addEventListener('pointerdown', event => {
    if (zipping) return;
    event.preventDefault();
    pause();
    handleRing.setPointerCapture(event.pointerId);
    handleRing.classList.add('bhw-grab');
    const move = ev => {
      const rect = stage.getBoundingClientRect();
      if (rect.width) set((ev.clientX - rect.left) / rect.width * 100);
    };
    const end = () => {
      handleRing.removeEventListener('pointermove', move);
      handleRing.removeEventListener('pointerup', end);
      handleRing.removeEventListener('pointercancel', end);
      handleRing.classList.remove('bhw-grab');
      if (r > 90 && !zipping) set(100);
      resumeLater();
    };
    move(event);
    handleRing.addEventListener('pointermove', move);
    handleRing.addEventListener('pointerup', end);
    handleRing.addEventListener('pointercancel', end);
  });
  handleRing.addEventListener('keydown', event => {
    if (zipping) return;
    const keys = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10, PageUp: 25, PageDown: -25 };
    let next = null;
    if (event.key in keys) next = r + keys[event.key];
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    if (next === null) return;
    event.preventDefault();
    pause();
    set(next);
    resumeLater();
  });
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    if (zipping) return;
    pause();
    set(STEP_AT[i]);
    resumeLater();
  }));

  const sizes = new ResizeObserver(() => {
    if (!section.isConnected) { sizes.disconnect(); return; }
    layout();
  });
  sizes.observe(cap);
  const seen = new IntersectionObserver(entries => {
    if (!section.isConnected) { seen.disconnect(); return; }
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) start();
    else stop();
  });
  seen.observe(cap);
  set(r);

  return {
    section,
    setCount(n) {
      const b = countStat.firstElementChild;
      const text = n ? String(n) : '280+';
      if (b.textContent === text) return;
      b.textContent = text;
      countStat.lastChild.textContent = ' ' + t.templates(n || 280);
    },
    destroy() {
      stop();
      sizes.disconnect();
      seen.disconnect();
      for (const id of timers) clearTimeout(id);
      timers.clear();
    },
  };
}
