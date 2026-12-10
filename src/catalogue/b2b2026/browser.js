// Общий клиентский скрипт b2b2026: drawer, фильтры кейсов, калькулятор, тарифы, гейт отчётов,
// конфигуратор сметы, трекинг, счётчики, форма. Контракт: [data-b2b-root] несёт data-b2b-config.
const root = document.querySelector('[data-b2b-root]');
if (root) {
  const cfg = JSON.parse(root.getAttribute('data-b2b-config') || '{}');
  const ru = cfg.locale === 'ru';
  const pick = (pair) => (Array.isArray(pair) ? (ru ? (pair[1] ?? pair[0]) : pair[0]) : (pair ?? ''));
  const money = (rub) => {
    if (ru) return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(Number(rub) || 0);
    const usd = Math.round(((Number(rub) || 0) * (cfg.rate || 0)) / 10) * 10;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
  };
  const clientsWord = (n) => {
    const f = cfg.clientsForms || {};
    if (!ru) return n === 1 ? (f.one || 'client') : (f.other || 'clients');
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return f.one || 'клиента';
    return f.few || 'клиентов';
  };

  // Drawer
  const burger = root.querySelector('[data-b2b-burger]');
  const drawer = root.querySelector('[data-b2b-drawer]');
  if (burger && drawer) burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Фильтры кейсов
  const filterBtns = [...root.querySelectorAll('[data-b2b-filter]')];
  const caseCards = [...root.querySelectorAll('[data-b2b-case]')];
  filterBtns.forEach((btn) => btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const key = btn.getAttribute('data-b2b-filter');
    caseCards.forEach((card) => { card.style.display = (key === 'all' || card.getAttribute('data-b2b-case') === key) ? '' : 'none'; });
  }));

  // Калькулятор
  const moduleBtns = [...root.querySelectorAll('[data-b2b-module]')];
  const paceBtns = [...root.querySelectorAll('[data-b2b-pace]')];
  const totalEl = root.querySelector('[data-b2b-total]');
  const daysEl = root.querySelector('[data-b2b-days]');
  const roiEl = root.querySelector('[data-b2b-roi]');
  const noteEl = root.querySelector('[data-b2b-calc-note]');
  const summaryInput = root.querySelector('[data-b2b-summary]');
  if (moduleBtns.length && totalEl) {
    const recalc = () => {
      let total = 0, count = 0;
      moduleBtns.forEach((btn) => {
        if (!btn.classList.contains('selected')) return;
        total += Number(btn.getAttribute('data-price')) || 0;
        count += 1;
      });
      const pace = paceBtns.find((b) => b.classList.contains('active'));
      const mult = pace ? Number(pace.getAttribute('data-mult')) || 1 : 1;
      const days = pace ? pace.getAttribute('data-days') : '';
      total = Math.round(total * mult);
      totalEl.textContent = money(total);
      if (daysEl) daysEl.textContent = days;
      const avgCheck = Number(cfg.avgCheck) || 0;
      const minClients = Number(cfg.minClients) || 1;
      const n = avgCheck > 0 ? Math.max(minClients, Math.ceil(total / avgCheck)) : minClients;
      const roiText = pick(cfg.roiText) || '';
      if (roiEl) roiEl.textContent = roiText.replace('{check}', money(avgCheck)).replace('{n}', String(n)).replace('{clients}', clientsWord(n));
      if (noteEl) {
        if (count === 0) noteEl.textContent = pick(cfg.minNote);
        else {
          noteEl.textContent = '';
          if (summaryInput) summaryInput.value = pick(cfg.summaryPrefix) + totalEl.textContent;
        }
      }
    };
    moduleBtns.forEach((btn) => btn.addEventListener('click', () => {
      btn.classList.toggle('selected');
      btn.setAttribute('aria-pressed', btn.classList.contains('selected') ? 'true' : 'false');
      recalc();
    }));
    paceBtns.forEach((btn) => btn.addEventListener('click', () => {
      paceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      recalc();
    }));
    recalc();
  }

  // Тарифы: переключатель месяц/год
  const billingBtns = [...root.querySelectorAll('[data-b2b-billing]')];
  const priceEls = [...root.querySelectorAll('[data-b2b-price-monthly]')];
  if (billingBtns.length && priceEls.length) {
    billingBtns.forEach((btn) => btn.addEventListener('click', () => {
      billingBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-b2b-billing');
      priceEls.forEach((el) => {
        el.textContent = mode === 'annual' ? el.getAttribute('data-b2b-price-annual') : el.getAttribute('data-b2b-price-monthly');
      });
    }));
  }

  // Гейт insight-отчётов: кнопка открывает форму email, отправка → успех
  const gateBtns = [...root.querySelectorAll('[data-b2b-gate]')];
  gateBtns.forEach((btn) => btn.addEventListener('click', () => {
    const panel = root.querySelector('[data-b2b-gate-panel="' + btn.getAttribute('data-b2b-gate') + '"]');
    if (panel) {
      panel.classList.toggle('open');
      const input = panel.querySelector('input');
      if (panel.classList.contains('open') && input) input.focus();
    }
  }));
  root.querySelectorAll('[data-b2b-gate-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const panel = form.closest('[data-b2b-gate-panel]');
    if (!panel) return;
    form.style.display = 'none';
    const success = panel.querySelector('[data-b2b-gate-success]');
    if (success) success.classList.add('show');
  }));

  // Конфигуратор сметы: селекты × объём → мгновенная цена
  const quoteSelects = [...root.querySelectorAll('[data-b2b-quote-select]')];
  const quoteTotal = root.querySelector('[data-b2b-quote-total]');
  const volumeRadios = [...root.querySelectorAll('input[name="b2b-volume"]')];
  const volumeLabels = [...root.querySelectorAll('.b2b-quote-volume')];
  if (quoteSelects.length && quoteTotal) {
    const recalcQuote = () => {
      let total = Number(quoteTotal.getAttribute('data-base')) || 0;
      quoteSelects.forEach((sel) => { total *= Number(sel.value) || 1; });
      const vol = volumeRadios.find((r) => r.checked);
      if (vol) total *= Number(vol.value) || 1;
      quoteTotal.textContent = money(Math.round(total));
      volumeLabels.forEach((lab) => {
        const input = lab.querySelector('input');
        lab.classList.toggle('active', !!(input && input.checked));
      });
    };
    quoteSelects.forEach((sel) => sel.addEventListener('change', recalcQuote));
    volumeRadios.forEach((r) => r.addEventListener('change', recalcQuote));
    recalcQuote();
  }

  // Трекинг: ввод номера → анимация этапов маршрута
  const trackForm = root.querySelector('[data-b2b-track-form]');
  const trackResult = root.querySelector('[data-b2b-track-result]');
  const trackInvalid = root.querySelector('[data-b2b-track-invalid]');
  const trackEta = root.querySelector('[data-b2b-track-eta]');
  if (trackForm && trackResult) {
    const stages = [...trackResult.querySelectorAll('[data-b2b-stage]')];
    let timer = null;
    trackForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = (trackForm.querySelector('input[name="track"]')?.value || '').trim();
      if (trackInvalid) trackInvalid.textContent = '';
      if (value.length < 4) {
        if (trackInvalid) trackInvalid.textContent = ru ? 'Введите корректный номер накладной (минимум 4 символа).' : 'Enter a valid shipment ID (at least 4 characters).';
        return;
      }
      clearTimeout(timer);
      trackResult.removeAttribute('hidden');
      stages.forEach((st) => st.classList.remove('done', 'current'));
      const etaDays = 2 + (value.length % 4);
      if (trackEta) trackEta.textContent = ru
        ? 'прибытие через ~' + etaDays + ' дн.'
        : 'arrival in ~' + etaDays + ' days';
      let i = 0;
      const step = () => {
        if (i > 0) stages[i - 1]?.classList.remove('current');
        if (i > 0) stages[i - 1]?.classList.add('done');
        if (i < stages.length) {
          stages[i]?.classList.add('current');
          i += 1;
          timer = setTimeout(step, 650);
        }
      };
      step();
      trackResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // Анимация счётчиков
  const counters = [...root.querySelectorAll('[data-b2b-count]')];
  if (counters.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target;
        el.textContent = el.getAttribute('data-value') || el.textContent;
        el.classList.add('b2b-counted');
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => io.observe(el));
  }
}
