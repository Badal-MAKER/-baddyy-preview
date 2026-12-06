/**
 * Compact builders for catalogue templates (English master + native Russian translation as pairs).
 * Every value ends up in ordinary registry props, so templates stay plain site.json.
 */
import type { Collection, Form, LText } from '../schema';
import { art, contactForm, postFields, productFields, type TemplateDecl, type Tx } from './build';

export type P = [string, string];
export type SectionDecl = TemplateDecl['pages'][number]['sections'][number];
export type PageDeclT = TemplateDecl['pages'][number];
type ArtKind = 'abstract' | 'product' | 'building' | 'food' | 'medical' | 'industry' | 'ui';

export const img = (L: Tx, kind: ArtKind, n: number, alt: P, priority = false) => ({ ...art(kind, n, L(...alt)), ...(priority ? { priority: true } : {}) });
export const link = (L: Tx, label: P, href: string) => ({ label: L(...label), href });

/** Inner-page hero: heading and optional eyebrow/subheading, no image or buttons. */
export const pageHero = (L: Tx, eyebrow: P | null, head: P, sub?: P, variant = 'centered'): SectionDecl =>
  ['hero', { variant, props: { eyebrow: eyebrow ? L(...eyebrow) : undefined, heading: L(...head), subheading: sub ? L(...sub) : undefined, image: undefined, primaryCta: undefined, secondaryCta: undefined } }];

export const page = (slug: string, title: P, description: P, sections: SectionDecl[]): PageDeclT => ({ slug, title, description, sections });

export const portrait = (L: Tx, n: number, name: P) => ({ src: `/assets/img/wb-portrait-${n}.svg`, alt: L(`Portrait of ${name[0]}`, `Портрет: ${name[1]}`), width: 400, height: 400 });
export const person = (L: Tx, n: number, name: P, role: P) => ({ name: L(...name), role: L(...role), photo: portrait(L, n, name) });
export const item = (L: Tx, icon: string, title: P, text: P) => ({ icon, title: L(...title), text: L(...text) });
export const service = (L: Tx, icon: string, title: P, text: P, href?: [P, string], image?: ReturnType<typeof img>) => ({ icon, title: L(...title), text: L(...text), ...(href ? { link: link(L, href[0], href[1]) } : {}), ...(image ? { image } : {}) });
export const qa = (L: Tx, q: P, a: P) => ({ q: L(...q), a: L(...a) });
export const quote = (L: Tx, q: P, author: P, role: P) => ({ quote: L(...q), author: L(...author), role: L(...role) });
export const stat = (L: Tx, value: string | P, label: P) => ({ value: typeof value === 'string' ? L(value) : L(...value), label: L(...label) });
export const step = (L: Tx, title: P, text: P, duration?: P) => ({ title: L(...title), text: L(...text), ...(duration ? { duration: L(...duration) } : {}) });
export const plan = (L: Tx, name: P, price: P, period: P, features: P, cta: [P, string], featured = false) =>
  ({ name: L(...name), price: L(...price), period: L(...period), features: L(...features), cta: link(L, cta[0], cta[1]), ...(featured ? { featured: true } : {}) });
export const shot = (L: Tx, kind: ArtKind, n: number, alt: P, caption?: P) => ({ image: img(L, kind, n, alt), caption: caption ? L(...caption) : L('', '') });
export const logo = (L: Tx, name: string) => ({ name: L(name, name) });

export const post = (L: Tx, slug: string, date: string, title: P, summary: P, n: number, body: P, category?: string, kind: ArtKind = 'abstract') => ({
  id: `it_${slug.replace(/-/g, '_')}`,
  slug,
  publishedAt: `${date}T09:00:00.000Z`,
  draft: false,
  data: { title: L(...title), summary: L(...summary), body: L(...body), image: art(kind, n, L(...title)), ...(category ? { category } : {}) },
});

export const product = (L: Tx, slug: string, title: P, summary: P, category: string, price: string, priceValue: number, kind: ArtKind, n: number, body?: P, currency = 'USD') => ({
  id: `it_${slug.replace(/-/g, '_')}`,
  slug,
  draft: false,
  data: { title: L(...title), summary: L(...summary), body: L(...(body ?? summary)), category, price, priceValue, currency, image: art(kind, n, L(...title)) },
});

export const postsCol = (L: Tx, id: string, label: P, items: ReturnType<typeof post>[], withCategory = false): Collection => ({
  id, label: L(...label), kind: 'posts',
  fields: withCategory ? [...postFields(L), { key: 'category', label: L('Category', 'Рубрика'), type: 'text', required: false, localized: false }] : postFields(L),
  items,
});
export const productsCol = (L: Tx, id: string, label: P, items: ReturnType<typeof product>[]): Collection => ({ id, label: L(...label), kind: 'products', fields: productFields(L), items });

/** Select options accepted by the server: English and Russian labels (the form validates submitted values). */
export const both = (pairs: P[]) => [...new Set(pairs.flat())];

export interface QuizStepDecl { field: string; question: P; options: [P, number][] }
export const quizSteps = (L: Tx, steps: QuizStepDecl[]) =>
  steps.map((s) => ({ field: s.field, question: L(...s.question), options: s.options.map(([label, price]) => ({ label: L(...label), price })) }));

/** Lead form for a quiz: one select per step (validated server-side) + contact fields + consent. */
export function quizForm(L: Tx, id: string, steps: QuizStepDecl[], submit: P, success: P, contact: Form['fields'] = []): Form {
  const base = contactForm(L);
  return {
    ...base,
    id,
    fields: [
      ...steps.map((s) => ({ name: s.field, type: 'select' as const, label: L(s.question[0].replace(/\?$/, ''), s.question[1].replace(/\?$/, '')), required: true, options: both(s.options.map(([o]) => o)), maxLength: 80 })),
      ...(contact.length ? contact : [
        { name: 'name', type: 'text' as const, label: L('Name', 'Имя'), required: true, maxLength: 120 },
        { name: 'email', type: 'email' as const, label: L('Email', 'Эл. почта'), required: true, maxLength: 200 },
        { name: 'phone', type: 'tel' as const, label: L('Phone', 'Телефон'), required: false, maxLength: 40 },
      ]),
      { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
    ],
    submitLabel: L(...submit),
    successMessage: L(...success),
  };
}

/** A form with custom fields; consent checkbox is always appended. */
export function formOf(L: Tx, id: string, fields: Form['fields'], submit: P, success: P): Form {
  return {
    ...contactForm(L),
    id,
    fields: [...fields, { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 }],
    submitLabel: L(...submit),
    successMessage: L(...success),
  };
}

export const field = {
  name: (L: Tx) => ({ name: 'name', type: 'text' as const, label: L('Name', 'Имя'), required: true, maxLength: 120 }),
  email: (L: Tx, required = true) => ({ name: 'email', type: 'email' as const, label: L('Email', 'Эл. почта'), required, maxLength: 200 }),
  phone: (L: Tx, required = false) => ({ name: 'phone', type: 'tel' as const, label: L('Phone', 'Телефон'), required, maxLength: 40 }),
  text: (L: Tx, name: string, label: P, required = false, maxLength = 160) => ({ name, type: 'text' as const, label: L(...label), required, maxLength }),
  message: (L: Tx, label: P = ['Message', 'Сообщение'], required = true) => ({ name: 'message', type: 'textarea' as const, label: L(...label), required, maxLength: 4000 }),
  /** Visible <select>: options are shown as-is in every language, so keep them language-neutral (dates, sizes, numbers). */
  select: (L: Tx, name: string, label: P, options: string[], required = false) => ({ name, type: 'select' as const, label: L(...label), required, options, maxLength: 80 }),
  /** Visible <select> with translated option text: `[value, [en, ru]]`; the submitted value is the stable `value`. */
  choice: (L: Tx, name: string, label: P, options: [string, P][], required = false) => ({ name, type: 'select' as const, label: L(...label), required,
    options: ['', ...options.map(([v]) => v)], optionLabels: Object.fromEntries(options.map(([v, p]) => [v, L(...p)])), maxLength: 80 }),
};

export const lt = (L: Tx, p: P): LText => L(...p);
