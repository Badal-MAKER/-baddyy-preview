// Lead contract v1 for main-port templates: which <form> of a ported page sends which site.forms entry.
// The page keeps its own submit script; on an exported site the form gets data-lead attributes and hidden
// fields (ctx.lead), and the script sends through window.siteLead. The studio preview has no binding (demo flow).
import type { Form, RenderCtx } from '../../core';
import { escapeHtml, toHtml } from '../../core/render/vnode';
import type { Tx } from '../../core/templates/build';
import type { MainPortId } from './specs';

export interface MainPortForm {
  /** site.forms id. */
  id: string;
  /** Text that occurs only in the opening <form …> tag of this form (an id or data attribute). */
  match: string;
  build: (L: Tx) => Form;
  /**
   * Code changes for a bound page only ([exact original, replacement]; each original must occur exactly once, or any
   * number of times with 'all' for demo wording): the page script's live branch. Applied on exports, so the preview, the demo pages and an unbound export are unchanged.
   */
  live?: readonly (readonly [string, string] | readonly [string, string, 'all'])[];
}

const form = (id: string, match: string, submit: [string, string], success: [string, string], fields: (L: Tx) => Form['fields'], live?: MainPortForm['live']): MainPortForm => ({
  id, match, live, build: (L) => ({ id, endpoint: '', notifyEmail: '', submitLabel: L(...submit), successMessage: L(...success), fields: fields(L) }),
});

/** Medical engine: live texts (only while a text is still the demo default — an owner's own wording wins) and the siteLead branch of submit() (lumin-dental, medcore-tech, solis-med share it). */
const MEDICAL_LIVE: MainPortForm['live'] = [
  [
    "const C=k=>str('copy.'+k),",
    `const LIVE_COPY={"submit":["Send appointment request","Отправить заявку на приём","Confirm demo request","Подтвердить демо-заявку"],"consent":["I agree to be contacted about this request.","Я согласен на связь по этой заявке.","I understand this is a local demonstration.","Я понимаю, что это локальная демонстрация."],"time":["Preferred time","Желаемое время","Available demo time","Демонстрационное время"],"availability":["Preferred time · the clinic confirms the appointment","Желаемое время · клиника подтвердит запись","Example availability · not a live schedule","Пример доступности · не реальное расписание"],"success":["Your request has been sent. The clinic will contact you to confirm the appointment.","Заявка отправлена. Клиника свяжется с вами для подтверждения записи.","Your demo request is ready. Nothing was sent and no appointment was reserved.","Демо-заявка сформирована. Данные не отправлены, реальная запись не создана."],"generate":["Request a proposal","Запросить коммерческое предложение","Generate demo proposal","Сформировать демо-КП"],"quoteSuccess":["Your request has been sent. We will reply with a proposal by email.","Запрос отправлен. Коммерческое предложение пришлём на email.","Demo proposal generated locally. No order, payment or message was sent.","Демонстрационное КП сформировано локально. Заказ, оплата и отправка не выполнялись."],"sendError":["Your request was not sent. Check your connection and retry.","Заявка не отправлена. Проверьте подключение и повторите."]};const LIVE=k=>{const v=LIVE_COPY[k],i=state.lang==='ru'?1:0;return v&&(v.length===2||str('copy.'+k)===v[2+i])?v[i]:null;};const C=k=>LIVE(k)??str('copy.'+k),`,
  ],
  ["T=(k,tag='span')=>E('copy.'+k,tag),", "T=(k,tag='span')=>{const l=LIVE(k);return l!=null?`<${tag}>${esc(l)}</${tag}>`:E('copy.'+k,tag);},"],
  ['<p class="spaced">DEMO-RFQ · ', '<p class="spaced">RFQ · '],
  [
    "state.feedback='';state.success=true;if(form.dataset.form==='booking')refreshBooking();else $('#quote-confirmation').innerHTML=proposal();}",
    "state.feedback='';const done=()=>{state.success=true;if(form.dataset.form==='booking')refreshBooking();else $('#quote-confirmation').innerHTML=proposal();};" +
      "if(!form.dataset.lead||typeof window.siteLead!=='function'){done();return;}const btn=form.querySelector('button[type=submit]');if(btn.disabled)return;btn.disabled=true;" +
      "const f=state.form,id=cfg.kind==='dental'?state.procedure:state.selected;" +
      "const fields=form.dataset.form==='booking'?{service:str('items.'+id+'.name'),clinician:cfg.doctors&&state.doctor?str('doctors.'+state.doctor+'.name'):'',date:state.date,time:state.time,estimate:money(bookingCost()),name:f.name||'',phone:f.phone||'',email:f.email||'',notes:f.notes||'',consent:f.consent?'yes':''}" +
      ":{company:f.company||'',name:f.name||'',email:f.email||'',items:state.cart.map(x=>(cfg.items[x.id].sku||x.id)+' · '+x.qty+' × '+str('items.'+x.id+'.name')).join('\\n'),total:money(quoteTotal()),consent:f.consent?'yes':''};" +
      "window.siteLead(form,fields).then(()=>{btn.disabled=false;done();},()=>{btn.disabled=false;form.querySelector('.feedback').textContent=C('sendError');});}",
  ],
];

/** Medical engine (lumin-dental, solis-med): appointment request; the page script renders the form (page and dialog). */
const appointment = (id: string) => form(id, 'data-form="booking"', ['Send appointment request', 'Отправить заявку на приём'], ['Your request has been sent. The clinic will contact you to confirm the appointment.', 'Заявка отправлена. Клиника свяжется с вами для подтверждения записи.'], (L) => [
  { name: 'service', type: 'text', label: L('Service', 'Услуга'), required: true, maxLength: 160 },
  { name: 'clinician', type: 'text', label: L('Clinician', 'Специалист'), required: false, maxLength: 160 },
  { name: 'date', type: 'date', label: L('Preferred date', 'Желаемая дата'), required: true, maxLength: 10 },
  { name: 'time', type: 'text', label: L('Preferred time', 'Желаемое время'), required: true, maxLength: 5 },
  { name: 'estimate', type: 'text', label: L('Estimate', 'Примерная стоимость'), required: false, maxLength: 40 },
  { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 100 },
  { name: 'phone', type: 'tel', label: L('Phone', 'Телефон'), required: true, maxLength: 25 },
  { name: 'email', type: 'email', label: L('Email', 'Email'), required: false, maxLength: 200 },
  { name: 'notes', type: 'textarea', label: L('Notes', 'Комментарий'), required: false, maxLength: 250 },
  { name: 'consent', type: 'checkbox', label: L('Consent to be contacted', 'Согласие на связь'), required: true, maxLength: 10 },
], MEDICAL_LIVE);

/** Medical engine (medcore-tech, equipment): request for a proposal on the specification. */
const proposal = (id: string) => form(id, 'data-form="quote"', ['Request a proposal', 'Запросить коммерческое предложение'], ['Your request has been sent. We will reply with a proposal by email.', 'Запрос отправлен. Коммерческое предложение пришлём на email.'], (L) => [
  { name: 'company', type: 'text', label: L('Company', 'Компания'), required: true, maxLength: 160 },
  { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 100 },
  { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 200 },
  { name: 'items', type: 'textarea', label: L('Specification', 'Спецификация'), required: true, maxLength: 4000 },
  { name: 'total', type: 'text', label: L('Estimated total', 'Ориентировочная сумма'), required: false, maxLength: 40 },
  { name: 'consent', type: 'checkbox', label: L('Consent to be contacted', 'Согласие на связь'), required: true, maxLength: 10 },
], MEDICAL_LIVE);

/** Estates engine (aura-skyline, solaris-riviera): viewing request from the booking page. */
const viewing = (id: string) => form(id, 'id="booking-form"', ['Send viewing request', 'Отправить заявку на просмотр'], ['Your viewing request has been sent.', 'Заявка на просмотр отправлена.'], (L) => [
  { name: 'lot', type: 'text', label: L('Residence code', 'Код объекта'), required: true, maxLength: 60 },
  { name: 'residence', type: 'text', label: L('Residence', 'Объект'), required: false, maxLength: 160 },
  { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 100 },
  { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 200 },
  { name: 'date', type: 'date', label: L('Viewing date', 'Дата просмотра'), required: true, maxLength: 10 },
  { name: 'format', type: 'text', label: L('Format', 'Формат'), required: false, maxLength: 60 },
  { name: 'consent', type: 'checkbox', label: L('Consent to be contacted', 'Согласие на связь'), required: true, maxLength: 10 },
]);

/** chroma-live: newsletter. */
const CHROMA_LIVE: MainPortForm['live'] = [
  ["if(ok){$('#newsletter-email').value='';toast(state.lang==='ru'?'Подписка оформлена':'Subscribed')}", "if(ok){var lf=$('#newsletter-form'),lb=lf.querySelector('button[type=submit]');if(lb.disabled)return;lb.disabled=true;window.siteLead(lf,{email:email}).then(function(){lb.disabled=false;$('#newsletter-email').value='';toast(state.lang==='ru'?'Подписка оформлена':'Subscribed')},function(){lb.disabled=false;toast(state.lang==='ru'?'Подписка не оформлена. Повторите попытку.':'Not subscribed. Please retry.')})}"],
];

/** nova-pulse-landing: project brief (goal chips, name, email, details); the launch bag becomes a package request sent through the brief. */
const NOVA_LIVE: MainPortForm['live'] = [
  ["const msg = root.querySelector('#np-checkout-msg');\n        const orderId = 'NP-' + Math.floor(1000 + Math.random() * 9000);\n        msg.style.display = 'block';\n        msg.textContent = state.lang === 'en'\n          ? `Demo order ${orderId} confirmed! No real charge made.`\n          : `Демо-заказ ${orderId} оформлен! Оплата не списывалась.`;\n        state.cart = [];\n        renderCart();", "const msg = root.querySelector('#np-checkout-msg'), en = state.lang === 'en';\n        // Published site: the bag becomes a package request — the brief form sends it with the visitor's contacts.\n        const lines = [...root.querySelectorAll('#np-cart-items > *')].map((row) => row.innerText.replace(/\\s+/g, ' ').trim()).filter(Boolean);\n        const total = root.querySelector('#np-cart-total').textContent.trim();\n        cartDrawer.classList.remove('is-open');\n        navigate('#/contact');\n        const details = root.querySelector('#np-input-msg');\n        details.value = (en ? 'Package request:\\n' : 'Запрос пакета:\\n') + lines.join('\\n') + '\\n' + (en ? 'Total: ' : 'Итого: ') + total;\n        msg.style.display = 'block';\n        msg.textContent = en ? 'Add your contact details in the brief to send the request.' : 'Укажите контакты в брифе, чтобы отправить запрос.';\n        root.querySelector('#np-input-name').focus();"],
  ['Complete Demo Order', 'Request this package', 'all'],
  ['Оформить демо-заказ', 'Запросить пакет', 'all'],
  ["        if (okName && okEmail && okMsg) {\n          const box = root.querySelector('#np-brief-success');\n          const ticket = 'BRF-' + Math.floor(10000 + Math.random() * 89999);\n          box.style.display = 'block';\n          box.textContent = state.lang === 'en'\n            ? `Demo Brief #${ticket} received! We'll never transmit data externally.`\n            : `Демо-бриф #${ticket} принят! Данные проверены локально.`;\n          e.target.reset();\n        }", "        if (okName && okEmail && okMsg) {\n          const box = root.querySelector('#np-brief-success'), form = e.target, btn = form.querySelector('button[type=submit]');\n          if (btn.disabled) return;\n          btn.disabled = true;\n          const goal = [...root.querySelectorAll('#np-goal-chips .np-chip.is-selected')].map((c) => c.dataset.chip).join(', ');\n          window.siteLead(form, { goal, name: nameEl.value.trim(), email: emailEl.value.trim(), message: msgEl.value.trim() }).then(() => {\n            box.style.display = 'block';\n            box.textContent = state.lang === 'en' ? 'Brief sent. We will reply to your email.' : 'Бриф отправлен. Ответим на ваш email.';\n            form.reset();\n          }, () => {\n            box.style.display = 'block';\n            box.textContent = state.lang === 'en' ? 'Your brief was not sent. Please retry.' : 'Бриф не отправлен. Повторите попытку.';\n          }).then(() => { btn.disabled = false; });\n        }"],
  ["Send Demo Brief", "Send Brief", "all"],
  ["Отправить демо-бриф", "Отправить бриф", "all"],
];

/** prism-flow: request for a product demo; the module stack is added to that request instead of a simulated activation. */
const PRISM_LIVE: MainPortForm['live'] = [
  ["var box=document.createElement('div');box.className='pf-alert pf-alert-ok';box.dataset.pfMessage='ok_checkout';box.textContent=t('ok_checkout');msg.appendChild(box);state.cart=[];renderCart();});", "var ru=state.lang==='ru',lines=[].slice.call(root.querySelectorAll('#pf-cart-items > *')).map(function(r){return r.innerText.replace(/\\s+/g,' ').trim();}).filter(Boolean),notes=root.querySelector('#pf-in-notes');/* Published site: the stack becomes part of the demo request (contact form). */notes.value=(ru?'Стек: ':'Stack: ')+lines.join('; ')+' · '+(ru?'Итого в месяц: ':'Monthly total: ')+root.querySelector('#pf-total').textContent.trim();var box=document.createElement('div');box.className='pf-alert pf-alert-ok';box.textContent=ru?'Стек добавлен в заявку. Укажите контакты, чтобы отправить её.':'Stack added to your request. Add your contact details to send it.';msg.appendChild(box);navigate('#/contact');root.querySelector('#pf-in-name').focus();});"],
  ['Simulate Stack Activation', 'Request this stack', 'all'],
  ['Симулировать активацию', 'Запросить этот стек', 'all'],
  ["}else{div.className='pf-alert pf-alert-ok';div.dataset.pfMessage='ok_form';div.textContent=t('ok_form');demoForm.reset();}fb.appendChild(div);});", "}else{var pb=demoForm.querySelector('button[type=\"submit\"]'),ru=state.lang==='ru';if(pb.disabled)return;pb.disabled=true;window.siteLead(demoForm,{name:nm,email:em,notes:(root.querySelector('#pf-in-notes').value||'').trim()}).then(function(){div.className='pf-alert pf-alert-ok';div.textContent=ru?'Заявка отправлена. Мы свяжемся с вами по email.':'Request sent. We will contact you by email.';demoForm.reset();},function(){div.className='pf-alert pf-alert-err';div.textContent=ru?'Заявка не отправлена. Повторите попытку.':'Your request was not sent. Please retry.';}).then(function(){pb.disabled=false;fb.appendChild(div);});return;}fb.appendChild(div);});"],
];

/** forma-atelier: newsletter, contact and checkout (order request without online payment). */
const FORMA_LIVE: MainPortForm['live'] = [
  ['Demonstration template · No real orders', 'Orders are confirmed by email', 'all'],
  ['Демонстрационный шаблон · Заказы не отправляются', 'Заказы подтверждаются по email', 'all'],
  ['Complete the demo order', 'Complete your order', 'all'],
  ['Завершите демо-заказ', 'Оформление заказа', 'all'],
  ['Demo checkout', 'Checkout', 'all'],
  ['Демо-оформление', 'Оформление заказа', 'all'],
  ['No payment or data transmission. Demonstration only.', 'No online payment. We will confirm your order by email.', 'all'],
  ['Без оплаты и передачи данных. Только демонстрация.', 'Без онлайн-оплаты. Подтвердим заказ по email.', 'all'],
  ["${L('A complete local demonstration. No payment is requested and no personal data is sent.','Полная локальная демонстрация. Оплата не запрашивается, личные данные не отправляются.')}", "${L('No payment is taken online. We will confirm your order and delivery by email.','Онлайн-оплата не требуется. Мы подтвердим заказ и доставку по email.')}"],
  ["${L('Confirm demo order','Подтвердить демо-заказ')}", "${L('Send order','Отправить заказ')}"],
  ["${L('Send demo request','Отправить демо-запрос')}", "${L('Send request','Отправить запрос')}"],
  ["${L('Nothing is transmitted. This form validates and confirms locally.','Данные не передаются. Форма проверяет и подтверждает запрос локально.')}", "${L('We will reply to the email you provide.','Ответим на указанный email.')}"],
  ["err.textContent='';form.innerHTML=`<div class=\"fa-form-success\">${L('You are on the list. Locally, beautifully, privately.','Вы в списке. Локально, красиво и конфиденциально.')}</div>`;return}", "err.textContent='';const nb=form.querySelector('button[type=submit]');if(nb.disabled)return;nb.disabled=true;window.siteLead(form,{email}).then(()=>{form.innerHTML=`<div class=\"fa-form-success\">${L('You are on the list.','Вы в списке.')}</div>`},()=>{nb.disabled=false;err.textContent=L('Not sent. Please retry.','Не отправлено. Повторите попытку.')});return}"],
  ["if(!ok)return;form.hidden=true;const success=$('[data-contact-success]');success.hidden=false;success.textContent=L(`Thank you, ${d.get('name')}. Your demo request is confirmed on this device. No data was sent.`,`Спасибо, ${d.get('name')}. Демо-запрос подтверждён на этом устройстве. Данные не отправлялись.`);success.focus();return}", "if(!ok)return;const cb=form.querySelector('button[type=submit]');if(cb.disabled)return;cb.disabled=true;window.siteLead(form,{name:String(d.get('name')).trim(),email:String(d.get('email')).trim(),topic:String(d.get('topic')||''),message:String(d.get('message')).trim()}).then(()=>{form.hidden=true;const success=$('[data-contact-success]');success.hidden=false;success.textContent=L(`Thank you, ${d.get('name')}. Your request has been sent — we will reply by email.`,`Спасибо, ${d.get('name')}. Запрос отправлен — ответим по email.`);success.focus()},()=>{cb.disabled=false;setError(form,'message',L('Your request was not sent. Please retry.','Запрос не отправлен. Повторите попытку.'))});return}"],
  ["if(!ok)return;cart=[];saveCart();$('[data-checkout-content]').innerHTML=`<div class=\"fa-form-success\"><h3 style=\"font:30px var(--display);margin-bottom:12px\">${L('Demo order confirmed','Демо-заказ подтверждён')}</h3><p>${L('Nothing was charged or transmitted. Your selection is now cleared. Thank you for exploring FORMA.','Оплата и передача данных не выполнялись. Корзина очищена. Спасибо, что исследовали FORMA.')}</p><button class=\"fa-button fa-button--dark\" style=\"margin-top:20px\" type=\"button\" data-action=\"close-overlays\">${L('Return to the atelier','Вернуться в ателье')}</button></div>`}", "if(!ok)return;const ob=form.querySelector('button[type=submit]');if(ob.disabled)return;ob.disabled=true;const items=cart.map(x=>{const p=products.find(q=>q.id===x.id);return p.name[lang]+' × '+x.qty+' · '+L('Finish','Отделка')+' '+(x.finish+1)+' · '+money(p.price*x.qty)}).join('\\n'),total=money(cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0));window.siteLead(form,{name:String(d.get('name')).trim(),email:String(d.get('email')).trim(),address:String(d.get('address')).trim(),items,total}).then(()=>{cart=[];saveCart();$('[data-checkout-content]').innerHTML=`<div class=\"fa-form-success\"><h3 style=\"font:30px var(--display);margin-bottom:12px\">${L('Order sent','Заказ отправлен')}</h3><p>${L('We will confirm availability, delivery and payment by email. Your selection is now cleared.','Мы подтвердим наличие, доставку и оплату по email. Корзина очищена.')}</p><button class=\"fa-button fa-button--dark\" style=\"margin-top:20px\" type=\"button\" data-action=\"close-overlays\">${L('Return to the atelier','Вернуться в ателье')}</button></div>`},()=>{ob.disabled=false;setError(form,'address',L('Your order was not sent. Please retry.','Заказ не отправлен. Повторите попытку.'))})}"],
];

const email = (id: string, match: string, live?: MainPortForm['live']) => form(id, match, ['Subscribe', 'Подписаться'], ['You are subscribed.', 'Вы подписаны.'], (L) => [
  { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 200 },
], live);

export const MAIN_PORT_FORMS: Partial<Record<MainPortId, readonly MainPortForm[]>> = {
  'valmont-palace': [
    form('valmont-booking', 'id="bookForm"', ['Request reservation', 'Запросить бронирование'], ['Your request has been sent.', 'Заявка отправлена.'], (L) => [
      { name: 'selection', type: 'text', label: L('Selection', 'Выбор'), required: false, maxLength: 160 },
      { name: 'name', type: 'text', label: L('Full name', 'Имя и фамилия'), required: true, maxLength: 120 },
      { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 160 },
      { name: 'arrival', type: 'date', label: L('Arrival', 'Заезд'), required: false, maxLength: 10 },
      { name: 'nights', type: 'text', label: L('Nights', 'Ночей'), required: false, maxLength: 3 },
      { name: 'complimentary', type: 'text', label: L('Complimentary nights', 'Ночей в подарок'), required: false, maxLength: 2 },
      { name: 'guests', type: 'text', label: L('Guests', 'Гостей'), required: false, maxLength: 20 },
    ]),
    form('valmont-newsletter', 'id="newsForm"', ['Subscribe', 'Подписаться'], ['Your request has been sent.', 'Заявка отправлена.'], (L) => [
      { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 160 },
    ]),
  ],  'aura-skyline': [
    // The booking page is rendered by the page script: the binding is added to the <form> of its template literal.
    viewing('aura-viewing'),
  ],
  'chroma-live': [email('chroma-newsletter', 'id="newsletter-form"', CHROMA_LIVE)],
  'nova-pulse-landing': [
    form('nova-brief', 'id="np-brief-form"', ['Send brief', 'Отправить бриф'], ['Brief sent. We will reply to your email.', 'Бриф отправлен. Ответим на ваш email.'], (L) => [
      { name: 'goal', type: 'text', label: L('Project focus', 'Фокус проекта'), required: false, maxLength: 200 },
      { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 100 },
      { name: 'email', type: 'email', label: L('Work email', 'Рабочий email'), required: true, maxLength: 200 },
      { name: 'message', type: 'textarea', label: L('Project details', 'О проекте'), required: true, maxLength: 4000 },
    ], NOVA_LIVE),
  ],
  'prism-flow': [
    form('prism-demo', 'id="pf-demo-form"', ['Submit demo request', 'Отправить демо-запрос'], ['Request sent. We will contact you by email.', 'Заявка отправлена. Мы свяжемся с вами по email.'], (L) => [
      { name: 'name', type: 'text', label: L('Full name', 'Имя и фамилия'), required: true, maxLength: 100 },
      { name: 'email', type: 'email', label: L('Work email', 'Рабочий email'), required: true, maxLength: 200 },
      { name: 'notes', type: 'textarea', label: L('Workflow goals', 'Цели'), required: false, maxLength: 2000 },
    ], PRISM_LIVE),
  ],
  'forma-atelier': [
    form('forma-order', 'data-checkout-form', ['Send order', 'Отправить заказ'], ['Order sent. We will confirm by email.', 'Заказ отправлен. Подтвердим по email.'], (L) => [
      { name: 'name', type: 'text', label: L('Full name', 'Имя и фамилия'), required: true, maxLength: 120 },
      { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 200 },
      { name: 'address', type: 'text', label: L('Delivery address', 'Адрес доставки'), required: true, maxLength: 300 },
      { name: 'items', type: 'textarea', label: L('Order', 'Заказ'), required: true, maxLength: 4000 },
      { name: 'total', type: 'text', label: L('Total', 'Итого'), required: false, maxLength: 40 },
    ], FORMA_LIVE),
    form('forma-contact', 'data-contact-form', ['Send request', 'Отправить запрос'], ['Your request has been sent.', 'Запрос отправлен.'], (L) => [
      { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
      { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 200 },
      { name: 'topic', type: 'text', label: L('Interested in', 'Интересует'), required: false, maxLength: 120 },
      { name: 'message', type: 'textarea', label: L('Message', 'Сообщение'), required: true, maxLength: 4000 },
    ]),
    email('forma-newsletter', 'class="fa-newsletter-form"'),
  ],
  'lumin-dental': [appointment('lumin-booking')],
  'medcore-tech': [proposal('medcore-quote')],
  'solis-med': [appointment('solis-booking')],
  'solaris-riviera': [
    // The booking page is rendered by the page script: the binding is added to the <form> of its template literal.
    viewing('solaris-viewing'),
  ],
};

/** site.forms of a main-port template. */
export const mainPortForms = (id: MainPortId, L: Tx): Form[] => (MAIN_PORT_FORMS[id] ?? []).map((f) => f.build(L));


/** Adds the Lead binding to every mapped form of the page; returns the body unchanged when nothing is bound (preview). */
export function bindMainPortForms(id: MainPortId, body: string, ctx: RenderCtx): { body: string; bound: boolean } {
  const specs = MAIN_PORT_FORMS[id];
  if (!specs?.length) return { body, bound: false };
  let bound = false;
  const out = body.replace(/<form\b([^>]*)>/gi, (tag, attrs: string) => {
    const spec = specs.find((s) => attrs.includes(s.match));
    if (!spec) return tag;
    const lead = ctx.lead(spec.id);
    if (!lead) return tag;
    bound = true;
    return `<form${attrs}${Object.entries(lead.attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('')}>${toHtml(lead.hidden)}`;
  });
  if (!bound) return { body, bound };
  let live = out;
  for (const spec of specs) {
    for (const [from, to, mode] of spec.live ?? []) {
      // 'all': demo wording that an owner may already have replaced (any number of occurrences, none included)
      if (mode === 'all') { live = live.split(from).join(to); continue; }
      if (live.split(from).length !== 2) throw new Error(`${id}: live patch for ${spec.id} must match exactly once`);
      live = live.replace(from, () => to);
    }
  }
  return { body: live, bound };
}
