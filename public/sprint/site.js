(() => {const run = (function runSprint() {
  for (const root of document.querySelectorAll('[data-sprint]:not([data-ready])')) {
    root.dataset.ready = 'true';
    const products = [...root.querySelectorAll('[data-product]')];
    const byId = new Map(products.map(product => [product.dataset.product, product]));
    const categories = [...root.querySelectorAll('[data-category]')];
    const search = root.querySelector('[data-search]');
    const slot = root.querySelector('[data-slot]');
    const basket = root.querySelector('[data-lines]');
    const basketSection = root.querySelector('aside');
    const checkout = root.querySelector('[data-checkout]');
    const repeat = root.querySelector('[data-repeat]');
    const status = root.querySelector('[data-status]');
    const [empty, remove, add, noResults, confirmed, repeated, failed] = JSON.parse(root.dataset.messages);
    // Exported site: the basket form sends the order (lead contract v1); the preview keeps the demo order.
    const orderForm = checkout.form && checkout.form.hasAttribute('data-lead') ? checkout.form : null;
    let sending = false;
    const money = cents => new Intl.NumberFormat(root.dataset.locale === 'ru' ? 'ru-RU' : 'en-US',{
      style:'currency',currency:'USD'
    }).format(cents/100);
    let category = root.dataset.startCategory || 'all';
    let order = {items:Object.create(null),last:{},slot:'0'};
    const legacyKey = 'sprint-shop-v1:' + location.pathname;
    const key = root.dataset.shopId ? 'sprint-shop-v2:' + root.dataset.shopId : legacyKey;
    const limit = id => Number(byId.get(id)?.dataset.limit || 0);
    function sanitize(items) {
      const result = Object.create(null);
      for (const [id,quantity] of Object.entries(items ?? {})) {
        if (limit(id) > 0 && Number.isInteger(quantity) && quantity > 0) {
          result[id] = Math.min(quantity,limit(id));
        }
      }
      return result;
    }
    try {
      const saved = JSON.parse(root.dataset.exportState ?? (localStorage.getItem(key) || localStorage.getItem(legacyKey)));
      if (saved && typeof saved === 'object') {
        order = {items:sanitize(saved.items),last:sanitize(saved.last),slot:saved.slot};
      }
    } catch {
      // The preview can have an opaque origin. Shopping still works in this document.
    }
    if ([...slot.options].some(option => option.value === order.slot)) slot.value = order.slot;

    function save() {
      order.slot = slot.value;
      if (root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('sprint-state',{detail:JSON.stringify(order)}));
        return;
      }
      try {
        localStorage.setItem(key, JSON.stringify(order));
      } catch {
        // The live basket remains available when browser storage is restricted.
      }
    }

    function filter() {
      const term = search.value.trim().toLocaleLowerCase();
      let matches = 0;
      for (const product of products) {
        product.hidden = (category !== 'all' && product.dataset.group !== category) ||
          !product.dataset.name.toLocaleLowerCase().includes(term);
        if (!product.hidden) matches++;
      }
      const message = root.querySelector('[data-no-results]');
      message.hidden = matches > 0 || root.querySelector('.sprint-grid').hidden;
      message.textContent = noResults;
    }

    function control(id, delta, label) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.change = id;
      button.dataset.delta = delta;
      button.textContent = delta > 0 ? '+' : '−';
      button.setAttribute('aria-label', label + ' ' + byId.get(id).dataset.name);
      button.disabled = delta > 0 && order.items[id] >= limit(id);
      return button;
    }

    function renderBasket() {
      const active = document.activeElement;
      const focusItem = basket.contains(active) && active.dataset.change;
      const focusDelta = focusItem && active.dataset.delta;
      let total = 0;
      let count = 0;
      const rows = Object.entries(order.items).map(([id,quantity]) => {
        const product = byId.get(id);
        const price = Number(product.dataset.price) * quantity;
        total += price;
        count += quantity;
        const row = document.createElement('li');
        const name = document.createElement('strong');
        name.textContent = product.dataset.name;
        const controls = document.createElement('div');
        const qty = document.createElement('span');
        qty.textContent = quantity;
        controls.append(control(id,-1,remove),qty,control(id,1,add));
        const lineTotal = document.createElement('span');
        lineTotal.textContent = money(price);
        row.append(name,controls,lineTotal);
        return row;
      });
      basket.replaceChildren(...rows);
      for (const selector of ['[data-total]','[data-mobile-total]']) root.querySelector(selector).textContent = money(total);
      root.querySelector('[data-count]').textContent = count;
      root.querySelector('[data-empty]').hidden = count > 0;
      root.querySelector('[data-empty]').textContent = empty;
      checkout.disabled = count === 0 || sending;
      repeat.hidden = !Object.keys(order.last).length;
      root.querySelector('[data-repeat-description]').hidden = !repeat.hidden;
      for (const product of products) {
        const addButton = product.querySelector('[data-add]');
        if (addButton) addButton.disabled = order.items[product.dataset.product] >= limit(product.dataset.product);
      }
      if (focusItem) {
        const controls = [...basket.querySelectorAll('[data-change]:enabled')];
        (controls.find(button => button.dataset.change === focusItem && button.dataset.delta === focusDelta) ||
          controls.find(button => button.dataset.change === focusItem) ||
          controls[0] || basketSection).focus({preventScroll:true});
      }
    }

    root.addEventListener('click',event => {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      const {category:nextCategory, add:addId, change, delta} = button.dataset;
      if (nextCategory) {
        category = nextCategory;
        for (const option of categories) option.setAttribute('aria-pressed',String(option === button));
        filter();
        return;
      }
      if (button.hasAttribute('data-view-basket')) {
        basketSection.focus();
        return;
      }
      const id = addId || change;
      if (byId.has(id)) {
        const quantity = Math.min(limit(id),(order.items[id] || 0) + (addId ? 1 : Number(delta)));
        if (quantity > 0) order.items[id] = quantity;
        else delete order.items[id];
        status.textContent = '';
      } else if (button === checkout && Object.keys(order.items).length) {
        if (orderForm) return;
        order.last = {...order.items};
        order.items = Object.create(null);
        status.textContent = confirmed + ' ' + slot.selectedOptions[0].textContent;
        status.tabIndex = -1;
        status.focus({preventScroll:true});
      } else if (button === repeat) {
        for (const [item,quantity] of Object.entries(order.last)) {
          order.items[item] = Math.min(limit(item),(order.items[item] || 0) + quantity);
        }
        status.textContent = repeated;
      } else return;
      save();
      renderBasket();
    });
    if (orderForm) orderForm.addEventListener('submit',event => {
      event.preventDefault();
      if (sending || !Object.keys(order.items).length || typeof window.baddyyLead !== 'function') return;
      const value = name => orderForm.elements[name] ? orderForm.elements[name].value.trim() : '';
      const items = {...order.items};
      let total = 0;
      const lines = Object.entries(items).map(([id,quantity]) => {
        const product = byId.get(id);
        const price = Number(product.dataset.price) * quantity;
        total += price;
        return product.dataset.name + ' × ' + quantity + ' · ' + money(price);
      });
      const when = slot.selectedOptions[0].textContent;
      sending = true;
      status.textContent = '';
      renderBasket();
      window.baddyyLead(orderForm,{name:value('name'),email:value('email'),phone:value('phone'),address:value('address'),postcode:value('postcode'),
        order:lines.concat(slot.closest('label').firstChild.textContent + ': ' + when).join('\n'),total:money(total),
        _raw:JSON.stringify({items,slot:slot.value,currency:'USD'})}).then(() => {
        order.last = items;
        order.items = Object.create(null);
        status.textContent = confirmed + ' ' + when;
        save();
      },() => {
        status.textContent = failed;
      }).then(() => {
        sending = false;
        renderBasket();
        status.tabIndex = -1;
        status.focus({preventScroll:true});
      });
    });
    search.addEventListener('input',filter);
    slot.addEventListener('change',save);
    renderBasket();
  }
});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();