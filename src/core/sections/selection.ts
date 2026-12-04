import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, cardCls, icon, image, mutedCls, sectionIntro, shell } from './kit';

export function selection(section: Section, ctx: RenderCtx): VNode {
  const { props } = section;
  const rows = asArr(props.items);
  const action = asLink(props.action);
  const locale = ctx.locale === 'ru';
  const describe = (row: Record<string, unknown>, key: string) => ctx.str(asL(row[key]));
  const options = (key: string) => [...new Set(rows.map((row) => describe(row, key)).filter(Boolean))];
  const filter = (key: string, labelKey: string) => {
    const values = options(key);
    if (values.length < 2) return null;
    return h('label', { class: 'flex min-w-0 flex-col gap-2 text-sm font-semibold' },
      ctx.text(section, labelKey, asL(props[labelKey])),
      h('select', { 'data-wb-selection-filter': key, class: 'min-h-11 rounded-(--wb-radius) border border-current/25 bg-background px-3 text-text' },
        h('option', { value: '' }, locale ? 'Все' : 'All'),
        values.map((value) => h('option', { value }, value))));
  };
  const compact = section.variant === 'compact';
  const limit = section.variant === 'multiple' ? 3 : 1;
  const storageId = typeof props.selectionKey === 'string' && props.selectionKey ? props.selectionKey : section.id;
  return shell(section, ctx, [
    sectionIntro(section, ctx, { eyebrow: true }),
    h('div', { 'data-wb-selection': `${ctx.site.id}:${storageId}`, 'data-limit': limit, 'data-empty': locale ? 'Пока ничего не выбрано.' : 'Nothing selected yet.', 'data-max': locale ? 'Можно выбрать до трёх позиций.' : 'Choose up to three items.' },
      h('div', { class: 'mb-6 grid gap-3 sm:grid-cols-2' }, filter('group', 'groupLabel'), filter('attribute', 'attributeLabel')),
      h('p', { 'data-wb-selection-no-results': true, hidden: true, class: mutedCls(section) }, locale ? 'Ничего не найдено.' : 'No matching items.'),
      h('ul', { class: compact ? 'grid max-w-3xl gap-3' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' }, rows.map((row, i) => {
        const title = describe(row, 'title');
        const spec = describe(row, 'spec');
        const label = ctx.str(asL(props.pickLabel));
        const detail = asLink(row.detail);
        return h('li', { class: 'min-w-0', 'data-wb-selection-item': true, 'data-group': describe(row, 'group'), 'data-attribute': describe(row, 'attribute') },
          h('div', { class: cx(cardCls(section), 'h-full overflow-hidden !p-0') },
            image(ctx, section, asImg(row.image), `items.${i}.image`, 'aspect-[4/3] w-full object-cover', '(min-width: 1024px) 33vw, 100vw'),
            h('div', { class: 'space-y-2 p-5' },
              h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(section, `items.${i}.title`) }, title),
              h('p', { class: mutedCls(section), ...ctx.field(section, `items.${i}.spec`) }, spec),
              h('button', { type: 'button', class: 'inline-flex min-h-11 items-center gap-2 rounded-(--wb-radius) bg-primary px-4 text-sm font-semibold text-on-primary aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2', 'aria-label': `${label}: ${title}`, 'aria-pressed': 'false', 'data-wb-selection-pick': String(row.key || i), 'data-title': title, 'data-spec': spec }, icon('check', 'h-4 w-4'), label),
              detail ? h('a', { href: ctx.href(detail.href), class: 'ml-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline' }, ctx.str(detail.label)) : null)));
      })),
      h('div', { class: 'mt-8 rounded-(--wb-radius) bg-background p-5 text-text ring-1 ring-black/10' },
        h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(section, 'selectionTitle') }, ctx.text(section, 'selectionTitle', asL(props.selectionTitle))),
        h('ul', { class: 'mt-2 grid gap-3 sm:grid-cols-3', 'data-wb-selection-summary': true }),
        h('p', { class: 'mt-2 text-sm text-muted', role: 'status', 'data-wb-selection-status': true }, locale ? 'Пока ничего не выбрано.' : 'Nothing selected yet.'),
        action ? h('a', { href: ctx.href(action.href), class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline', 'data-wb-selection-action': true, ...ctx.field(section, 'action.label') }, ctx.str(action.label)) : null)),
  ]);
}
