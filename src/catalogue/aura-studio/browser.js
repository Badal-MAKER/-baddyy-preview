// Клиентский скрипт AURA STUDIO: бургер-меню, плавный скролл, фильтр кейсов,
// калькулятор сметы (RU ₽ / EN $ по курсу из конфига) и отправка лида через window.siteLead
// (контракт лидов v1: _key против дублей, data-lead-action/data-lead-csrf из разметки).
function mountAura(root) {
  if (root.dataset.auraMounted) return;
  root.dataset.auraMounted = '1';
  const cfg = JSON.parse(root.dataset.auraConfig || '{}');
  const t = (en, ru) => (cfg.locale === 'ru' ? (ru ?? en) : en);
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];

  // ── Плавный скролл к якорям + закрытие бургера ──
  root.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = root.querySelector(id);
    if (!el) return;
    e.preventDefault();
    drawer(false);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', id);
  });

  // ── Бургер-меню ──
  const drawerEl = $('[data-aura-drawer]');
  function drawer(open) {
    if (!drawerEl) return;
    drawerEl.classList.toggle('open', open === undefined ? !drawerEl.classList.contains('open') : open);
  }
  const burger = $('[data-aura-burger]');
  if (burger) burger.addEventListener('click', () => drawer());

  // ── Фильтр кейсов ──
  const filterBtns = $$('[data-aura-filter]');
  filterBtns.forEach((btn) => btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-aura-filter');
    $$('[data-aura-case]').forEach((card) => {
      card.hidden = cat !== 'all' && card.getAttribute('data-aura-case') !== cat;
    });
  }));

  // ── Калькулятор сметы ──
  const RATE = Number(cfg.rate) || 0;
  const money = (rub) => {
    if (cfg.locale === 'ru') return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(rub);
    const usd = Math.round((rub * RATE) / 10) * 10;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
  };
  const plural = new Intl.PluralRules(cfg.locale, { type: 'cardinal' });
  const clientsWord = (n) => {
    const f = cfg.clientForms || {};
    const cat = plural.select(n);
    return f[cat] || f.other || 'clients';
  };
  const modules = $$('[data-aura-module]');
  const paceBtns = $$('[data-aura-pace]');
  const activePace = root.querySelector('[data-aura-pace].active');
  let paceMult = Number(activePace?.getAttribute('data-mult')) || 1;
  let paceDays = activePace?.getAttribute('data-days') || '';
  const totalEl = $('[data-aura-total]');
  const daysEl = $('[data-aura-days]');
  const clientsEl = $('[data-aura-clients]');
  const roiEl = $('[data-aura-roi]');
  const noteEl = $('[data-aura-calc-note]');
  const avgCheck = Number(cfg.avgCheck) || 25000;

  function selectedTotal() {
    let base = 0;
    modules.forEach((m) => { if (m.classList.contains('selected')) base += Number(m.getAttribute('data-price')) || 0; });
    const none = base === 0;
    if (none) base = Number(modules[modules.length - 1]?.getAttribute('data-price')) || 0;
    if (noteEl) noteEl.textContent = none ? t(cfg.minModulesNote?.[0], cfg.minModulesNote?.[1]) : '';
    return Math.round(base * paceMult);
  }
  function recalc() {
    const total = selectedTotal();
    if (totalEl) totalEl.textContent = money(total);
    if (daysEl) daysEl.textContent = paceDays;
    if (clientsEl) {
      const n = Math.max(Number(cfg.minClients) || 2, Math.ceil(total / avgCheck));
      clientsEl.textContent = n + ' ' + clientsWord(n);
    }
    if (roiEl) {
      roiEl.textContent = t(cfg.roiText?.[0], cfg.roiText?.[1])
        .replace('{check}', money(avgCheck))
        .replace('{n}', clientsEl ? clientsEl.textContent : '');
    }
  }
  modules.forEach((m) => m.addEventListener('click', () => {
    m.classList.toggle('selected');
    m.setAttribute('aria-pressed', m.classList.contains('selected') ? 'true' : 'false');
    recalc();
  }));
  paceBtns.forEach((btn) => btn.addEventListener('click', () => {
    paceBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    paceMult = Number(btn.getAttribute('data-mult')) || 1;
    paceDays = btn.getAttribute('data-days') || '';
    recalc();
  }));
  recalc();

  // ── Перенос расчёта в форму заявки ──
  const summaryInput = $('[data-aura-summary]');
  const calcCta = $('[data-aura-calc-cta]');
  if (calcCta && summaryInput) calcCta.addEventListener('click', () => {
    const parts = [totalEl ? totalEl.textContent : '', daysEl ? daysEl.textContent : ''].filter(Boolean);
    summaryInput.value = t(cfg.calcSummaryPrefix?.[0], cfg.calcSummaryPrefix?.[1]) + parts.join(' · ');
  });

  // ── Заявка (#brief): демо в превью, реальный пайплайн в экспортах ──
  const form = $('[data-aura-form]');
  if (!form) return;
  const successEl = $('[data-aura-success]');
  const errorEl = $('[data-aura-error]');
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn ? submitBtn.textContent : '';
  let sending = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;
    if (!form.reportValidity()) return;
    const fields = {};
    ['name', 'contact', 'summary'].forEach((key) => {
      const input = form.querySelector('input[name="' + key + '"]');
      if (input) fields[key] = input.value.trim();
    });
    const finish = () => {
      sending = false;
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitLabel; }
    };
    const send = window.siteLead ? window.siteLead(form, fields) : null;
    if (!send) {
      // Превью без пайплайна: показываем демо-успех, ничего никуда не уходит.
      if (successEl) successEl.style.display = 'block';
      if (errorEl) errorEl.style.display = 'none';
      return;
    }
    sending = true;
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t(cfg.sending?.[0], cfg.sending?.[1]); }
    send.then(() => {
      if (successEl) successEl.style.display = 'block';
      if (errorEl) errorEl.style.display = 'none';
      form.reset();
      finish();
    }).catch((err) => {
      if (err && err.message === 'off') return; // статичный экспорт: уведомление уже показал lead-client
      if (errorEl) errorEl.style.display = 'block';
      finish();
    });
  });
}
if (typeof document !== 'undefined') {
  const boot = () => document.querySelectorAll('[data-aura-root]').forEach(mountAura);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
