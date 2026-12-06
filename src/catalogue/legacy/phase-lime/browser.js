export function runStudio() {
  for (const root of document.querySelectorAll('[data-phase-lime]:not([data-ready])')) {
    root.dataset.ready = 'true';
    const navigation = event => {
      const href = event.target.closest('a')?.getAttribute('href');
      if (!href || !/^#[a-z][a-z0-9-]*$/i.test(href) || !root.querySelector(href)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      location.hash = href;
    };
    document.addEventListener('click',navigation,true);
    if (root.classList.contains('studio-phase-shift')) {
const dayButtons = root.querySelectorAll('[data-day]');
const sessions = root.querySelectorAll('[data-sessions]');
const choices = root.querySelector('#chosen');
const result = root.querySelector('#result');
for (const button of dayButtons) {
  button.addEventListener('click', () => {
    for (const day of dayButtons) day.setAttribute('aria-pressed', String(day === button));
    for (const panel of sessions) panel.hidden = panel.dataset.sessions !== button.dataset.day;
  });
}
for (const button of root.querySelectorAll('[data-book]')) {
  const label = button.dataset.book;
  choices.add(new Option(label,label));
  button.addEventListener('click', () => {
    choices.value = label;
    result.textContent = '';
    choices.focus();
  });
}
root.querySelector('#register button').addEventListener('click', event => {
  event.preventDefault();
  const form = event.currentTarget.form;
  if (!form.reportValidity()) return;
  if (form.dataset.lead && typeof window.baddyyLead === 'function') {
    const button = event.currentTarget;
    if (button.disabled) return;
    button.disabled = true;
    result.textContent = 'Отправляем регистрацию…';
    window.baddyyLead(form,{session:choices.value,email:form.querySelector('input[type=email]').value.trim()})
      .then(() => { result.textContent = 'Регистрация отправлена: ' + choices.value + '. Мы свяжемся с вами по электронной почте.'; },
        () => { result.textContent = 'Регистрация не отправлена. Попробуйте ещё раз.'; })
      .then(() => { button.disabled = false; });
    return;
  }
  result.textContent = 'Демо-регистрация подтверждена: ' + choices.value + '. Письмо не отправлено.';
});

}
if (root.classList.contains('studio-lime-current')) {
const volume = root.querySelector('#volume');
const price = root.querySelector('#price');
const items = root.querySelector('#items');
const products = new Map([
  ['15', {price:1400,quantity:0}],
  ['30', {price:2400,quantity:0}]
]);
const rub = new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0});
// Exported site: the bag form sends the order (lead contract v1); the preview keeps the demo bag.
const order = root.querySelector('#order[data-lead]');
let sending = false;
function updateBag() {
  let sum = 0;
  let units = 0;
  items.replaceChildren();
  for (const [size, product] of products) {
    if (!product.quantity) continue;
    sum += product.price * product.quantity;
    units += product.quantity;
    const line = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = size+' мл × '+product.quantity+' · '+rub.format(product.price * product.quantity);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Убрать одну';
    remove.setAttribute('aria-label','Убрать одну сыворотку '+size+' мл');
    remove.addEventListener('click', () => {
      product.quantity--;
      const row = Array.from(items.children).indexOf(line);
      updateBag();
      (items.children[row]?.querySelector('button') || items.lastElementChild?.querySelector('button') ||
        root.querySelector('#volume')).focus();
      root.querySelector('#shop-status').textContent = 'Корзина обновлена.';
    });
    line.append(title,remove);
    items.append(line);
  }
  root.querySelector('#bag-empty').hidden = units > 0;
  root.querySelector('#total').value = rub.format(sum);
  // The published markup has no #bag-link (the header link belongs to the page): update it only if present.
  const bagLink = root.querySelector('#bag-link');
  if (bagLink) bagLink.textContent = 'Корзина ('+units+')';
  if (order) order.querySelector('[data-send]').disabled = units === 0 || sending;
}
if (order) order.addEventListener('submit', event => {
  event.preventDefault();
  if (sending || typeof window.baddyyLead !== 'function') return;
  const lines = [];
  const chosen = {};
  let sum = 0;
  for (const [size, product] of products) {
    if (!product.quantity) continue;
    sum += product.price * product.quantity;
    chosen[size] = product.quantity;
    lines.push('Сыворотка «Лайм и овёс» '+size+' мл × '+product.quantity+' · '+rub.format(product.price * product.quantity));
  }
  if (!lines.length) return;
  const value = name => order.elements[name] ? order.elements[name].value.trim() : '';
  const status = order.querySelector('#order-status');
  sending = true;
  updateBag();
  status.textContent = 'Отправляем заказ…';
  window.baddyyLead(order,{name:value('name'),email:value('email'),phone:value('phone'),address:value('address'),postcode:value('postcode'),
    order:lines.join('\n'),total:rub.format(sum),_raw:JSON.stringify({items:chosen,currency:'RUB'})}).then(() => {
    for (const product of products.values()) product.quantity = 0;
    status.textContent = 'Заказ отправлен. Наличие, доставку и оплату подтвердим по электронной почте.';
  }, () => {
    status.textContent = 'Заказ не отправлен. Корзина сохранена — попробуйте ещё раз.';
  }).then(() => {
    sending = false;
    updateBag();
    status.focus();
  });
});
volume.addEventListener('change', () => { price.value = rub.format(products.get(volume.value).price); });
root.querySelector('#product button').addEventListener('click', event => {
  event.preventDefault();
  if (!event.currentTarget.form.reportValidity()) return;
  products.get(volume.value).quantity++;
  updateBag();
  root.querySelector('#shop-status').textContent = 'Сыворотка '+volume.value+' мл добавлена.';
});

}
  }
}
