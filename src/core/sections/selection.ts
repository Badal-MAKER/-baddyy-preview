// «Карточки с выбором» (selection): фильтры, выбор до трёх позиций, итог и кнопка продолжения.
// Перенесено из опубликованной сборки (index-BIh05mbW.js, функция рендера секции selection) один к одному;
// поведение в браузере — блок data-wb-selection в src/export/assets/site.js.
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, cardCls, icon, image, mutedCls, sectionIntro, shell } from './kit';

export function selection(s: Section, ctx: RenderCtx): VNode {
  const { props } = s;
  const items = asArr(props.items);
  const action = asLink(props.action);
  const ru = ctx.locale === 'ru';
  const text = (item: Record<string, unknown>, key: string) => ctx.str(asL(item[key]));
  const values = (key: string) => [...new Set(items.map((item) => text(item, key)).filter(Boolean))];
  const filter = (key: string, labelKey: string): VNode => {
    const options = values(key);
    return options.length < 2 ? null : h('label', { class: 'flex min-w-0 flex-col gap-2 text-sm font-semibold' },
      ctx.text(s, labelKey, asL(props[labelKey])),
      h('select', { 'data-wb-selection-filter': key, class: 'min-h-11 rounded-(--wb-radius) border border-current/25 bg-background px-3 text-text' },
        h('option', { value: '' }, ru ? 'Все' : 'All'),
        options.map((value) => h('option', { value }, value))));
  };
  const compact = s.variant === 'compact';
  const limit = s.variant === 'multiple' ? 3 : 1;
  const key = typeof props.selectionKey === 'string' && props.selectionKey ? props.selectionKey : s.id;
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('div', {
      'data-wb-selection': `${ctx.site.id}:${key}`,
      'data-limit': limit,
      'data-empty': ru ? 'Пока ничего не выбрано.' : 'Nothing selected yet.',
      'data-max': ru ? 'Можно выбрать до трёх позиций.' : 'Choose up to three items.',
    },
      h('div', { class: 'mb-6 grid gap-3 sm:grid-cols-2' }, filter('group', 'groupLabel'), filter('attribute', 'attributeLabel')),
      h('p', { 'data-wb-selection-no-results': true, hidden: true, class: mutedCls(s) }, ru ? 'Ничего не найдено.' : 'No matching items.'),
      h('ul', { class: compact ? 'grid max-w-3xl gap-3' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' },
        items.map((item, i) => {
          const title = text(item, 'title');
          const spec = text(item, 'spec');
          const pick = ctx.str(asL(props.pickLabel));
          const detail = asLink(item.detail);
          return h('li', { class: 'min-w-0', 'data-wb-selection-item': true, 'data-group': text(item, 'group'), 'data-attribute': text(item, 'attribute') },
            h('div', { class: cx(cardCls(s), 'h-full overflow-hidden !p-0') },
              image(ctx, s, asImg(item.image), `items.${i}.image`, 'aspect-[4/3] w-full object-cover', '(min-width: 1024px) 33vw, 100vw'),
              h('div', { class: 'space-y-2 p-5' },
                h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, `items.${i}.title`) }, title),
                h('p', { class: mutedCls(s), ...ctx.field(s, `items.${i}.spec`) }, spec),
                h('button', {
                  type: 'button',
                  class: 'inline-flex min-h-11 items-center gap-2 rounded-(--wb-radius) bg-primary px-4 text-sm font-semibold text-on-primary aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2',
                  'aria-label': `${pick}: ${title}`,
                  'aria-pressed': 'false',
                  'data-wb-selection-pick': String(item.key || i),
                  'data-title': title,
                  'data-spec': spec,
                }, icon('check', 'h-4 w-4'), pick),
                detail ? h('a', { href: ctx.href(detail.href), class: 'ml-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline' }, ctx.str(detail.label)) : null)));
        })),
      h('div', { class: 'mt-8 rounded-(--wb-radius) bg-background p-5 text-text ring-1 ring-black/10' },
        h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, 'selectionTitle') }, ctx.text(s, 'selectionTitle', asL(props.selectionTitle))),
        h('ul', { class: 'mt-2 grid gap-3 sm:grid-cols-3', 'data-wb-selection-summary': true }),
        h('p', { class: 'mt-2 text-sm text-muted', role: 'status', 'data-wb-selection-status': true }, ru ? 'Пока ничего не выбрано.' : 'Nothing selected yet.'),
        action ? h('a', { href: ctx.href(action.href), class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline', 'data-wb-selection-action': true, ...ctx.field(s, 'action.label') }, ctx.str(action.label)) : null)),
  ]);
}
