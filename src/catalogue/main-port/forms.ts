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
   * Code changes for a bound page only ([exact original, replacement]; each original must occur exactly once): the
   * page script's live branch. Applied on exports, so the preview, the demo pages and an unbound export are unchanged.
   */
  live?: readonly (readonly [string, string])[];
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

/** The form the template's own scripts send (TemplateInfo.lead), if any. */
export const mainPortLeadFormId = (id: MainPortId): string | undefined => MAIN_PORT_FORMS[id]?.[0]?.id;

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
    for (const [from, to] of spec.live ?? []) {
      if (live.split(from).length !== 2) throw new Error(`${id}: live patch for ${spec.id} must match exactly once`);
      live = live.replace(from, () => to);
    }
  }
  return { body: live, bound };
}
