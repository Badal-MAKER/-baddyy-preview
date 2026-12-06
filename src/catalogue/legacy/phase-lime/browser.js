export function runStudio() {
  for (const root of document.querySelectorAll('[data-phase-lime]:not([data-ready])')) {
    root.dataset.ready = 'true';
    // Section lang follows the page locale: Russian or English messages.
    const ru = (root.lang || 'ru').startsWith('ru');
    const T = (r,e) => ru ? r : e;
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
  if (form.dataset.lead && typeof window.siteLead === 'function') {
    const button = event.currentTarget;
    if (button.disabled) return;
    button.disabled = true;
    result.textContent = T('Отправляем регистрацию…','Sending your registration…');
    window.siteLead(form,{session:choices.value,email:form.querySelector('input[type=email]').value.trim()})
      .then(() => { result.textContent = T('Регистрация отправлена: ','Registration sent: ') + choices.value + T('. Мы свяжемся с вами по электронной почте.','. We will contact you by email.'); },
        () => { result.textContent = T('Регистрация не отправлена. Попробуйте ещё раз.','Registration not sent. Please try again.'); })
      .then(() => { button.disabled = false; });
    return;
  }
  result.textContent = T('Демо-регистрация подтверждена: ','Sample registration confirmed: ') + choices.value + T('. Письмо не отправлено.','. No email was sent.');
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
const rub = new Intl.NumberFormat(ru ? 'ru-RU' : 'en-GB',{style:'currency',currency:'RUB',maximumFractionDigits:0});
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
    title.textContent = size+T(' мл × ',' ml × ')+product.quantity+' · '+rub.format(product.price * product.quantity);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = T('Убрать одну','Remove one');
    remove.setAttribute('aria-label',T('Убрать одну сыворотку '+size+' мл','Remove one '+size+' ml serum'));
    remove.addEventListener('click', () => {
      product.quantity--;
      const row = Array.from(items.children).indexOf(line);
      updateBag();
      (items.children[row]?.querySelector('button') || items.lastElementChild?.querySelector('button') ||
        root.querySelector('#volume')).focus();
      root.querySelector('#shop-status').textContent = T('Корзина обновлена.','Bag updated.');
    });
    line.append(title,remove);
    items.append(line);
  }
  root.querySelector('#bag-empty').hidden = units > 0;
  root.querySelector('#total').value = rub.format(sum);
  // The published markup has no #bag-link (the header link belongs to the page): update it only if present.
  const bagLink = root.querySelector('#bag-link');
  if (bagLink) bagLink.textContent = T('Корзина (','Bag (')+units+')';
  if (order) order.querySelector('[data-send]').disabled = units === 0 || sending;
}
if (order) order.addEventListener('submit', event => {
  event.preventDefault();
  if (sending || typeof window.siteLead !== 'function') return;
  const lines = [];
  const chosen = {};
  let sum = 0;
  for (const [size, product] of products) {
    if (!product.quantity) continue;
    sum += product.price * product.quantity;
    chosen[size] = product.quantity;
    lines.push(T('Сыворотка «Лайм и овёс» ','Lime & Oat Serum ')+size+T(' мл × ',' ml × ')+product.quantity+' · '+rub.format(product.price * product.quantity));
  }
  if (!lines.length) return;
  const value = name => order.elements[name] ? order.elements[name].value.trim() : '';
  const status = order.querySelector('#order-status');
  sending = true;
  updateBag();
  status.textContent = T('Отправляем заказ…','Sending your order…');
  window.siteLead(order,{name:value('name'),email:value('email'),phone:value('phone'),address:value('address'),postcode:value('postcode'),
    order:lines.join('\n'),total:rub.format(sum),_raw:JSON.stringify({items:chosen,currency:'RUB'})}).then(() => {
    for (const product of products.values()) product.quantity = 0;
    status.textContent = T('Заказ отправлен. Наличие, доставку и оплату подтвердим по электронной почте.','Order sent. We will confirm stock, delivery and payment by email.');
  }, () => {
    status.textContent = T('Заказ не отправлен. Корзина сохранена — попробуйте ещё раз.','Order not sent. Your bag is kept — please try again.');
  }).then(() => {
    sending = false;
    updateBag();
    status.focus();
  });
});
volume.addEventListener('change', () => { price.value = rub.format(products.get(volume.value).price); });
// Prices in the page language's number format.
price.value = rub.format(products.get(volume.value).price);
if (!ru) root.querySelector('#total').value = rub.format(0);
root.querySelector('#product button').addEventListener('click', event => {
  event.preventDefault();
  if (!event.currentTarget.form.reportValidity()) return;
  products.get(volume.value).quantity++;
  updateBag();
  root.querySelector('#shop-status').textContent = T('Сыворотка '+volume.value+' мл добавлена.','Serum '+volume.value+' ml added.');
});

}
  }
}
