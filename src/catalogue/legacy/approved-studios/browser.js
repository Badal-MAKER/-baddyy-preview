export function runApprovedStudios() {
  for (const studio of document.querySelectorAll('[data-approved]:not([data-ready])')) {
    studio.dataset.ready = 'true';
    const ru = studio.lang === 'ru';
    // The catalogue shell intercepts navigation in the preview frame.
    // Keep same-page links inside the demo document.
    document.addEventListener('click', event => {
      const href = event.target.closest('a')?.getAttribute('href');
      if (!href || !/^#[a-z][a-z0-9_-]*$/i.test(href) || !document.getElementById(href.slice(1))) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      location.hash = href;
    },true);
    function select(kind,value) {
      for (const control of studio.querySelectorAll('[data-'+kind+']')) {
        control.setAttribute('aria-pressed', String(control.getAttribute('data-'+kind) === value));
      }
      const panels = kind === 'agenda' ? 'data-agenda-panel' : 'data-product';
      for (const panel of studio.querySelectorAll('['+panels+']')) panel.hidden = panel.getAttribute(panels) !== value;
    }
    let routine = 'evening';
    const bag = {evening:0,morning:0};
    const currency = new Intl.NumberFormat(ru?'ru-RU':'en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0});
    function updateBag() {
      const count = bag.evening + bag.morning;
      studio.querySelector('[data-bag-empty]').hidden = count !== 0;
      studio.querySelector('[data-bag-items]').hidden = count === 0;
      studio.querySelector('[data-bag-total]').value = currency.format(bag.evening * 42 + bag.morning * 36);
      for (const item of studio.querySelectorAll('[data-bag-item]')) {
        const quantity = bag[item.dataset.bagItem];
        item.hidden = quantity === 0;
        item.querySelector('output').value = String(quantity);
      }
      const status = studio.querySelector('[data-bag-message]');
      status.textContent = ru ? 'Товаров в корзине: '+count : 'Items in the bag: '+count;
    }
    studio.addEventListener('click', event => {
      const control = event.target.closest('button');
      if (!control) return;
      if (control.dataset.agenda) select('agenda',control.dataset.agenda);
      if (control.dataset.routine) {
        routine = control.dataset.routine;
        select('routine',routine);
        studio.classList.toggle('bd-vesper-morning',routine === 'morning');
      }
      if (control.hasAttribute('data-add-item')) {
        bag[routine]++;
        updateBag();
      }
      if (control.dataset.removeItem) {
        const item = control.dataset.removeItem;
        bag[item] = Math.max(0,bag[item]-1);
        updateBag();
      }
    });
  }
}
