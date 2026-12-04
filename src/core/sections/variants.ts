/**
 * Alternative layout variants for content sections. The first variant of every section type is
 * rendered by the base renderer (library.ts / library2.ts) and is unchanged, so existing site.json
 * files render exactly as before; the variants below only re-compose the SAME props, so switching
 * a layout never loses data. All Tailwind classes are literal strings (scanned by the CSS build).
 */
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, raw, type VNode } from '../render/vnode';
import {
  asArr, asImg, asL, asLink, button, cardCls, collectionLoop, has, heading, icon, image, isDarkBg,
  mutedCls, para, paragraphs, sectionIntro, shell,
} from './kit';

type Renderer = (s: Section, ctx: RenderCtx) => VNode;

const EYEBROW_CLS = 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent';
const num = (i: number) => String(i + 1).padStart(2, '0');
const line = (s: Section) => (isDarkBg(s) ? 'border-white/20' : 'border-black/10');
/** Same section rendered as if it sat on a dark/primary panel (buttons and muted text adapt). */
const onPanel = (s: Section): Section => ({ ...s, style: { ...s.style, background: 'primary' } });

function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

const itemTitle = (s: Section, ctx: RenderCtx, path: string, v: unknown, cls: string, tag = 'h3') =>
  h(tag, { class: cls, ...ctx.field(s, path) }, ctx.text(s, path, asL(v)));
const itemText = (s: Section, ctx: RenderCtx, path: string, v: unknown, cls: string) =>
  has(ctx, v) ? h('p', { class: cls, ...ctx.field(s, path) }, ctx.text(s, path, asL(v))) : null;

// ---------------------------------------------------------------- logos

const logoItem = (s: Section, ctx: RenderCtx, it: Record<string, unknown>, i: number, imgCls: string) => {
  const img = asImg(it.image);
  return img
    ? image(ctx, s, img, `items.${i}.image`, imgCls, '160px')
    : h('span', ctx.field(s, `items.${i}.name`), ctx.text(s, `items.${i}.name`, asL(it.name)));
};

const logosGrid: Renderer = (s, ctx) =>
  shell(s, ctx, [
    para(s, ctx, 'heading', cx('mb-8 text-center text-sm font-semibold uppercase tracking-widest', mutedCls(s))),
    h('ul', { class: cx('grid grid-cols-2 border-l border-t sm:grid-cols-3 lg:grid-cols-6', line(s)) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx('flex min-h-24 items-center justify-center border-b border-r p-6 text-center font-heading text-base font-semibold', line(s)) },
          logoItem(s, ctx, it, i, 'h-8 w-auto opacity-80 grayscale')))),
  ]);

const logosInline: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'flex flex-col gap-6 md:flex-row md:items-center md:gap-12' },
      para(s, ctx, 'heading', cx('shrink-0 text-sm font-semibold leading-snug md:max-w-48', mutedCls(s))),
      h('ul', { class: cx('flex flex-1 flex-wrap items-center gap-x-10 gap-y-4 md:justify-between md:border-l md:pl-12', line(s)) },
        asArr(s.props.items).map((it, i) =>
          h('li', { class: cx('font-heading text-lg font-semibold tracking-tight', mutedCls(s)) }, logoItem(s, ctx, it, i, 'h-7 w-auto opacity-80 grayscale'))))));

// ---------------------------------------------------------------- features

const featuresList: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' },
      h('div', { class: 'lg:sticky lg:top-24 lg:self-start' }, sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx, { eyebrow: true }), h('div', null, button(s, ctx, 'cta'))),
      h('ul', { class: 'grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2' },
        asArr(s.props.items).map((it, i) =>
          h('li', { class: cx('border-t pt-6', line(s)) },
            h('div', { class: 'mb-4 text-primary' }, icon(it.icon, 'h-7 w-7')),
            itemTitle(s, ctx, `items.${i}.title`, it.title, 'font-heading text-lg font-semibold'),
            itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-2 leading-relaxed', mutedCls(s))))))));

/** Bento grid: a large lead tile plus a mosaic of smaller tiles (asymmetric, 4-column desktop). */
const BENTO_SPAN = ['sm:col-span-2 lg:col-span-2 lg:row-span-2', '', '', 'sm:col-span-2 lg:col-span-2', '', ''];
const featuresBento: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ul', { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr' },
      asArr(s.props.items).map((it, i) => {
        const lead = i === 0;
        // Lead card on a light section: dark card. Not cardCls() + bg-dark — both set a background and the
        // generated CSS let bg-surface win, leaving light text on a light card (fixed 29.11.2026, catalogue x2).
        const leadDark = lead && !isDarkBg(s);
        return h('li', { class: cx(leadDark ? 'rounded-(--wb-radius) bg-dark p-6 text-on-dark' : cardCls(s), 'flex flex-col justify-between gap-8', BENTO_SPAN[i % BENTO_SPAN.length]) },
          h('div', { class: cx('inline-flex h-11 w-11 items-center justify-center rounded-(--wb-radius)', lead || isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, icon(it.icon)),
          h('div', null,
            itemTitle(s, ctx, `items.${i}.title`, it.title, cx('font-heading font-semibold', lead ? 'text-2xl sm:text-3xl' : 'text-lg')),
            itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-2 leading-relaxed', lead ? 'opacity-80' : mutedCls(s)))));
      })),
  ]);

// ---------------------------------------------------------------- stats

const statsCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('dl', { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: cx(cardCls(s), 'flex flex-col-reverse justify-between gap-6 p-8') },
          h('dt', { class: cx('text-sm leading-snug', mutedCls(s)), ...ctx.field(s, `items.${i}.label`) }, ctx.text(s, `items.${i}.label`, asL(it.label))),
          h('dd', { class: 'font-heading text-5xl font-bold tracking-tight text-primary', ...ctx.field(s, `items.${i}.value`) }, ctx.text(s, `items.${i}.value`, asL(it.value)))))),
  ]);

const statsBand: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro({ ...s, style: { ...s.style, align: 'center' } }, ctx),
    h('dl', { class: cx('grid grid-cols-2 gap-y-10 text-center lg:flex lg:justify-between lg:divide-x', isDarkBg(s) ? 'lg:divide-white/20' : 'lg:divide-black/10') },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: 'flex flex-1 flex-col-reverse gap-2 px-4' },
          h('dt', { class: cx('text-sm font-medium uppercase tracking-wider', mutedCls(s)), ...ctx.field(s, `items.${i}.label`) }, ctx.text(s, `items.${i}.label`, asL(it.label))),
          h('dd', { class: 'font-heading text-5xl font-bold tracking-tight sm:text-6xl', ...ctx.field(s, `items.${i}.value`) }, ctx.text(s, `items.${i}.value`, asL(it.value)))))),
  ]);

// ---------------------------------------------------------------- about

const aboutEditorial: Renderer = (s, ctx) => {
  const img = asImg(s.props.image);
  // Optional short clip from the project's own assets (/assets/….webm); the image becomes its poster.
  const video = ctx.str(asL(s.props.video));
  return shell(s, ctx, [
    h('div', { class: 'mx-auto max-w-4xl text-center' },
      para(s, ctx, 'eyebrow', EYEBROW_CLS),
      heading(s, ctx, 'heading', { className: 'sm:text-5xl' })),
    /^\/assets\/[\w/-]+\.webm$/i.test(video)
      ? h('video', { class: 'mx-auto mt-10 w-full max-w-3xl rounded-(--wb-radius)', src: ctx.asset(video), poster: img ? ctx.asset(img.src) : undefined, controls: true, playsinline: true, preload: 'metadata', 'aria-label': ctx.str(asL(s.props.heading)) })
      : img ? h('div', { class: 'mt-12' }, image(ctx, s, img, 'image', 'aspect-[21/9] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1280px) 1200px, 100vw')) : null,
    paragraphs(s, ctx, 'body', cx('mx-auto mt-12 max-w-5xl gap-12 space-y-4 text-lg leading-relaxed lg:columns-2', mutedCls(s))),
    has(ctx, (s.props.cta as { label?: unknown } | undefined)?.label) ? h('div', { class: 'mt-10 text-center' }, button(s, ctx, 'cta', 'secondary')) : null,
  ]);
};

// ---------------------------------------------------------------- services

/** Studio-style index: numbered rows with title, description and link (no cards). */
const servicesList: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: cx('border-t', line(s)) },
      asArr(s.props.items).map((it, i) => {
        const link = asLink(it.link);
        return h('li', { class: cx('grid grid-cols-1 gap-3 border-b py-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline md:gap-8', line(s)) },
          h('span', { class: cx('font-heading text-sm font-semibold tabular-nums', mutedCls(s)), 'aria-hidden': 'true' }, num(i)),
          itemTitle(s, ctx, `items.${i}.title`, it.title, 'font-heading text-2xl font-semibold tracking-tight'),
          itemText(s, ctx, `items.${i}.text`, it.text, cx('leading-relaxed', mutedCls(s))),
          link && ctx.str(link.label) ? h('a', { class: 'inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, `items.${i}.link.label`, link.label), ' →') : h('span', { 'aria-hidden': 'true' }));
      })),
  ]);

const servicesBento: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ul', { class: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3' },
      asArr(s.props.items).map((it, i) => {
        const lead = i === 0;
        const link = asLink(it.link);
        const img = asImg(it.image);
        return h('li', { class: cx(cardCls(s), 'relative flex flex-col overflow-hidden', lead && 'md:col-span-2 lg:row-span-2') },
          lead && img ? image(ctx, s, img, `items.${i}.image`, 'mb-6 aspect-[16/9] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 66vw, 100vw') : h('div', { class: 'mb-4 text-primary' }, icon(it.icon, 'h-7 w-7')),
          itemTitle(s, ctx, `items.${i}.title`, it.title, cx('font-heading font-semibold', lead ? 'text-3xl' : 'text-xl')),
          itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-2 flex-1 leading-relaxed', mutedCls(s))),
          link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, `items.${i}.link.label`, link.label), ' →') : null);
      })),
  ]);

// ---------------------------------------------------------------- gallery

const galleryMasonry: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'columns-1 gap-6 sm:columns-2 lg:columns-3' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: 'mb-6 break-inside-avoid' },
          h('figure', null,
            image(ctx, s, asImg(it.image), `items.${i}.image`, cx('h-auto w-full rounded-(--wb-radius) object-cover', i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-[4/3]' : 'aspect-square'), '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'),
            itemText(s, ctx, `items.${i}.caption`, it.caption, cx('mt-2 text-sm', mutedCls(s))))))),
  ]);

const galleryFeature: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'grid grid-cols-2 gap-4 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(i === 0 && 'col-span-2 row-span-2') },
          h('figure', { class: 'relative h-full' },
            image(ctx, s, asImg(it.image), `items.${i}.image`, cx('h-full w-full rounded-(--wb-radius) object-cover', i === 0 ? 'aspect-square' : 'aspect-[4/3]'), i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'),
            has(ctx, it.caption) ? h('figcaption', { class: 'absolute bottom-3 left-3 rounded-(--wb-radius) bg-black/60 px-3 py-1 text-xs font-medium text-white', ...ctx.field(s, `items.${i}.caption`) }, ctx.text(s, `items.${i}.caption`, asL(it.caption))) : null)))),
  ]);

// ---------------------------------------------------------------- catalogue / news (collections)

const collectionOf = (s: Section, ctx: RenderCtx, kind: 'catalog' | 'news') => {
  const colId = typeof s.props.collection === 'string' ? s.props.collection : kind === 'news' ? 'news' : 'products';
  return { colId, col: ctx.site.collections.find((c) => c.id === colId), limit: typeof s.props.limit === 'number' ? s.props.limit : 6, all: asLink(s.props.allLink) };
};

const collectionShell = (s: Section, ctx: RenderCtx, kind: 'catalog' | 'news', list: (col: NonNullable<ReturnType<typeof collectionOf>['col']>, limit: number) => VNode) => {
  const { colId, col, limit, all } = collectionOf(s, ctx, kind);
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    col ? list(col, limit) : h('p', { class: mutedCls(s) }, `Collection "${colId}" not found`),
    all && ctx.str(all.label) ? h('div', { class: 'mt-10' }, button(s, ctx, 'allLink', 'secondary')) : null,
  ]);
};

const catalogList: Renderer = (s, ctx) =>
  collectionShell(s, ctx, 'catalog', (col, limit) =>
    h('ul', { class: cx('border-t', line(s)) },
      collectionLoop(ctx, col, limit, (it) =>
        // On phones the price wraps under the text (aligned with it) instead of squeezing the title column
        // to a word per line (fixed 29.11.2026, catalogue x2 visual review at 390 px).
        h('li', { class: cx('flex flex-wrap items-center gap-x-5 gap-y-2 border-b py-5 sm:flex-nowrap', line(s)) },
          it.image('image', 'aspect-square h-20 w-20 shrink-0 rounded-(--wb-radius) object-cover sm:h-24 sm:w-24'),
          h('div', { class: 'min-w-0 flex-1' },
            h('p', { class: 'text-xs font-semibold uppercase tracking-wider text-accent' }, it.text('category')),
            h('h3', { class: 'mt-1 font-heading text-lg font-semibold' }, h('a', { class: 'hover:underline', href: it.href }, it.text('title'))),
            h('p', { class: cx('mt-1 text-sm', mutedCls(s)) }, it.text('summary'))),
          s.props.showPrice !== false ? h('p', { class: 'w-full pl-[6.25rem] font-heading text-lg font-semibold sm:w-auto sm:shrink-0 sm:pl-0 sm:text-right' }, it.text('price')) : null))));

const FEATURE_LI = 'lg:first:col-span-2 lg:first:row-span-2';
const catalogFeature: Renderer = (s, ctx) =>
  collectionShell(s, ctx, 'catalog', (col, limit) =>
    h('ul', { class: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4' },
      collectionLoop(ctx, col, limit, (it) =>
        h('li', { class: cx('group flex flex-col', FEATURE_LI) },
          h('a', { class: 'block overflow-hidden rounded-(--wb-radius)', href: it.href, tabindex: '-1', 'aria-hidden': 'true' }, it.image('image', 'aspect-[4/5] h-auto w-full object-cover transition group-hover:scale-105')),
          h('div', { class: 'mt-4 flex items-start justify-between gap-4' },
            h('div', null,
              h('h3', { class: 'font-heading text-base font-semibold' }, h('a', { class: 'hover:underline', href: it.href }, it.text('title'))),
              h('p', { class: cx('mt-1 text-sm', mutedCls(s)) }, it.text('summary'))),
            s.props.showPrice !== false ? h('p', { class: 'shrink-0 font-semibold' }, it.text('price')) : null)))));

const newsList: Renderer = (s, ctx) =>
  collectionShell(s, ctx, 'news', (col, limit) =>
    h('ul', { class: cx('border-t', line(s)) },
      collectionLoop(ctx, col, limit, (it) =>
        // Date · title and summary · thumbnail (the list keeps every post's image, only smaller).
        h('li', { class: cx('grid grid-cols-[minmax(0,1fr)_6rem] gap-x-5 gap-y-2 border-b py-8 sm:grid-cols-[10rem_minmax(0,1fr)_9rem] sm:gap-10', line(s)) },
          h('p', { class: cx('col-span-2 text-sm font-semibold tabular-nums sm:col-span-1', mutedCls(s)) }, it.text('publishedAt')),
          h('div', null,
            h('h3', { class: 'font-heading text-2xl font-semibold tracking-tight' }, h('a', { class: 'hover:underline', href: it.href }, it.text('title'))),
            h('p', { class: cx('mt-2 max-w-3xl leading-relaxed', mutedCls(s)) }, it.text('summary'))),
          it.image('image', 'aspect-[4/3] h-auto w-full rounded-(--wb-radius) object-cover')))));

const newsFeature: Renderer = (s, ctx) =>
  collectionShell(s, ctx, 'news', (col, limit) =>
    h('ul', { class: 'grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3' },
      collectionLoop(ctx, col, limit, (it) =>
        h('li', { class: cx('flex flex-col', 'md:first:col-span-2 lg:first:row-span-2') },
          it.image('image', 'aspect-[16/10] h-auto w-full rounded-(--wb-radius) object-cover'),
          h('p', { class: cx('mt-4 text-xs font-semibold uppercase tracking-wider', mutedCls(s)) }, it.text('publishedAt')),
          h('h3', { class: 'mt-2 font-heading text-xl font-semibold leading-snug' }, h('a', { class: 'hover:underline', href: it.href }, it.text('title'))),
          h('p', { class: cx('mt-2 text-sm leading-relaxed', mutedCls(s)) }, it.text('summary'))))));

// ---------------------------------------------------------------- testimonials

const quoteFig = (s: Section, ctx: RenderCtx, it: Record<string, unknown>, i: number, quoteCls: string) =>
  h('figure', null,
    h('blockquote', { class: quoteCls, ...ctx.field(s, `items.${i}.quote`) }, '“', ctx.text(s, `items.${i}.quote`, asL(it.quote)), '”'),
    h('figcaption', { class: 'mt-5 text-sm' },
      h('span', { class: 'font-semibold', ...ctx.field(s, `items.${i}.author`) }, ctx.text(s, `items.${i}.author`, asL(it.author))),
      has(ctx, it.role) ? h('span', { class: cx('block', mutedCls(s)), ...ctx.field(s, `items.${i}.role`) }, ctx.text(s, `items.${i}.role`, asL(it.role))) : null));

const testimonialsSpotlight: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  return shell(s, ctx, [
    sectionIntro({ ...s, style: { ...s.style, align: 'center' } }, ctx),
    items[0] ? h('div', { class: 'mx-auto max-w-4xl text-center' }, quoteFig(s, ctx, items[0], 0, 'font-heading text-2xl font-medium leading-snug tracking-tight text-balance sm:text-3xl lg:text-4xl')) : null,
    items.length > 1
      ? h('ul', { class: cx('mt-16 grid grid-cols-1 gap-8 border-t pt-10 md:grid-cols-2 lg:grid-cols-3', line(s)) },
          items.slice(1).map((it, j) => h('li', null, quoteFig(s, ctx, it, j + 1, 'leading-relaxed'))))
      : null,
  ]);
};

const testimonialsWall: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'columns-1 gap-6 md:columns-2 lg:columns-3' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'mb-6 break-inside-avoid') },
          h('div', { class: 'mb-3 flex gap-0.5 text-accent', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => icon('star', 'h-4 w-4'))),
          quoteFig(s, ctx, it, i, 'leading-relaxed')))),
  ]);

// ---------------------------------------------------------------- pricing

const planLines = (ctx: RenderCtx, it: Record<string, unknown>) => ctx.str(asL(it.features)).split('\n').map((l) => l.trim()).filter(Boolean);
const planCta = (s: Section, ctx: RenderCtx, it: Record<string, unknown>, i: number, extra = '') => {
  const link = asLink(it.cta);
  if (!link || !ctx.str(link.label)) return null;
  return h('a', { class: cx('inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) px-5 py-3 font-semibold', it.featured === true ? 'bg-primary text-on-primary' : 'text-primary ring-1 ring-primary', extra), href: ctx.href(link.href) }, ctx.text(s, `items.${i}.cta.label`, link.label));
};

/** Comparison table: plans as columns, the union of feature lines as rows. Scrolls sideways on phones. */
const pricingTable: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  const rows = [...new Set(items.flatMap((it) => planLines(ctx, it)))];
  const sets = items.map((it) => new Set(planLines(ctx, it)));
  return shell(s, ctx, [
    sectionIntro(s, ctx),
    // `relative` keeps the absolutely positioned sr-only labels inside the scroll box (no page overflow on phones).
    h('div', { class: 'relative overflow-x-auto' },
      h('table', { class: 'w-full min-w-[40rem] border-collapse text-left text-sm' },
        h('thead', null,
          h('tr', null,
            h('td', { class: 'w-1/3' }),
            items.map((it, i) =>
              h('th', { scope: 'col', class: cx('px-4 pb-6 align-bottom', it.featured === true && 'rounded-t-(--wb-radius) bg-primary/5') },
                h('span', { class: 'block font-heading text-lg font-semibold', ...ctx.field(s, `items.${i}.name`) }, ctx.text(s, `items.${i}.name`, asL(it.name))),
                h('span', { class: 'mt-2 block' },
                  h('span', { class: 'font-heading text-3xl font-bold', ...ctx.field(s, `items.${i}.price`) }, ctx.text(s, `items.${i}.price`, asL(it.price))),
                  has(ctx, it.period) ? h('span', { class: cx('ml-1 text-sm font-normal', mutedCls(s)) }, ctx.text(s, `items.${i}.period`, asL(it.period))) : null))))),
        h('tbody', null,
          rows.map((r) =>
            h('tr', { class: cx('border-t', line(s)) },
              h('th', { scope: 'row', class: 'py-3 pr-4 font-medium' }, r),
              sets.map((set, i) =>
                h('td', { class: cx('px-4 py-3', items[i]!.featured === true && 'bg-primary/5') },
                  set.has(r) ? h('span', { class: 'text-primary' }, icon('check', 'h-5 w-5'), h('span', { class: 'sr-only' }, 'Included')) : h('span', { class: mutedCls(s) }, '—', h('span', { class: 'sr-only' }, 'Not included'))))))),
        h('tfoot', null,
          h('tr', { class: cx('border-t', line(s)) },
            h('td'),
            items.map((it, i) => h('td', { class: cx('px-4 pt-6', it.featured === true && 'rounded-b-(--wb-radius) bg-primary/5 pb-6') }, planCta(s, ctx, it, i, 'w-full'))))))),
  ]);
};

const pricingCompact: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'mx-auto grid max-w-4xl gap-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center', it.featured === true && 'ring-2 ring-primary') },
          h('div', null,
            h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, `items.${i}.name`) }, ctx.text(s, `items.${i}.name`, asL(it.name))),
            h('ul', { class: cx('mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm', mutedCls(s)) }, planLines(ctx, it).map((l) => h('li', { class: 'flex items-center gap-1.5' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4')), l)))),
          h('div', { class: 'flex flex-col gap-3 md:items-end' },
            h('p', { class: 'flex items-baseline gap-1' },
              h('span', { class: 'font-heading text-3xl font-bold', ...ctx.field(s, `items.${i}.price`) }, ctx.text(s, `items.${i}.price`, asL(it.price))),
              has(ctx, it.period) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `items.${i}.period`, asL(it.period))) : null),
            planCta(s, ctx, it, i))))),
  ]);

// ---------------------------------------------------------------- team

const teamCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'overflow-hidden p-0') },
          image(ctx, s, asImg(it.photo), `items.${i}.photo`, 'aspect-[4/5] h-auto w-full object-cover', '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'),
          h('div', { class: 'p-5' },
            itemTitle(s, ctx, `items.${i}.name`, it.name, 'font-heading text-lg font-semibold'),
            h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, `items.${i}.role`) }, ctx.text(s, `items.${i}.role`, asL(it.role))))))),
  ]);

const teamList: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]' },
      sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx),
      h('ul', { class: cx('grid grid-cols-1 border-t sm:grid-cols-2 sm:gap-x-10', line(s)) },
        asArr(s.props.items).map((it, i) =>
          h('li', { class: cx('flex items-center gap-4 border-b py-5', line(s)) },
            image(ctx, s, asImg(it.photo), `items.${i}.photo`, 'aspect-square h-14 w-14 shrink-0 rounded-full object-cover', '56px'),
            h('div', null,
              itemTitle(s, ctx, `items.${i}.name`, it.name, 'font-semibold'),
              h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, `items.${i}.role`) }, ctx.text(s, `items.${i}.role`, asL(it.role)))))))));

// ---------------------------------------------------------------- FAQ

const faqLd = (ctx: RenderCtx, items: Record<string, unknown>[]) =>
  items.length
    ? h('script', { type: 'application/ld+json' }, raw(jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((it) => ({ '@type': 'Question', name: ctx.str(asL(it.q)), acceptedAnswer: { '@type': 'Answer', text: ctx.str(asL(it.a)) } })) })))
    : null;

const faqTwoColumn: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  return shell(s, ctx, [
    h('div', { class: 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]' },
      h('div', { class: 'lg:sticky lg:top-24 lg:self-start' }, sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx)),
      h('div', { class: cx('divide-y border-y', isDarkBg(s) ? 'divide-white/20 border-white/20' : 'divide-black/10 border-black/10') },
        items.map((it, i) =>
          h('details', { class: 'group py-5', open: i === 0 ? true : undefined },
            h('summary', { class: 'flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold' },
              h('span', ctx.field(s, `items.${i}.q`), ctx.text(s, `items.${i}.q`, asL(it.q))),
              h('span', { class: 'transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
            h('p', { class: cx('mt-3 max-w-2xl leading-relaxed', mutedCls(s)), ...ctx.field(s, `items.${i}.a`) }, ctx.text(s, `items.${i}.a`, asL(it.a))))))),
    faqLd(ctx, items),
  ]);
};

const faqGrid: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  return shell(s, ctx, [
    sectionIntro(s, ctx),
    h('dl', { class: 'grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2' },
      items.map((it, i) =>
        h('div', null,
          h('dt', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, `items.${i}.q`) }, ctx.text(s, `items.${i}.q`, asL(it.q))),
          h('dd', { class: cx('mt-2 leading-relaxed', mutedCls(s)), ...ctx.field(s, `items.${i}.a`) }, ctx.text(s, `items.${i}.a`, asL(it.a)))))),
    faqLd(ctx, items),
  ]);
};

// ---------------------------------------------------------------- CTA

const ctaCentered: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'mx-auto flex max-w-3xl flex-col items-center text-center' },
      heading(s, ctx, 'heading', { className: 'sm:text-5xl' }),
      para(s, ctx, 'text', cx('mt-5 text-lg leading-relaxed sm:text-xl', mutedCls(s))),
      h('div', { class: 'mt-8 flex flex-wrap justify-center gap-3' }, button(s, ctx, 'cta'), button(s, ctx, 'secondaryCta', 'secondary'))));

/** Contained panel: a primary-coloured card on a neutral section, so it reads as a distinct block. */
const ctaCard: Renderer = (s, ctx) => {
  const panel = onPanel(s);
  return shell(s, ctx,
    h('div', { class: 'relative overflow-hidden rounded-(--wb-radius) bg-primary px-6 py-12 text-on-primary sm:px-12 sm:py-16' },
      h('div', { class: 'absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10', 'aria-hidden': 'true' }),
      h('div', { class: 'absolute -bottom-32 right-24 h-64 w-64 rounded-full bg-white/5', 'aria-hidden': 'true' }),
      h('div', { class: 'relative grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_auto] lg:items-center' },
        h('div', null, heading(panel, ctx), para(panel, ctx, 'text', 'mt-3 text-lg opacity-90')),
        h('div', { class: 'flex flex-wrap gap-3' }, button(panel, ctx, 'cta'), button(panel, ctx, 'secondaryCta', 'secondary')))));
};

// ---------------------------------------------------------------- process (how it works)

const stepNo = (i: number, cls: string) => h('span', { class: cx('font-heading font-bold tabular-nums', cls), 'aria-hidden': 'true' }, num(i));
const processCta = (s: Section, ctx: RenderCtx) => (has(ctx, (s.props.cta as { label?: unknown } | undefined)?.label) ? h('div', { class: cx('mt-12', s.style.align === 'center' && 'text-center') }, button(s, ctx, 'cta')) : null);

export const processNumbered: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: 'grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx('border-t-2 pt-6', isDarkBg(s) ? 'border-white/40' : 'border-primary') },
          stepNo(i, 'text-sm text-accent'),
          itemTitle(s, ctx, `items.${i}.title`, it.title, 'mt-3 font-heading text-xl font-semibold'),
          itemText(s, ctx, `items.${i}.duration`, it.duration, cx('mt-1 text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
          itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-3 leading-relaxed', mutedCls(s)))))),
    processCta(s, ctx),
  ]);

const processTimeline: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]' },
      h('div', { class: 'lg:sticky lg:top-24 lg:self-start' }, sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx, { eyebrow: true }), processCta({ ...s, style: { ...s.style, align: 'left' } }, ctx)),
      h('ol', { class: cx('relative space-y-10 border-l-2 pl-10', isDarkBg(s) ? 'border-white/30' : 'border-primary/30') },
        asArr(s.props.items).map((it, i) =>
          h('li', { class: 'relative' },
            h('span', { class: cx('absolute -left-[3.6rem] flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
            itemText(s, ctx, `items.${i}.duration`, it.duration, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
            itemTitle(s, ctx, `items.${i}.title`, it.title, 'mt-1 font-heading text-xl font-semibold'),
            itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-2 leading-relaxed', mutedCls(s))))))));

const processCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'relative overflow-hidden') },
          stepNo(i, cx('absolute -right-2 -top-4 text-8xl opacity-10')),
          h('span', { class: cx('inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
          itemTitle(s, ctx, `items.${i}.title`, it.title, 'mt-5 font-heading text-lg font-semibold'),
          itemText(s, ctx, `items.${i}.text`, it.text, cx('mt-2 text-sm leading-relaxed', mutedCls(s))),
          itemText(s, ctx, `items.${i}.duration`, it.duration, 'mt-4 text-xs font-semibold uppercase tracking-wider text-primary')))),
    processCta(s, ctx),
  ]);

/** Alternative renderers by section type and variant id (the first variant uses the base renderer). */
export const VARIANT_RENDERERS: Partial<Record<Section['type'], Record<string, Renderer>>> = {
  logos: { grid: logosGrid, inline: logosInline },
  features: { list: featuresList, bento: featuresBento },
  stats: { cards: statsCards, band: statsBand },
  about: { editorial: aboutEditorial },
  services: { list: servicesList, bento: servicesBento },
  gallery: { masonry: galleryMasonry, feature: galleryFeature },
  catalog: { list: catalogList, feature: catalogFeature },
  news: { list: newsList, feature: newsFeature },
  testimonials: { spotlight: testimonialsSpotlight, wall: testimonialsWall },
  pricing: { table: pricingTable, compact: pricingCompact },
  team: { cards: teamCards, list: teamList },
  faq: { 'two-column': faqTwoColumn, grid: faqGrid },
  cta: { centered: ctaCentered, card: ctaCard },
  process: { timeline: processTimeline, cards: processCards },
};
