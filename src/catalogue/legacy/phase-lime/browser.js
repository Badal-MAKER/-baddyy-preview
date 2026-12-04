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
  if (!event.currentTarget.form.reportValidity()) return;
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
        root.querySelector('#bag-link')).focus();
      root.querySelector('#shop-status').textContent = 'Корзина обновлена.';
    });
    line.append(title,remove);
    items.append(line);
  }
  root.querySelector('#bag-empty').hidden = units > 0;
  root.querySelector('#total').value = rub.format(sum);
  root.querySelector('#bag-link').textContent = 'Корзина ('+units+')';
}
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
