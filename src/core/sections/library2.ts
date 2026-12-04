/**
 * Sections added for the extended niches: quiz calculator (landing), curriculum (online school),
 * schedule (events), links (link-in-bio) and search (media / knowledge base).
 * All work without JavaScript (progressive enhancement); site.js adds steps, filtering and search.
 */
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, raw, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, button, cardCls, downloadAttrs, has, heading, headingLevel, icon, image, isDarkBg, mutedCls, para, sectionIntro, shell } from './kit';
import { formAction } from './form-action';

type Renderer = (s: Section, ctx: RenderCtx) => VNode;

const INPUT = 'min-h-11 w-full rounded-(--wb-radius) border border-black/15 bg-background px-3 py-2 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';

/** Multi-step quiz with live estimate. Submits to the same secured form pipeline as `contact`. */
export const quiz: Renderer = (s, ctx) => {
  const formId = typeof s.props.form === 'string' ? s.props.form : 'quiz';
  const form = ctx.site.forms.find((f) => f.id === formId);
  const steps = asArr(s.props.steps);
  const currency = ctx.str(asL(s.props.currency)) || '$';
  const base = typeof s.props.basePrice === 'number' ? s.props.basePrice : 0;
  const stepFields = new Set(steps.map((st) => String(st.field ?? '')));
  const total = steps.length + 1;
  const progress = (i: number) => h('p', { class: cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s)) }, `${i + 1} / ${total}`);
  const nav = (i: number) => h('div', { class: 'mt-6 flex flex-wrap gap-3' },
    i > 0 ? h('button', { type: 'button', class: 'wb-quiz-prev inline-flex min-h-11 items-center rounded-(--wb-radius) px-5 py-2 font-semibold ring-1 ring-current' }, ctx.str(asL(s.props.backLabel)) || '←') : null,
    i < total - 1 ? h('button', { type: 'button', class: 'wb-quiz-next inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-5 py-2 font-semibold text-on-primary' }, ctx.str(asL(s.props.nextLabel)) || '→') : null);
  if (!form) return shell(s, ctx, h('p', { class: mutedCls(s) }, `Form "${formId}" not found`));
  const contactFields = form.fields.filter((f) => !stepFields.has(f.name));
  const wide = s.variant === 'wide';
  const split = s.variant === 'split';
  const optionGrid = wide ? 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4' : 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2';
  const formEl =
    h('form', {
      class: cx(cardCls(s), 'wb-form wb-quiz', split ? 'w-full' : wide ? 'w-full sm:p-10' : 'mx-auto max-w-3xl'),
      method: 'post', action: formAction(ctx, form.endpoint), novalidate: true,
      'data-wb-form': form.id, 'data-wb-quiz': 'true', 'data-wb-base': base, 'data-wb-currency': currency,
      'data-wb-csrf': ctx.target === 'next' ? 'fetch' : undefined,
      'data-wb-mailto': ctx.target === 'html' && !form.endpoint ? ctx.site.seo.organization.email || form.notifyEmail : undefined,
      'data-wb-success': ctx.str(form.successMessage) || 'Thank you!',
    },
      ctx.target === 'php' ? raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>">') : null,
      h('input', { type: 'hidden', name: '_form', value: form.id }),
      h('input', { type: 'hidden', name: '_ts', value: ctx.target === 'php' ? raw('<?= time() ?>') : '0' }),
      h('input', { type: 'hidden', name: 'estimate', value: '' }),
      h('div', { class: 'wb-hp', 'aria-hidden': 'true' }, h('label', { for: `${formId}-website` }, 'Website'), h('input', { id: `${formId}-website`, type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' })),
      steps.map((st, i) =>
        h('fieldset', { class: 'wb-quiz-step', 'data-step': i },
          progress(i),
          h('legend', { class: 'mt-2 font-heading text-xl font-semibold', ...ctx.field(s, `steps.${i}.question`) }, ctx.text(s, `steps.${i}.question`, asL(st.question))),
          h('div', { class: optionGrid },
            asArr(st.options).map((o, j) => {
              const label = ctx.str(asL(o.label));
              const id = `${formId}-${String(st.field)}-${j}`;
              return h('label', { class: 'flex min-h-11 cursor-pointer items-center gap-3 rounded-(--wb-radius) p-3 ring-1 ring-black/10 has-[:checked]:ring-2 has-[:checked]:ring-primary', for: id },
                h('input', { id, type: 'radio', name: String(st.field), value: label, required: j === 0 ? true : undefined, 'data-price': typeof o.price === 'number' ? o.price : 0, class: 'h-5 w-5 accent-primary' }),
                h('span', null, label));
            })),
          nav(i))),
      h('fieldset', { class: 'wb-quiz-step', 'data-step': steps.length },
        progress(steps.length),
        h('legend', { class: 'mt-2 font-heading text-xl font-semibold' }, ctx.str(asL(s.props.finalTitle)) || 'Contacts'),
        h('p', { class: 'wb-quiz-estimate mt-3 text-2xl font-bold', 'aria-live': 'polite' }, ''),
        h('div', { class: 'mt-4 grid gap-4' },
          contactFields.map((f) => {
            const id = `${formId}-${f.name}`;
            const label = ctx.str(f.label) + (f.required ? ' *' : '');
            if (f.type === 'checkbox') return h('div', { class: 'flex items-start gap-3' }, h('input', { id, name: f.name, type: 'checkbox', required: f.required || undefined, class: 'mt-1 h-5 w-5 accent-primary' }), h('label', { for: id, class: 'text-sm' }, label));
            const el = f.type === 'textarea'
              ? h('textarea', { id, name: f.name, rows: 4, required: f.required || undefined, maxlength: f.maxLength, class: INPUT })
              : h('input', { id, name: f.name, type: f.type === 'select' ? 'text' : f.type, required: f.required || undefined, maxlength: f.maxLength, autocomplete: f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : f.name === 'name' ? 'name' : undefined, class: INPUT });
            return h('div', { class: 'flex flex-col gap-1.5' }, h('label', { for: id, class: 'text-sm font-medium' }, label), el);
          })),
        h('div', { class: 'mt-6 flex flex-wrap gap-3' },
          h('button', { type: 'button', class: 'wb-quiz-prev inline-flex min-h-11 items-center rounded-(--wb-radius) px-5 py-2 font-semibold ring-1 ring-current' }, ctx.str(asL(s.props.backLabel)) || '←'),
          h('button', { type: 'submit', class: 'inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-2 font-semibold text-on-primary' }, ctx.str(form.submitLabel) || 'Send')),
        h('p', { class: 'wb-form-status mt-3 text-sm', role: 'status', 'aria-live': 'polite' })));
  if (split) {
    // Intro and the list of questions on the left, the live form on the right.
    return shell(s, ctx,
      h('div', { class: 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start' },
        h('div', { class: 'lg:sticky lg:top-24' },
          sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx, { eyebrow: true }),
          h('ol', { class: cx('space-y-3 text-sm', mutedCls(s)) },
            steps.map((st, i) => h('li', { class: 'flex items-start gap-3' },
              h('span', { class: cx('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
              h('span', { class: 'pt-1' }, ctx.str(asL(st.question))))))),
        formEl));
  }
  return shell(s, ctx, [sectionIntro(s, ctx, { eyebrow: true }), formEl]);
};

const lessonsOf = (ctx: RenderCtx, m: Record<string, unknown>) => ctx.str(asL(m.lessons)).split('\n').map((l) => l.trim()).filter(Boolean);
const moduleTitle = (s: Section, ctx: RenderCtx, m: Record<string, unknown>, i: number, cls: string) =>
  h('h3', { class: cls, ...ctx.field(s, `modules.${i}.title`) }, ctx.text(s, `modules.${i}.title`, asL(m.title)));
const moduleDuration = (s: Section, ctx: RenderCtx, m: Record<string, unknown>, i: number, cls: string) =>
  has(ctx, m.duration) ? h('p', { class: cls, ...ctx.field(s, `modules.${i}.duration`) }, ctx.text(s, `modules.${i}.duration`, asL(m.duration))) : null;

/** Course programme: numbered modules with duration and lessons (native <details>). */
export const curriculum: Renderer = (s, ctx) => {
  if (s.variant === 'timeline') {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('ol', { class: cx('relative mx-auto max-w-3xl space-y-10 border-l-2 pl-10', isDarkBg(s) ? 'border-white/30' : 'border-primary/30') },
        asArr(s.props.modules).map((m, i) =>
          h('li', { class: 'relative' },
            h('span', { class: cx('absolute -left-[3.6rem] flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
            moduleDuration(s, ctx, m, i, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
            moduleTitle(s, ctx, m, i, 'mt-1 font-heading text-xl font-semibold'),
            h('ul', { class: cx('mt-3 grid gap-1.5 text-sm sm:grid-cols-2', mutedCls(s)) }, lessonsOf(ctx, m).map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4 shrink-0 mt-0.5')), l)))))),
    ]);
  }
  if (s.variant === 'grid') {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('ol', { class: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3' },
        asArr(s.props.modules).map((m, i) => {
          const lessons = lessonsOf(ctx, m);
          return h('li', { class: cx(cardCls(s), 'flex flex-col') },
            h('div', { class: 'flex items-baseline justify-between gap-3' },
              h('span', { class: 'font-heading text-4xl font-bold text-primary tabular-nums', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
              moduleDuration(s, ctx, m, i, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s)))),
            moduleTitle(s, ctx, m, i, 'mt-4 font-heading text-lg font-semibold'),
            h('ul', { class: cx('mt-3 flex-1 space-y-1.5 border-t pt-3 text-sm', isDarkBg(s) ? 'border-white/20' : 'border-black/10', mutedCls(s)) }, lessons.map((l) => h('li', null, l))));
        })),
    ]);
  }
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: 'mx-auto grid max-w-4xl gap-4' },
      asArr(s.props.modules).map((m, i) => {
        const lessons = ctx.str(asL(m.lessons)).split('\n').map((l) => l.trim()).filter(Boolean);
        return h('li', { class: cardCls(s) },
          h('details', { class: 'group', open: i === 0 ? true : undefined },
            h('summary', { class: 'flex min-h-11 cursor-pointer list-none items-start justify-between gap-4' },
              h('span', { class: 'flex items-start gap-4' },
                h('span', { class: cx('flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
                h('span', null,
                  h('h3', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, `modules.${i}.title`) }, ctx.text(s, `modules.${i}.title`, asL(m.title))),
                  has(ctx, m.duration) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `modules.${i}.duration`, asL(m.duration))) : null)),
              h('span', { class: 'mt-2 transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
            lessons.length ? h('ul', { class: cx('mt-4 space-y-2 pl-14 text-sm', mutedCls(s)) }, lessons.map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4 shrink-0 mt-0.5')), l))) : null));
      })),
  ]);
};

/** Event schedule by day and hall; hall chips filter rows (site.js), every row stays readable without JS. */
export const schedule: Renderer = (s, ctx) => {
  const days = asArr(s.props.days);
  const rooms = [...new Set(days.flatMap((d) => asArr(d.sessions).map((x) => ctx.str(asL(x.room)))).filter(Boolean))];
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    asLink(s.props.booking)?.href ? h('div', { class: 'mb-8' }, button(s, ctx, 'booking')) : null,
    rooms.length > 1
      ? h('div', { class: 'wb-filter mb-8 flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.filterLabel)) || 'Hall' },
          h('button', { type: 'button', class: 'wb-chip min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', 'data-filter': '', 'aria-pressed': 'true' }, ctx.str(asL(s.props.allLabel)) || 'All'),
          rooms.map((r) => h('button', { type: 'button', class: 'wb-chip min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', 'data-filter': r, 'aria-pressed': 'false' }, r)))
      : null,
    h('div', { class: 'grid gap-10' },
      days.map((d, di) =>
        h('div', null,
          h('h3', { class: 'font-heading text-2xl font-semibold', ...ctx.field(s, `days.${di}.label`) }, ctx.text(s, `days.${di}.label`, asL(d.label))),
          s.variant === 'cards'
            ? h('ul', { class: 'mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' },
                asArr(d.sessions).map((x, si) =>
                  h('li', { class: cx(cardCls(s), 'wb-filter-item flex flex-col gap-2'), 'data-filter-value': ctx.str(asL(x.room)) },
                    h('div', { class: 'flex items-center justify-between gap-3 text-sm' },
                      h('span', { class: cx('rounded-full px-3 py-1 font-semibold tabular-nums', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, ctx.text(s, `days.${di}.sessions.${si}.time`, asL(x.time))),
                      h('span', { class: mutedCls(s) }, ctx.text(s, `days.${di}.sessions.${si}.room`, asL(x.room)))),
                    h('p', { class: 'mt-2 font-heading text-lg font-semibold leading-snug', ...ctx.field(s, `days.${di}.sessions.${si}.title`) }, ctx.text(s, `days.${di}.sessions.${si}.title`, asL(x.title))),
                    has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `days.${di}.sessions.${si}.speaker`, asL(x.speaker))) : null)))
            : s.variant === 'timeline'
              ? h('ol', { class: cx('mt-6 space-y-8 border-l-2 pl-8', isDarkBg(s) ? 'border-white/30' : 'border-primary/30') },
                  asArr(d.sessions).map((x, si) =>
                    h('li', { class: 'wb-filter-item relative', 'data-filter-value': ctx.str(asL(x.room)) },
                      h('span', { class: cx('absolute -left-[2.45rem] top-1 h-3.5 w-3.5 rounded-full ring-4', isDarkBg(s) ? 'bg-background ring-white/20' : 'bg-primary ring-primary/20'), 'aria-hidden': 'true' }),
                      h('p', { class: 'font-heading text-sm font-semibold tabular-nums text-primary' }, ctx.text(s, `days.${di}.sessions.${si}.time`, asL(x.time)), h('span', { class: cx('ml-3 font-body font-normal', mutedCls(s)) }, ctx.text(s, `days.${di}.sessions.${si}.room`, asL(x.room)))),
                      h('p', { class: 'mt-1 text-lg font-semibold', ...ctx.field(s, `days.${di}.sessions.${si}.title`) }, ctx.text(s, `days.${di}.sessions.${si}.title`, asL(x.title))),
                      has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `days.${di}.sessions.${si}.speaker`, asL(x.speaker))) : null)))
              : h('ul', { class: 'mt-4 divide-y divide-current/10' },
                  asArr(d.sessions).map((x, si) =>
                    h('li', { class: 'wb-filter-item grid grid-cols-1 gap-1 py-4 sm:grid-cols-[8rem_1fr_12rem] sm:gap-6', 'data-filter-value': ctx.str(asL(x.room)) },
                      h('p', { class: 'font-semibold tabular-nums' }, ctx.text(s, `days.${di}.sessions.${si}.time`, asL(x.time))),
                      h('div', null,
                        h('p', { class: 'font-semibold', ...ctx.field(s, `days.${di}.sessions.${si}.title`) }, ctx.text(s, `days.${di}.sessions.${si}.title`, asL(x.title))),
                        has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `days.${di}.sessions.${si}.speaker`, asL(x.speaker))) : null),
                      h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `days.${di}.sessions.${si}.room`, asL(x.room))))))))),
  ]);
};

/** Link-in-Bio: avatar, bio and large tap targets — mobile-first, one column. */
export const links: Renderer = (s, ctx) => {
  const avatar = asImg(s.props.avatar);
  const items = asArr(s.props.items);
  const target = (l: NonNullable<ReturnType<typeof asLink>>) => ({ href: ctx.href(l.href), ...downloadAttrs(l.href), ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) });
  if (s.variant === 'grid') {
    // Two-column tiles with the icon on top: fits 6–8 destinations on one phone screen.
    return shell(s, ctx,
      h('div', { class: 'mx-auto flex max-w-xl flex-col items-center text-center' },
        avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-auto w-24 rounded-(--wb-radius) object-cover ring-4 ring-white/40', '96px') : null,
        heading(s, ctx, 'heading', { preferH1: true, className: 'mt-5' }),
        para(s, ctx, 'bio', cx('mt-3 leading-relaxed', mutedCls(s))),
        h('ul', { class: 'mt-8 grid w-full grid-cols-2 gap-3' },
          items.map((it, i) => {
            const l = asLink(it);
            if (!l) return null;
            return h('li', { class: cx(i === 0 && 'col-span-2') }, h('a', {
              class: cx('flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-(--wb-radius) p-4 font-semibold shadow-sm transition hover:-translate-y-0.5', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'),
              ...target(l), ...ctx.field(s, `items.${i}.label`),
            }, icon(it.icon, 'h-6 w-6'), h('span', null, ctx.text(s, `items.${i}.label`, l.label))));
          }))));
  }
  if (s.variant === 'card') {
    // A light card floating on the coloured background, profile in a row, outlined links.
    return shell(s, ctx,
      h('div', { class: 'mx-auto max-w-md rounded-(--wb-radius) bg-background p-6 text-text shadow-2xl sm:p-8' },
        h('div', { class: 'flex items-center gap-4' },
          avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-16 w-16 shrink-0 rounded-full object-cover', '64px') : null,
          h('div', { class: 'text-left' },
            heading({ ...s, style: { ...s.style, background: 'background' } }, ctx, 'heading', { preferH1: true, className: 'text-2xl sm:text-3xl lg:text-3xl' }),
            para({ ...s, style: { ...s.style, background: 'background' } }, ctx, 'bio', 'mt-1 text-sm leading-relaxed text-muted'))),
        h('ul', { class: 'mt-6 grid gap-2' },
          items.map((it, i) => {
            const l = asLink(it);
            if (!l) return null;
            return h('li', null, h('a', {
              class: 'flex min-h-12 w-full items-center gap-3 rounded-(--wb-radius) px-4 py-2 text-left font-semibold ring-1 ring-black/10 transition hover:bg-primary hover:text-on-primary hover:ring-primary',
              ...target(l), ...ctx.field(s, `items.${i}.label`),
            }, h('span', { class: 'text-primary' }, icon(it.icon, 'h-5 w-5 shrink-0')), h('span', { class: 'flex-1' }, ctx.text(s, `items.${i}.label`, l.label)), h('span', { 'aria-hidden': 'true' }, '↗')));
          }))));
  }
  return shell(s, ctx,
    h('div', { class: 'mx-auto flex max-w-md flex-col items-center text-center' },
      avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-auto w-28 rounded-full object-cover ring-4 ring-white/40', '112px') : null,
      heading(s, ctx, 'heading', { preferH1: true, className: 'mt-5' }),
      para(s, ctx, 'bio', cx('mt-3 leading-relaxed', mutedCls(s))),
      h('ul', { class: 'mt-8 grid w-full gap-3' },
        items.map((it, i) => {
          const l = asLink(it);
          if (!l) return null;
          return h('li', null, h('a', {
            class: cx('flex min-h-14 w-full items-center gap-3 rounded-(--wb-radius) px-5 py-3 text-left font-semibold shadow-sm transition hover:-translate-y-0.5', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'),
            ...target(l),
            ...ctx.field(s, `items.${i}.label`),
          }, icon(it.icon, 'h-5 w-5 shrink-0'), h('span', { class: 'flex-1' }, ctx.text(s, `items.${i}.label`, l.label)), h('span', { 'aria-hidden': 'true' }, '→')));
        }))));
};

/** Knowledge-base search + category chips over a collection (client-side index, no server needed). */
export const search: Renderer = (s, ctx) => {
  const colId = typeof s.props.collection === 'string' ? s.props.collection : 'news';
  const col = ctx.site.collections.find((c) => c.id === colId);
  const label = ctx.str(asL(s.props.placeholder)) || 'Search';
  const id = `${s.id}-q`;
  let index: VNode = null;
  let cats: string[] = [];
  if (col && ctx.target === 'php') {
    index = raw(`<script type="application/json" data-wb-search-index><?= str_replace(['<', '>', '&'], ['\\u003c', '\\u003e', '\\u0026'], json_encode(array_map(fn($i) => ['t' => $i['title'] ?? '', 's' => $i['summary'] ?? '', 'c' => $i['category'] ?? '', 'u' => $i['_url']], wb_items('${col.id}')), JSON_UNESCAPED_UNICODE)) ?></script>`);
  } else if (col) {
    const items = col.items.filter((i) => !i.draft).map((i) => {
      const L = (k: string) => { const v = i.data[k]; return typeof v === 'string' ? v : ctx.str(asL(v)); };
      return { t: L('title'), s: L('summary'), c: L('category'), u: ctx.href(`/${col.id}/${i.slug}`) };
    });
    cats = [...new Set(items.map((i) => i.c).filter(Boolean))];
    index = h('script', { type: 'application/json', 'data-wb-search-index': true }, raw(JSON.stringify(items).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')));
  }
  const big = s.variant === 'hero';
  const side = s.variant === 'sidebar';
  const inputBox = h('div', { class: 'relative' },
    h('span', { class: 'pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-60' }, h('svg', { class: big ? 'h-6 w-6' : 'h-5 w-5', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'aria-hidden': 'true' }, h('path', { d: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3' }))),
    h('input', { id, type: 'search', class: cx(INPUT, big ? 'min-h-14 pl-12 text-lg shadow-lg' : 'pl-10'), placeholder: label, autocomplete: 'off', 'data-wb-search-input': true }));
  const chip = (c: string) => h('button', { type: 'button', class: cx('wb-search-cat min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', side && 'w-full rounded-(--wb-radius) text-left'), 'data-cat': c, 'aria-pressed': 'false' }, c);
  const results = [
    h('ul', { class: 'wb-search-results mt-6 grid gap-3', 'aria-live': 'polite' }),
    h('p', { class: cx('wb-search-empty mt-4 hidden text-sm', mutedCls(s)) }, ctx.str(asL(s.props.emptyText)) || 'Nothing found'),
  ];
  if (side) {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('div', { class: 'wb-search grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]', role: 'search' },
        h('div', { class: 'order-2 lg:order-1' }, cats.length ? h('div', { class: 'flex flex-wrap gap-2 lg:flex-col' }, cats.map(chip)) : null),
        h('div', { class: 'order-1 lg:order-2' }, h('label', { class: 'sr-only', for: id }, label), inputBox, results),
        index),
    ]);
  }
  return shell(s, ctx, [
    big
      ? h('div', { class: 'mx-auto mb-10 max-w-3xl text-center' },
          para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'),
          // As a page-leading search (help centre), this heading is the page H1 unless a hero already took it.
          heading(s, ctx, 'heading', { preferH1: true, className: 'sm:text-5xl' }),
          para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))))
      : sectionIntro(s, ctx, { eyebrow: true }),
    h('div', { class: 'wb-search mx-auto max-w-3xl', role: 'search' },
      h('label', { class: 'sr-only', for: id }, label),
      inputBox,
      cats.length ? h('div', { class: cx('mt-4 flex flex-wrap gap-2', big && 'justify-center') }, cats.map(chip)) : null,
      results,
      index),
  ]);
};

// ---------------------------------------------------------------- status board (uptime / incidents)

/**
 * Status board (section "status"): overall state, uptime history as bars for two periods (e.g. 7 / 30 days)
 * and an incident timeline filtered by service. Period switch and service filter are native radio inputs +
 * CSS (tailwind.input.css, .wb-status): they work without JavaScript (demo, editor canvas, every export), by
 * touch and keyboard. All figures are text in the page (summary per period, each bar has a text value, each
 * incident is a list item); bars are drawn from the editable comma-separated values.
 * Variant "hero": centred two-line H1, text and buttons above the board on a perspective grid; "panel": board with
 * history and timeline side by side; "stacked": board with history above the timeline at every width.
 */
/** Bar heights in 5 % steps — literal classes so the CSS build includes them (no inline styles: React needs objects). */
const BAR_H = ['h-[5%]', 'h-[10%]', 'h-[15%]', 'h-[20%]', 'h-[25%]', 'h-[30%]', 'h-[35%]', 'h-[40%]', 'h-[45%]', 'h-[50%]', 'h-[55%]', 'h-[60%]', 'h-[65%]', 'h-[70%]', 'h-[75%]', 'h-[80%]', 'h-[85%]', 'h-[90%]', 'h-[95%]', 'h-full'];
const STATE_CLS: Record<string, string> = { operational: 'text-emerald-300', degraded: 'text-amber-300', outage: 'text-rose-300' };
const STATE_ICON: Record<string, string> = { operational: 'check', degraded: 'clock', outage: 'bolt' };
export const statusBoard: Renderer = (s, ctx) => {
  const name = `wbs-${s.id}`;
  const mono = 'font-mono text-xs uppercase tracking-[0.14em]';
  const services = asArr(s.props.services).slice(0, 4);
  const periods = asArr(s.props.periods).slice(0, 2);
  const incidents = asArr(s.props.incidents).slice(0, 12);
  const svcIndex = (v: unknown) => services.findIndex((x) => ctx.str(asL(x.name)).trim().toLowerCase() === ctx.str(asL(v)).trim().toLowerCase());
  const state = String(s.props.state ?? 'operational');
  const chip = 'inline-flex min-h-11 cursor-pointer items-center rounded-(--wb-radius) px-3 py-2 text-sm font-semibold ring-1 ring-current/25 transition';

  const periodInputs = periods.map((_, i) => h('input', { type: 'radio', name: `${name}-p`, id: `${name}-p${i}`, class: `wb-st-input wb-per-${i}`, checked: i === periods.length - 1 ? true : undefined }));
  const svcInputs = [h('input', { type: 'radio', name: `${name}-s`, id: `${name}-sall`, class: 'wb-st-input wb-svc-all', checked: true }),
    ...services.map((_, i) => h('input', { type: 'radio', name: `${name}-s`, id: `${name}-s${i}`, class: `wb-st-input wb-svc-${i}` }))];

  const top = h('div', { class: 'flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-4' },
    h('p', { class: cx('font-semibold', mono), ...ctx.field(s, 'boardTitle') }, ctx.text(s, 'boardTitle', asL(s.props.boardTitle) ?? {})),
    h('div', { class: 'flex flex-wrap items-center gap-2' },
      para(s, ctx, 'demoLabel', cx('rounded-full px-3 py-1 text-accent ring-1 ring-accent/40', mono)),
      periods.length > 1 ? h('div', { class: 'flex items-center gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.periodLabel)) || 'Period' },
        para(s, ctx, 'periodLabel', cx('hidden sm:block', mutedCls(s), mono)),
        periods.map((p, i) => h('label', { for: `${name}-p${i}`, 'data-per-label': String(i), class: chip, ...ctx.field(s, `periods.${i}.label`) }, ctx.text(s, `periods.${i}.label`, asL(p.label))))) : null));

  const banner = h('div', { class: cx('mt-5 flex flex-col gap-2 rounded-(--wb-radius) px-4 py-4 ring-1 sm:flex-row sm:items-center sm:gap-4', state === 'operational' ? 'bg-emerald-400/10 ring-emerald-400/50' : state === 'degraded' ? 'bg-amber-400/10 ring-amber-400/50' : 'bg-rose-400/10 ring-rose-400/50') },
    h('p', { class: cx('flex items-center gap-3 text-lg font-semibold', STATE_CLS[state] ?? STATE_CLS.operational) },
      h('span', { class: 'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-current/15', 'aria-hidden': 'true' }, icon(STATE_ICON[state] ?? 'check', 'h-5 w-5')),
      h('span', ctx.field(s, 'stateLabel'), ctx.text(s, 'stateLabel', asL(s.props.stateLabel) ?? {}))),
    para(s, ctx, 'stateText', cx('sm:border-l sm:border-current/15 sm:pl-4', mutedCls(s))));

  const svcList = services.length ? h('ul', { class: 'mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3' },
    services.map((x, i) => {
      const st = String(x.state ?? 'operational');
      return h('li', { class: 'flex items-center justify-between gap-3 rounded-(--wb-radius) bg-current/5 px-3 py-2 text-sm' },
        h('span', { class: 'font-semibold', ...ctx.field(s, `services.${i}.name`) }, ctx.text(s, `services.${i}.name`, asL(x.name))),
        h('span', { class: cx('flex items-center gap-1.5 text-right', STATE_CLS[st] ?? STATE_CLS.operational) }, h('span', { 'aria-hidden': 'true' }, icon(STATE_ICON[st] ?? 'check', 'h-4 w-4')),
          h('span', ctx.field(s, `services.${i}.stateText`), ctx.text(s, `services.${i}.stateText`, asL(x.stateText))),
          h('span', { class: cx('font-mono', mutedCls(s)), ...ctx.field(s, `services.${i}.uptime`) }, ' · ', ctx.text(s, `services.${i}.uptime`, asL(x.uptime)))));
    })) : null;

  const history = h('div', { class: 'min-w-0' },
    periods.map((p, i) => {
      const vals = String(p.values ?? '').split(/[\s,;]+/).map(Number).filter((v) => Number.isFinite(v)).slice(0, 90);
      const min = Math.min(99.6, ...vals);
      const threshold = Number(s.props.threshold ?? 99.9);
      return h('div', { class: 'wb-st-period', 'data-per': String(i) },
        h('div', { class: 'flex items-start justify-between gap-4' },
          h('div', null,
            h('p', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, 'historyTitle') }, ctx.text(s, 'historyTitle', asL(s.props.historyTitle) ?? {})),
            h('p', { class: cx('mt-1 text-sm', mutedCls(s)), ...ctx.field(s, `periods.${i}.caption`) }, ctx.text(s, `periods.${i}.caption`, asL(p.caption)))),
          h('p', { class: 'text-right' },
            h('span', { class: 'block font-heading text-3xl font-bold text-primary', ...ctx.field(s, `periods.${i}.uptime`) }, ctx.text(s, `periods.${i}.uptime`, asL(p.uptime))),
            h('span', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, `periods.${i}.uptimeLabel`) }, ctx.text(s, `periods.${i}.uptimeLabel`, asL(p.uptimeLabel))))),
        h('ol', { class: 'mt-5 flex h-36 items-end gap-[2px] sm:gap-1', 'aria-label': ctx.str(asL(p.caption)) || undefined },
          vals.map((v, k) => h('li', { class: cx('flex-1 rounded-t-sm', v < threshold ? 'bg-accent' : 'bg-primary', BAR_H[Math.min(19, Math.max(0, Math.round(((v - min) / (100 - min)) * 20) - 1))]) },
            h('span', { class: 'sr-only' }, `${k + 1}: ${v.toFixed(2)} %`)))),
        h('div', { class: cx('mt-2 flex justify-between text-xs', mutedCls(s)) },
          h('span', ctx.field(s, `periods.${i}.from`), ctx.text(s, `periods.${i}.from`, asL(p.from))),
          h('span', ctx.field(s, `periods.${i}.to`), ctx.text(s, `periods.${i}.to`, asL(p.to)))),
        h('p', { class: cx('mt-3 text-sm', mutedCls(s)), ...ctx.field(s, `periods.${i}.summary`) }, ctx.text(s, `periods.${i}.summary`, asL(p.summary))));
    }));

  const timeline = h('div', { class: cx('min-w-0 border-current/10', s.variant === 'stacked' ? 'border-t pt-8' : 'lg:border-l lg:pl-8') },
    h('p', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, 'incidentsTitle') }, ctx.text(s, 'incidentsTitle', asL(s.props.incidentsTitle) ?? {})),
    para(s, ctx, 'incidentsText', cx('mt-1 text-sm', mutedCls(s))),
    services.length ? h('div', { class: 'mt-4 flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.filterLabel)) || 'Service' },
      h('label', { for: `${name}-sall`, 'data-svc-label': 'all', class: chip, ...ctx.field(s, 'allLabel') }, ctx.text(s, 'allLabel', asL(s.props.allLabel) ?? {})),
      services.map((x, i) => h('label', { for: `${name}-s${i}`, 'data-svc-label': String(i), class: chip }, ctx.text(s, `services.${i}.name`, asL(x.name))))) : null,
    h('ol', { class: 'mt-5 space-y-5' },
      incidents.map((x, i) => {
        const st = String(x.stage ?? 'resolved');
        const link = asLink(x.link);
        return h('li', { class: 'wb-st-inc relative pl-8', 'data-svc': String(svcIndex(x.service)) },
          h('span', { class: cx('absolute left-0 top-0.5 inline-flex h-5 w-5 items-center justify-center', st === 'resolved' ? 'text-emerald-300' : 'text-accent'), 'aria-hidden': 'true' }, icon(st === 'resolved' ? 'check' : 'clock', 'h-5 w-5')),
          h('p', { class: 'text-sm font-semibold' },
            h('span', ctx.field(s, `incidents.${i}.time`), ctx.text(s, `incidents.${i}.time`, asL(x.time))), ' — ',
            h('span', { class: st === 'resolved' ? 'text-emerald-300' : 'text-accent', ...ctx.field(s, `incidents.${i}.stageText`) }, ctx.text(s, `incidents.${i}.stageText`, asL(x.stageText))),
            h('span', { class: cx('ml-2 font-normal', mutedCls(s)) }, '· ', ctx.text(s, `incidents.${i}.service`, asL(x.service)))),
          h('p', { class: cx('mt-1 text-sm leading-relaxed', mutedCls(s)), ...ctx.field(s, `incidents.${i}.text`) }, ctx.text(s, `incidents.${i}.text`, asL(x.text))),
          link && ctx.str(link.label) ? h('a', { class: 'mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline', href: ctx.href(link.href), ...ctx.field(s, `incidents.${i}.link.label`) }, ctx.text(s, `incidents.${i}.link.label`, link.label), ' →') : null);
      })),
    // Empty state per service (rendered only for services without incidents) and for the whole list.
    services.map((_, i) => (incidents.some((x) => svcIndex(x.service) === i) ? null : h('p', { class: cx('wb-st-empty mt-5 text-sm', mutedCls(s)), 'data-svc': String(i) }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})))),
    incidents.length ? null : h('p', { class: cx('mt-5 text-sm', mutedCls(s)), ...ctx.field(s, 'emptyText') }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})));

  const board = h('div', { class: 'wb-status relative rounded-[1.25rem] bg-surface/95 p-5 ring-1 ring-sky-400/40 shadow-[0_0_60px_-20px_rgb(56_189_248/0.45)] sm:p-7' },
    periodInputs, svcInputs,
    h('div', { class: 'wb-st-body' }, top, banner, svcList,
      h('div', { class: cx('mt-7 grid grid-cols-1 gap-8', s.variant === 'stacked' ? 'wb-st-stacked' : 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]') }, history, timeline)));

  const buttons = h('div', { class: cx('mt-8 flex flex-wrap gap-3', s.variant === 'hero' && 'justify-center') }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary'));
  if (s.variant !== 'hero') {
    // Panel / stacked: the same texts as the hero (switching variants never loses content), as an H2 intro.
    const lv = headingLevel(s, ctx);
    const hasHead = ctx.str(asL(s.props.heading)) || ctx.str(asL(s.props.heading2));
    const hasBtns = asLink(s.props.primaryCta) || asLink(s.props.secondaryCta);
    return shell(s, ctx, [
      h('div', { class: 'mb-10 max-w-3xl' },
        para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'),
        hasHead ? h(`h${lv}`, { class: 'font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl' },
          h('span', { class: 'block', ...ctx.field(s, 'heading') }, ctx.text(s, 'heading', asL(s.props.heading) ?? {})),
          ctx.str(asL(s.props.heading2)) ? h('span', { class: 'block text-accent', ...ctx.field(s, 'heading2') }, ctx.text(s, 'heading2', asL(s.props.heading2) ?? {})) : null) : null,
        para(s, ctx, 'subheading', cx('mt-4 text-lg leading-relaxed', mutedCls(s))),
        para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))),
        hasBtns ? buttons : null),
      board]);
  }
  const lvl = headingLevel(s, ctx, true);
  return shell(s, ctx, h('div', { class: 'wb-st-grid relative isolate' },
    h('div', { class: 'mx-auto max-w-4xl text-center' },
      para(s, ctx, 'eyebrow', cx('mb-5 text-accent', mono)),
      h(`h${lvl}`, { class: 'font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl' },
        h('span', { class: 'block', ...ctx.field(s, 'heading') }, ctx.text(s, 'heading', asL(s.props.heading) ?? {})),
        h('span', { class: 'block text-accent', ...ctx.field(s, 'heading2') }, ctx.text(s, 'heading2', asL(s.props.heading2) ?? {}))),
      para(s, ctx, 'subheading', cx('mx-auto mt-6 max-w-2xl text-lg leading-relaxed', mutedCls(s))),
      para(s, ctx, 'intro', cx('mx-auto mt-4 max-w-2xl leading-relaxed', mutedCls(s))),
      buttons),
    h('div', { class: 'mt-12' }, board)), { className: 'wb-hero overflow-hidden' }); // the decorative grid must not widen the page
};

// ---------------------------------------------------------------- shop: catalogue filter, set builder, cart

/**
 * Shop section ("shop"): three variants for made-to-order sets.
 *  · catalog — product tiles filtered by two facets (fabric × item type) with radio inputs + CSS (no JavaScript),
 *    empty state per combination;
 *  · builder — 1) bed size, 2) fabric and colour, 3) set contents; site.js shows the running list with sizes in cm,
 *    a demo total, explains unavailable combinations before anything is added, keeps the choice across pages and
 *    reloads, and adds / updates the set in the cart (editing never duplicates it);
 *  · cart — sets with every item (fabric, colour, size, quantity), remove or edit; restored after reload.
 * Configuration lives in the section props (all editable) and is embedded as JSON for site.js.
 */
const SHOP_ITEMS = ['sheet', 'duvet', 'pillow'] as const;
export const shop: Renderer = (s, ctx) => {
  // The chosen variant leads; parts of the others that have data follow, so switching never hides content.
  const has = { catalog: asArr(s.props.products).length > 0, builder: asArr(s.props.sizes).length > 0, cart: !!asLink(s.props.orderLink) };
  const order = [s.variant, ...(['builder', 'catalog', 'cart'] as const).filter((v) => v !== s.variant && has[v])];
  return shell(s, ctx, [sectionIntro(s, ctx, { eyebrow: true }), order.map((v, i) => h('div', { class: i ? 'mt-16' : undefined }, shopPart(v, s, ctx)))]);
};
function shopPart(variant: string, s: Section, ctx: RenderCtx): VNode {
  const chip = 'inline-flex min-h-11 cursor-pointer items-center rounded-(--wb-radius) px-4 py-2 text-sm ring-1 ring-current/25 transition';
  const fabrics = asArr(s.props.fabrics).slice(0, 4);
  if (variant === 'catalog') {
    const name = `wbc-${s.id}`;
    const types = asArr(s.props.types).slice(0, 4);
    const products = asArr(s.props.products).slice(0, 16);
    const fi = (p: Record<string, unknown>) => fabrics.findIndex((f) => String(f.key) === String(p.fabric));
    const ti = (p: Record<string, unknown>) => types.findIndex((t) => String(t.key) === String(p.type));
    const inputs = [
      h('input', { type: 'radio', name: `${name}-f`, id: `${name}-fa`, class: 'wb-st-input wb-cf-all', checked: true }),
      ...fabrics.map((_, i) => h('input', { type: 'radio', name: `${name}-f`, id: `${name}-f${i}`, class: `wb-st-input wb-cf-${i}` })),
      h('input', { type: 'radio', name: `${name}-t`, id: `${name}-ta`, class: 'wb-st-input wb-ct-all', checked: true }),
      ...types.map((_, i) => h('input', { type: 'radio', name: `${name}-t`, id: `${name}-t${i}`, class: `wb-st-input wb-ct-${i}` })),
    ];
    const group = (label: string, key: 'f' | 't', list: Record<string, unknown>[], path: string) => h('div', { class: 'flex flex-wrap items-center gap-2', role: 'group', 'aria-label': label },
      h('span', { class: cx('mr-1 text-sm', mutedCls(s)) }, label),
      h('label', { for: `${name}-${key}a`, 'data-c': `${key}-all`, class: chip }, ctx.text(s, 'allLabel', asL(s.props.allLabel) ?? {})),
      list.map((x, i) => h('label', { for: `${name}-${key}${i}`, 'data-c': `${key}-${i}`, class: chip, ...ctx.field(s, `${path}.${i}.label`) }, ctx.text(s, `${path}.${i}.label`, asL(x.label)))));
    const combos: [string, string][] = [];
    for (const f of ['all', ...fabrics.map((_, i) => String(i))]) for (const t of ['all', ...types.map((_, i) => String(i))]) {
      const any = products.some((p) => (f === 'all' || String(fi(p)) === f) && (t === 'all' || String(ti(p)) === t));
      if (!any) combos.push([f, t]);
    }
    return h('div', { class: 'wb-cat' }, inputs,
      h('div', { class: 'wb-cat-body' },
        h('div', { class: 'flex flex-col gap-3' }, group(ctx.str(asL(s.props.fabricLabel)) || 'Fabric', 'f', fabrics, 'fabrics'), group(ctx.str(asL(s.props.typeLabel)) || 'Type', 't', types, 'types')),
        h('ul', { class: 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3' },
          products.map((p, i) => {
            const img = asImg(p.image);
            const link = asLink(p.link);
            return h('li', { class: cx(cardCls(s), 'wb-cat-item flex flex-col overflow-hidden !p-0'), 'data-f': String(fi(p)), 'data-t': String(ti(p)) },
              img ? image(ctx, s, img, `products.${i}.image`, 'aspect-[4/3] h-auto w-full object-cover', '(min-width: 1024px) 33vw, 100vw') : null,
              h('div', { class: 'flex flex-1 flex-col p-5' },
                h('h3', { class: 'font-heading text-xl', ...ctx.field(s, `products.${i}.name`) }, ctx.text(s, `products.${i}.name`, asL(p.name))),
                h('p', { class: cx('mt-1 text-sm', mutedCls(s)), ...ctx.field(s, `products.${i}.price`) }, ctx.text(s, `products.${i}.price`, asL(p.price))),
                link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href), ...ctx.field(s, `products.${i}.link.label`) }, ctx.text(s, `products.${i}.link.label`, link.label), ' →') : null));
          })),
        combos.map(([f, t]) => h('p', { class: cx('wb-cat-empty mt-6', mutedCls(s)), 'data-ef': f, 'data-et': t }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})))));
  }
  if (variant === 'cart') {
    const order = asLink(s.props.orderLink);
    const back = asLink(s.props.backLink);
    const cfg = { edit: ctx.str(asL(s.props.editLabel)), remove: ctx.str(asL(s.props.removeLabel)), total: ctx.str(asL(s.props.totalLabel)), note: ctx.str(asL(s.props.demoNote)), currency: ctx.str(asL(s.props.currency)) || '€', builder: ctx.href(String(s.props.builderHref ?? '/build-set')), qty: ctx.str(asL(s.props.qtyLabel)) || 'qty' };
    return h('div', { 'data-wb-shop': 'cart', class: 'wb-shop-cart' },
      h('script', { type: 'application/json', 'data-wb-shop-config': true }, raw(JSON.stringify(cfg).replace(/</g, '\\u003c'))),
      h('ul', { class: 'wb-shop-sets space-y-6', 'aria-live': 'polite' }),
      h('p', { class: cx('wb-shop-empty', mutedCls(s)), ...ctx.field(s, 'emptyText') }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})),
      h('div', { class: 'mt-8 flex flex-wrap gap-3' },
        order && ctx.str(order.label) ? h('a', { class: 'wb-shop-order inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary', href: ctx.href(order.href), ...ctx.field(s, 'orderLink.label') }, ctx.text(s, 'orderLink.label', order.label)) : null,
        back && ctx.str(back.label) ? h('a', { class: 'inline-flex min-h-11 items-center rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary', href: ctx.href(back.href), ...ctx.field(s, 'backLink.label') }, ctx.text(s, 'backLink.label', back.label)) : null));
  }
  // builder
  const sizes = asArr(s.props.sizes).slice(0, 6);
  const items = asArr(s.props.items).filter((it) => (SHOP_ITEMS as readonly string[]).includes(String(it.key))).slice(0, 3);
  const rules = asArr(s.props.rules).slice(0, 12);
  const cfg = {
    sizes: sizes.map((z) => ({ key: String(z.key), label: ctx.str(asL(z.label)), sheet: ctx.str(asL(z.sheet)), duvet: ctx.str(asL(z.duvet)), pillow: ctx.str(asL(z.pillow)), factor: Number(z.factor ?? 1) || 1 })),
    fabrics: fabrics.map((f) => ({ key: String(f.key), label: ctx.str(asL(f.label)), colors: ctx.str(asL(f.colors)).split(',').map((c) => c.trim()).filter(Boolean), price: { sheet: Number(f.sheetPrice ?? 0), duvet: Number(f.duvetPrice ?? 0), pillow: Number(f.pillowPrice ?? 0) } })),
    items: items.map((it) => ({ key: String(it.key), label: ctx.str(asL(it.label)), max: Number(it.max ?? 4) || 4 })),
    rules: rules.map((r) => ({ fabric: String(r.fabric ?? ''), size: String(r.size ?? ''), item: String(r.item ?? ''), reason: ctx.str(asL(r.reason)) })),
    currency: ctx.str(asL(s.props.currency)) || '€', add: ctx.str(asL(s.props.addLabel)), update: ctx.str(asL(s.props.updateLabel)), added: ctx.str(asL(s.props.addedText)), pick: ctx.str(asL(s.props.pickText)), total: ctx.str(asL(s.props.totalLabel)), note: ctx.str(asL(s.props.demoNote)), cart: ctx.href(String(s.props.cartHref ?? '/cart')), none: ctx.str(asL(s.props.noItemsText)),
  };
  const legend = (path: string, n: number) => h('legend', { class: 'font-heading text-xl', ...ctx.field(s, path) }, h('span', { class: 'mr-2 font-body text-sm text-accent' }, `${n}.`), ctx.text(s, path, asL(s.props[path]) ?? {}));
  const radio = (group: string, value: string, label: VNode, extra: Record<string, string> = {}) => h('label', { class: cx(chip, 'wb-shop-opt gap-2'), ...extra }, h('input', { type: 'radio', name: `${s.id}-${group}`, value, class: 'accent-(--wb-primary)' }), label);
  return h('form', { 'data-wb-shop': 'builder', class: 'wb-shop-builder grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]', novalidate: true },
    h('script', { type: 'application/json', 'data-wb-shop-config': true }, raw(JSON.stringify(cfg).replace(/</g, '\\u003c'))),
    h('div', { class: 'space-y-8' },
      h('fieldset', { class: 'space-y-3' }, legend('step1Label', 1),
        h('div', { class: 'flex flex-wrap gap-2' }, sizes.map((z, i) => radio('size', String(z.key), h('span', null, h('span', { class: 'font-semibold', ...ctx.field(s, `sizes.${i}.label`) }, ctx.text(s, `sizes.${i}.label`, asL(z.label))), h('span', { class: cx('ml-2 text-xs', mutedCls(s)) }, ctx.text(s, `sizes.${i}.mattress`, asL(z.mattress))))))),
        para(s, ctx, 'guideText', cx('text-sm', mutedCls(s))),
        (() => { const g = asLink(s.props.guideLink); return g && ctx.str(g.label) ? h('a', { class: 'inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline', href: ctx.href(g.href), ...ctx.field(s, 'guideLink.label') }, ctx.text(s, 'guideLink.label', g.label), ' →') : null; })()),
      h('fieldset', { class: 'space-y-3' }, legend('step2Label', 2),
        h('div', { class: 'flex flex-wrap gap-2' }, fabrics.map((f, i) => radio('fabric', String(f.key), h('span', { ...ctx.field(s, `fabrics.${i}.label`) }, ctx.text(s, `fabrics.${i}.label`, asL(f.label)))))),
        h('div', { class: 'wb-shop-colors flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.colorLabel)) || 'Colour' },
          fabrics.flatMap((f) => ctx.str(asL(f.colors)).split(',').map((c) => c.trim()).filter(Boolean).map((c) => radio('color', c, h('span', null, c), { 'data-fabric': String(f.key) }))))),
      h('fieldset', { class: 'space-y-3' }, legend('step3Label', 3),
        h('div', { class: 'grid grid-cols-1 gap-3 sm:grid-cols-3' }, items.map((it, i) => h('label', { class: cx(cardCls(s), 'flex flex-col gap-2') },
          h('span', { class: 'font-semibold', ...ctx.field(s, `items.${i}.label`) }, ctx.text(s, `items.${i}.label`, asL(it.label))),
          h('input', { type: 'number', name: `qty-${String(it.key)}`, min: '0', max: String(Number(it.max ?? 4) || 4), value: String(Number(it.qty ?? 0)), inputmode: 'numeric', class: 'wb-shop-qty min-h-11 w-24 rounded-(--wb-radius) border border-current/25 bg-background px-3' })))))),
    h('aside', { class: cx(cardCls(s), 'self-start lg:sticky lg:top-24') },
      h('p', { class: 'font-heading text-xl', ...ctx.field(s, 'summaryTitle') }, ctx.text(s, 'summaryTitle', asL(s.props.summaryTitle) ?? {})),
      h('div', { class: 'wb-shop-summary mt-4 space-y-2 text-sm', 'aria-live': 'polite' }, h('p', { class: mutedCls(s) }, ctx.text(s, 'pickText', asL(s.props.pickText) ?? {}))),
      h('p', { class: 'wb-shop-msg mt-4 hidden rounded-(--wb-radius) bg-accent/10 px-3 py-2 text-sm', role: 'status' }),
      h('button', { type: 'submit', class: 'wb-shop-add mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary disabled:cursor-not-allowed disabled:opacity-50' }, ctx.text(s, 'addLabel', asL(s.props.addLabel) ?? {})),
      para(s, ctx, 'demoNote', cx('mt-3 text-xs', mutedCls(s)))));
}
