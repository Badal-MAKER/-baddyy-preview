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
}

const form = (id: string, match: string, submit: [string, string], success: [string, string], fields: (L: Tx) => Form['fields']): MainPortForm => ({
  id, match, build: (L) => ({ id, endpoint: '', notifyEmail: '', submitLabel: L(...submit), successMessage: L(...success), fields: fields(L) }),
});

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
  return { body: out, bound };
}
