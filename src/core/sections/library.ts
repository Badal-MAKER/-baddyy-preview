/**
 * Section renderers. Every template uses only these, so any section is compatible with any template.
 * A renderer must never throw on incomplete props — it renders what it has.
 */
import type { Section } from '../schema';
import { pagePath, type RenderCtx } from '../render/context';
import { cx, h, raw, type VNode } from '../render/vnode';
import {
  asArr, asImg, asL, asLink, button, cardCls, collectionLoop, GRID, has, heading, icon, image, isDarkBg,
  mutedCls, para, paragraphs, sectionIntro, shell, CONTAINER, BG,
} from './kit';
import { formAction } from './form-action';
import { curriculum, links, quiz, schedule, search, shop, statusBoard } from './library2';
import { processNumbered, VARIANT_RENDERERS } from './variants';
import { selection } from './selection';
import { columnsSection } from './columns';
import { DEMO_LABEL, isDemo } from '../demo';

export { formAction };

type Renderer = (s: Section, ctx: RenderCtx) => VNode;

const cols = (s: Section, max = 6) => GRID[Math.min(Math.max(s.style.columns, 1), max)] ?? GRID[3]!;

// ---------------------------------------------------------------- header / footer

const header: Renderer = (s, ctx) => {
  const { site } = ctx;
  const nav = site.navigation;
  const brand = asL(s.props.logoText) ?? { [site.meta.defaultLocale]: site.meta.name };
  const logo = asImg(s.props.logo);
  const current = pagePath(site, ctx.page.slug, ctx.locale, ctx.target);
  const links = nav.map((l, i) => {
    const href = ctx.href(l.href);
    return h('a', {
      class: 'rounded-(--wb-radius) px-3 py-2 text-sm font-medium transition hover:bg-black/5',
      href,
      'aria-current': href === current ? 'page' : undefined,
      ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    }, ctx.str(nav[i]!.label));
  });
  const langs = site.meta.locales.length > 1
    ? h('nav', { class: 'flex items-center gap-1 text-xs font-semibold uppercase', 'aria-label': 'Language' },
        site.meta.locales.map((loc) =>
          h('a', { class: cx('rounded px-2 py-1', loc === ctx.locale ? 'bg-primary text-on-primary' : 'hover:bg-black/5'), href: pagePath(site, ctx.page.noindex && !site.pages.some((p) => p.id === ctx.page.id) ? '' : ctx.page.slug, loc, ctx.target), hreflang: loc, lang: loc, 'aria-current': loc === ctx.locale ? 'true' : undefined }, loc)))
    : null;
  const cta = button(s, ctx, 'cta', s.props.ctaStyle === 'outline' ? 'secondary' : 'primary');
  // Optional phone shared by every page (layout header); hidden when empty, so older projects are unchanged.
  const phoneText = ctx.str(asL(s.props.phone));
  const phone = phoneText
    // Tablet widths show the icon only (full number in the accessible name) so the bar never overflows.
    ? h('a', { class: 'wb-header-phone inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-(--wb-radius) px-2 text-sm font-semibold hover:bg-black/5', href: `tel:${phoneText.replace(/[^\d+]/g, '')}`, 'aria-label': phoneText },
        icon('phone', 'h-4 w-4 shrink-0'), h('span', { class: 'hidden lg:inline', ...ctx.field(s, 'phone') }, ctx.text(s, 'phone', asL(s.props.phone))))
    : null;
  // With a phone in the bar, the CTA waits for desktop widths (the menu already links to the page); no phone = unchanged.
  const barCta = phoneText && cta ? h('span', { class: 'hidden lg:inline-flex' }, cta) : cta;
  const menuPhone = phoneText
    ? h('a', { class: 'inline-flex min-h-11 items-center gap-2 rounded-(--wb-radius) px-3 py-2 text-sm font-semibold hover:bg-black/5', href: `tel:${phoneText.replace(/[^\d+]/g, '')}` }, icon('phone', 'h-4 w-4 shrink-0'), phoneText)
    : null;
  const brandLink = h('a', { class: 'flex items-center gap-2 font-heading text-lg font-bold', href: pagePath(site, '', ctx.locale, ctx.target) },
    logo ? image(ctx, s, { ...logo, priority: false }, 'logo', 'h-8 w-auto', '160px') : null,
    h('span', ctx.field(s, 'logoText'), ctx.text(s, 'logoText', brand)));
  const menu = h('details', { class: 'wb-menu relative md:hidden' },
    h('summary', { class: 'flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-(--wb-radius) ring-1 ring-black/10', 'aria-label': 'Menu' },
      h('svg', { class: 'h-5 w-5', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'aria-hidden': 'true' }, h('path', { d: 'M4 7h16M4 12h16M4 17h16' }))),
    // Wide enough for a two-word Russian call to action on one line, never wider than the phone screen.
    h('div', { class: 'absolute right-0 mt-2 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-(--wb-radius) bg-background p-3 text-text shadow-xl ring-1 ring-black/10' }, links, menuPhone, langs, cta));
  const attrs = { id: s.attrs.id || undefined, 'data-wb-section': ctx.editable ? s.id : undefined };
  if (s.variant === 'centered') {
    // Brand in the middle, navigation on the left, language + action on the right (editorial / boutique).
    return h('header', { class: cx('wb-header sticky top-0 z-40 border-b border-black/5 backdrop-blur', BG[s.style.background], s.attrs.className), ...attrs },
      h('div', { class: cx(CONTAINER, 'flex min-h-16 items-center justify-between gap-4 md:grid md:min-h-20 md:grid-cols-[1fr_auto_1fr]') },
        h('nav', { class: 'hidden items-center gap-1 md:flex', 'aria-label': 'Main' }, links),
        brandLink,
        h('div', { class: 'hidden items-center justify-end gap-3 md:flex' }, phone, langs, barCta),
        menu));
  }
  if (s.variant === 'floating') {
    // Rounded floating bar with a soft shadow; navigation centred between brand and action.
    return h('header', { class: cx('wb-header sticky top-0 z-40 px-3 pt-3', s.attrs.className), ...attrs },
      h('div', { class: cx('mx-auto flex min-h-14 w-full max-w-(--wb-container) items-center justify-between gap-4 rounded-full px-4 shadow-lg ring-1 ring-black/5 backdrop-blur sm:px-6', BG[s.style.background]) },
        brandLink,
        h('nav', { class: 'hidden flex-1 items-center justify-center gap-1 md:flex', 'aria-label': 'Main' }, links),
        h('div', { class: 'hidden items-center gap-3 md:flex' }, phone, langs, barCta),
        menu));
  }
  return h('header', { class: cx('wb-header sticky top-0 z-40 border-b border-black/5 backdrop-blur', BG[s.style.background], s.attrs.className), ...attrs },
    h('div', { class: cx(CONTAINER, 'flex min-h-16 items-center justify-between gap-4') },
      brandLink,
      h('nav', { class: 'hidden items-center gap-1 md:flex', 'aria-label': 'Main' }, links),
      h('div', { class: 'hidden items-center gap-3 md:flex' }, phone, langs, barCta),
      menu));
};

const footerLink = (s: Section, ctx: RenderCtx, l: unknown, path: string, cls: string) => {
  const link = asLink(l);
  if (!link) return null;
  return h('a', { class: cls, href: ctx.href(link.href), ...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, ctx.text(s, path, link.label));
};

const footer: Renderer = (s, ctx) => {
  const columns = asArr(s.props.columns);
  const org = ctx.site.seo.organization;
  const year = new Date(ctx.site.meta.updatedAt || Date.now()).getFullYear();
  const attrs = { id: s.attrs.id || undefined, 'data-wb-section': ctx.editable ? s.id : undefined };
  const copyright = h('p', null, `© ${year} ${ctx.site.meta.name}`);
  if (s.variant === 'minimal') {
    // One quiet row: brand, every link inline, legal line.
    return h('footer', { class: cx('wb-footer', BG[s.style.background], 'py-(--wb-space-sm)', s.attrs.className), ...attrs },
      h('div', { class: cx(CONTAINER, 'flex flex-col gap-6 py-4 md:flex-row md:items-center md:justify-between') },
        h('p', { class: 'font-heading text-lg font-bold' }, ctx.site.meta.name),
        // Link groups stay labelled (the column titles), each group inline.
        h('nav', { class: 'flex flex-wrap gap-x-8 gap-y-2', 'aria-label': 'Footer' },
          columns.map((c, ci) => h('div', { class: 'flex flex-wrap items-center gap-x-4' },
            ctx.str(asL(c.title)) ? h('p', { class: 'text-xs font-semibold uppercase tracking-wider opacity-70' }, ctx.text(s, `columns.${ci}.title`, asL(c.title))) : null,
            h('ul', { class: cx('flex flex-wrap gap-x-4 text-sm', mutedCls(s)) },
              asArr(c.links).map((l, li) => h('li', null, footerLink(s, ctx, l, `columns.${ci}.links.${li}.label`, 'inline-flex min-h-11 items-center hover:underline'))))))),
        h('div', { class: cx('flex flex-col gap-1 text-xs md:text-right', mutedCls(s)) }, copyright, para(s, ctx, 'legal', ''))));
  }
  if (s.variant === 'statement') {
    // Large closing statement, contacts and link columns in a row underneath.
    return h('footer', { class: cx('wb-footer', BG[s.style.background], 'py-(--wb-space-lg)', s.attrs.className), ...attrs },
      h('div', { class: CONTAINER },
        para(s, ctx, 'text', 'max-w-4xl font-heading text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl'),
        h('div', { class: 'mt-14 grid grid-cols-1 gap-10 border-t border-current/15 pt-10 sm:grid-cols-2 lg:grid-cols-4' },
          h('div', null,
            h('p', { class: 'font-heading text-lg font-bold' }, ctx.site.meta.name),
            org.email || org.phone || org.address
              ? h('address', { class: cx('mt-3 space-y-1 text-sm not-italic', mutedCls(s)) },
                  org.address ? h('p', null, org.address) : null,
                  org.phone ? h('p', null, h('a', { href: `tel:${org.phone.replace(/[^\d+]/g, '')}`, class: 'hover:underline' }, org.phone)) : null,
                  org.email ? h('p', null, h('a', { href: `mailto:${org.email}`, class: 'hover:underline' }, org.email)) : null)
              : null),
          columns.map((c, ci) =>
            h('div', null,
              h('p', { class: 'text-sm font-semibold uppercase tracking-wider', ...ctx.field(s, `columns.${ci}.title`) }, ctx.text(s, `columns.${ci}.title`, asL(c.title))),
              h('ul', { class: cx('mt-3 space-y-2 text-sm', mutedCls(s)) },
                asArr(c.links).map((l, li) => h('li', null, footerLink(s, ctx, l, `columns.${ci}.links.${li}.label`, 'hover:underline'))))))),
        h('div', { class: cx('mt-10 flex flex-col gap-2 text-xs sm:flex-row sm:justify-between', mutedCls(s)) }, copyright, para(s, ctx, 'legal', ''))));
  }
  return h('footer', { class: cx('wb-footer', BG[s.style.background], 'py-(--wb-space-md)', s.attrs.className), ...attrs },
    h('div', { class: CONTAINER },
      h('div', { class: 'grid grid-cols-1 gap-10 md:grid-cols-4' },
        h('div', { class: 'md:col-span-2' },
          h('p', { class: 'font-heading text-xl font-bold' }, ctx.site.meta.name),
          para(s, ctx, 'text', cx('mt-3 max-w-md text-sm leading-relaxed', mutedCls(s))),
          org.email || org.phone || org.address
            ? h('address', { class: cx('mt-4 space-y-1 text-sm not-italic', mutedCls(s)) },
                org.address ? h('p', null, org.address) : null,
                org.phone ? h('p', null, h('a', { href: `tel:${org.phone.replace(/[^\d+]/g, '')}`, class: 'hover:underline' }, org.phone)) : null,
                org.email ? h('p', null, h('a', { href: `mailto:${org.email}`, class: 'hover:underline' }, org.email)) : null)
            : null),
        columns.map((c, ci) =>
          h('div', null,
            h('p', { class: 'text-sm font-semibold uppercase tracking-wider', ...ctx.field(s, `columns.${ci}.title`) }, ctx.text(s, `columns.${ci}.title`, asL(c.title))),
            h('ul', { class: cx('mt-3 space-y-2 text-sm', mutedCls(s)) },
              asArr(c.links).map((l, li) => {
                const link = asLink(l);
                if (!link) return null;
                return h('li', null, h('a', { class: 'hover:underline', href: ctx.href(link.href), ...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, ctx.text(s, `columns.${ci}.links.${li}.label`, link.label)));
              }))))),
      h('div', { class: cx('mt-10 flex flex-col gap-2 border-t border-current/10 pt-6 text-xs sm:flex-row sm:justify-between', mutedCls(s)) },
        copyright,
        para(s, ctx, 'legal', ''))));
};

// ---------------------------------------------------------------- hero

/**
 * Hero with tabs (variant "tabs"): text and tab buttons on the left (42 %), the active tab's photo with
 * technical annotations on the right (58 %). Tabs are native radio inputs + CSS (tailwind.input.css,
 * .wb-tabs): they switch without JavaScript (demo, editor canvas and every export), with arrow keys and by
 * touch. Phones: heading, description, photo, tabs; annotations are hidden on narrow photos.
 */
const TAB_NOTE_POS = ['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'];
function heroTabs(s: Section, ctx: RenderCtx): VNode {
  const tabs = asArr(s.props.tabs).slice(0, 4);
  if (!tabs.length) {
    // No tabs yet (variant just switched on): the same 42/58 layout with the hero's own text, buttons and image.
    const img = asImg(s.props.image);
    return shell(s, ctx, h('div', { class: 'grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-x-14' },
      h('div', null,
        para(s, ctx, 'eyebrow', 'mb-5 font-mono text-xs uppercase tracking-[0.14em] text-accent'),
        heading(s, ctx, 'heading', { preferH1: true, className: '!font-medium' }),
        para(s, ctx, 'subheading', cx('mt-6 max-w-xl text-lg leading-relaxed', mutedCls(s))),
        h('div', { class: 'mt-8 flex flex-wrap gap-3' }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary'))),
      img ? image(ctx, s, { ...img, priority: img.priority !== false }, 'image', 'aspect-[16/10] h-auto w-full object-cover ring-1 ring-current/15', '(min-width: 1024px) 58vw, 100vw') : null),
    { className: 'wb-hero' });
  }
  const name = `wbt-${s.id}`;
  const mono = 'font-mono text-xs uppercase tracking-[0.14em]';
  const text = h('div', { class: 'lg:col-start-1 lg:row-start-1 lg:self-end' },
    para(s, ctx, 'eyebrow', cx('mb-5 text-accent', mono)),
    heading(s, ctx, 'heading', { preferH1: true, className: '!font-medium' }),
    para(s, ctx, 'subheading', cx('mt-6 max-w-xl text-lg leading-relaxed', mutedCls(s))));
  const media = h('div', { class: 'lg:col-start-2 lg:row-span-2 lg:row-start-1' },
    tabs.map((t, i) => {
      const img = asImg(t.image);
      const notes = asArr(t.notes).slice(0, 4);
      return h('figure', { class: 'wb-tab-media relative', 'data-tab': String(i) },
        img ? image(ctx, s, { ...img, priority: i === 0 }, `tabs.${i}.image`, 'aspect-[16/10] h-auto w-full object-cover ring-1 ring-current/15', '(min-width: 1024px) 58vw, 100vw') : null,
        notes.length ? h('ul', { class: 'hidden sm:block', 'aria-label': ctx.str(asL(t.label)) || undefined },
          notes.map((n, k) => h('li', { class: cx('absolute max-w-[45%] bg-background/85 px-3 py-2 ring-1 ring-accent/40 backdrop-blur-sm', TAB_NOTE_POS[k]) },
            h('span', { class: cx('block text-accent', mono), ...ctx.field(s, `tabs.${i}.notes.${k}.label`) }, ctx.text(s, `tabs.${i}.notes.${k}.label`, asL(n.label))),
            h('span', { class: 'mt-1 block font-mono text-sm', ...ctx.field(s, `tabs.${i}.notes.${k}.value`) }, ctx.text(s, `tabs.${i}.notes.${k}.value`, asL(n.value)))))) : null);
    }));
  const panel = h('div', { class: 'lg:col-start-1 lg:row-start-2 lg:self-start' },
    h('div', { class: 'flex flex-wrap gap-2' },
      tabs.map((t, i) => h('label', { for: `${name}-${i}`, 'data-tab': String(i), class: cx('wb-tab-label inline-flex min-h-11 cursor-pointer items-center px-4 py-2 ring-1 ring-current/30 transition', mono), ...ctx.field(s, `tabs.${i}.label`) }, ctx.text(s, `tabs.${i}.label`, asL(t.label))))),
    tabs.map((t, i) => {
      const link = asLink(t.link);
      return h('div', { class: 'wb-tab-text mt-6', 'data-tab': String(i) },
        h('p', { class: 'font-heading text-xl font-medium', ...ctx.field(s, `tabs.${i}.title`) }, ctx.text(s, `tabs.${i}.title`, asL(t.title))),
        h('p', { class: cx('mt-3 leading-relaxed', mutedCls(s)), ...ctx.field(s, `tabs.${i}.text`) }, ctx.text(s, `tabs.${i}.text`, asL(t.text))),
        link && ctx.str(link.label) ? h('a', { class: 'mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline', href: ctx.href(link.href), ...ctx.field(s, `tabs.${i}.link.label`) }, ctx.text(s, `tabs.${i}.link.label`, link.label), ' →') : null);
    }));
  return shell(s, ctx, h('div', { class: 'wb-tabs' },
    tabs.map((_, i) => h('input', { type: 'radio', name, id: `${name}-${i}`, class: 'wb-tab-input', checked: i === 0 ? true : undefined })),
    h('div', { class: 'wb-tabs-grid grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-x-14 lg:gap-y-10' }, text, media, panel)),
  { className: 'wb-hero' });
}

/**
 * Hero "photo-panel": a large photo (≈ 64 % of the width) with a calm coloured panel beside it holding the
 * heading and the buttons; edge to edge on desktop, the panel goes under the photo on phones.
 */
function heroPhotoPanel(s: Section, ctx: RenderCtx): VNode {
  const img = asImg(s.props.image);
  return h('section', { class: cx('wb-section wb-hero', s.attrs.className), id: s.attrs.id || undefined, 'data-wb-section': ctx.editable ? s.id : undefined },
    h('div', { class: 'grid grid-cols-1 lg:min-h-[34rem] lg:grid-cols-[minmax(0,64fr)_minmax(0,36fr)]' },
      img ? image(ctx, s, { ...img, priority: img.priority !== false }, 'image', 'aspect-[4/3] h-full w-full object-cover lg:aspect-auto', '(min-width: 1024px) 64vw, 100vw') : h('div', { class: 'aspect-[4/3] bg-surface lg:aspect-auto' }),
      h('div', { class: 'flex flex-col justify-center bg-surface px-6 py-12 sm:px-12 lg:px-16' },
        para(s, ctx, 'eyebrow', 'mb-5 text-sm font-semibold uppercase tracking-widest text-accent'),
        heading(s, ctx, 'heading', { preferH1: true, className: '!font-normal lg:text-7xl' }),
        para(s, ctx, 'subheading', cx('mt-6 max-w-md text-lg leading-relaxed', mutedCls(s))),
        h('div', { class: 'mt-10 flex flex-wrap gap-3' }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary')))));
}

const hero: Renderer = (s, ctx) => {
  if (s.variant === 'tabs') return heroTabs(s, ctx);
  if (s.variant === 'photo-panel') return heroPhotoPanel(s, ctx);
  const img = asImg(s.props.image);
  // The hero image is the LCP candidate: eager + fetchpriority=high unless explicitly turned off.
  const lcp = img ? { ...img, priority: (s.props.image as { priority?: unknown }).priority !== false } : undefined;
  const center = s.variant === 'centered' || s.style.align === 'center';
  // Text over a photo sits on a dark overlay regardless of the section background token.
  if (s.variant === 'image-bg' && lcp) s = { ...s, style: { ...s.style, background: 'dark' } };
  // Editorial is rendered before the default text block, which would otherwise take the page's only H1.
  if (s.variant === 'editorial') {
    // Oversized headline across the full width; supporting copy and actions beside a wide image.
    return shell(s, ctx, [
      para(s, ctx, 'eyebrow', 'mb-6 text-sm font-semibold uppercase tracking-widest text-accent'),
      heading(s, ctx, 'heading', { preferH1: true, className: 'max-w-5xl text-5xl sm:text-6xl lg:text-7xl' }),
      h('div', { class: 'mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-end' },
        h('div', null,
          para(s, ctx, 'subheading', cx('text-lg leading-relaxed', mutedCls(s))),
          h('div', { class: 'mt-8 flex flex-wrap gap-3' }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary'))),
        lcp ? image(ctx, s, lcp, 'image', 'aspect-[16/9] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 60vw, 100vw') : null),
    ], { className: 'wb-hero' });
  }
  const text = h('div', { class: cx('max-w-2xl', center && 'mx-auto text-center') },
    // Over a photo the accent colour can lose contrast against the dark overlay: use a light eyebrow there.
    para(s, ctx, 'eyebrow', cx('mb-4 text-sm font-semibold uppercase tracking-widest', s.variant === 'image-bg' && lcp ? 'text-white/90' : 'text-accent')),
    heading(s, ctx, 'heading', { preferH1: true }),
    para(s, ctx, 'subheading', cx('mt-6 text-lg leading-relaxed sm:text-xl', mutedCls(s))),
    h('div', { class: cx('mt-8 flex flex-wrap gap-3', center && 'justify-center') }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary')));

  if (s.variant === 'image-bg' && lcp) {
    return h('section', { class: cx('wb-section wb-hero relative isolate overflow-hidden bg-dark text-on-dark', s.attrs.className), id: s.attrs.id || undefined, 'data-wb-section': ctx.editable ? s.id : undefined },
      image(ctx, s, lcp, 'image', 'absolute inset-0 -z-10 h-full w-full object-cover', '100vw'),
      h('div', { class: 'absolute inset-0 -z-10 bg-black/55', 'aria-hidden': 'true' }),
      h('div', { class: cx(CONTAINER, 'flex min-h-[70vh] items-center py-(--wb-space-xl)') }, text));
  }
  if (s.variant === 'centered' || !lcp) return shell(s, ctx, [text, lcp ? h('div', { class: 'mt-12' }, image(ctx, s, lcp, 'image', 'mx-auto h-auto w-full max-w-5xl rounded-(--wb-radius) shadow-xl', '(min-width: 1024px) 1024px, 100vw')) : null], { className: 'wb-hero' });
  return shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 items-center gap-10 lg:grid-cols-2' },
      text,
      image(ctx, s, lcp, 'image', 'h-auto w-full rounded-(--wb-radius) object-cover shadow-xl', '(min-width: 1024px) 50vw, 100vw')),
    { className: 'wb-hero' });
};

// ---------------------------------------------------------------- content sections

const logos: Renderer = (s, ctx) =>
  shell(s, ctx, [
    para(s, ctx, 'heading', cx('mb-6 text-center text-sm font-semibold uppercase tracking-widest', mutedCls(s))),
    h('ul', { class: 'flex flex-wrap items-center justify-center gap-x-10 gap-y-6' },
      asArr(s.props.items).map((it, i) => {
        const img = asImg(it.image);
        return h('li', { class: cx('text-lg font-semibold opacity-80', mutedCls(s)) },
          img ? image(ctx, s, img, `items.${i}.image`, 'h-8 w-auto opacity-80 grayscale', '160px') : h('span', ctx.field(s, `items.${i}.name`), ctx.text(s, `items.${i}.name`, asL(it.name))));
      })),
  ]);

const features: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cardCls(s) },
          h('div', { class: cx('mb-4 inline-flex h-11 w-11 items-center justify-center rounded-(--wb-radius)', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, icon(it.icon)),
          h('h3', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, `items.${i}.title`) }, ctx.text(s, `items.${i}.title`, asL(it.title))),
          has(ctx, it.text) ? h('p', { class: cx('mt-2 leading-relaxed', mutedCls(s)), ...ctx.field(s, `items.${i}.text`) }, ctx.text(s, `items.${i}.text`, asL(it.text))) : null))),
  ]);

const stats: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('dl', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: cx('flex flex-col-reverse gap-1 border-l-2 pl-5', isDarkBg(s) ? 'border-white/40' : 'border-primary') },
          h('dt', { class: cx('text-sm leading-snug', mutedCls(s)), ...ctx.field(s, `items.${i}.label`) }, ctx.text(s, `items.${i}.label`, asL(it.label))),
          h('dd', { class: 'font-heading text-4xl font-bold tracking-tight', ...ctx.field(s, `items.${i}.value`) }, ctx.text(s, `items.${i}.value`, asL(it.value)))))),
  ]);

const about: Renderer = (s, ctx) => {
  const img = asImg(s.props.image);
  const body = h('div', null,
    para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'),
    heading(s, ctx),
    paragraphs(s, ctx, 'body', cx('mt-6 space-y-4 text-lg leading-relaxed', mutedCls(s))),
    h('div', { class: 'mt-8' }, button(s, ctx, 'cta', 'secondary')));
  if (!img) return shell(s, ctx, h('div', { class: cx('max-w-3xl', s.style.align === 'center' && 'mx-auto text-center') }, body));
  const pic = image(ctx, s, img, 'image', 'h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 50vw, 100vw');
  return shell(s, ctx, h('div', { class: 'grid grid-cols-1 items-center gap-12 lg:grid-cols-2' }, s.variant === 'image-left' ? [pic, body] : [body, pic]));
};

const services: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) => {
        const link = asLink(it.link);
        return h('li', { class: cx(cardCls(s), 'flex flex-col overflow-hidden p-0') },
          image(ctx, s, asImg(it.image), `items.${i}.image`, 'aspect-[3/2] h-auto w-full object-cover', '(min-width: 1024px) 33vw, 100vw'),
          h('div', { class: 'flex flex-1 flex-col p-6' },
            has(ctx, it.icon) || !asImg(it.image) ? h('div', { class: 'mb-3 text-primary' }, icon(it.icon)) : null,
            h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, `items.${i}.title`) }, ctx.text(s, `items.${i}.title`, asL(it.title))),
            has(ctx, it.text) ? h('p', { class: cx('mt-2 flex-1 leading-relaxed', mutedCls(s)), ...ctx.field(s, `items.${i}.text`) }, ctx.text(s, `items.${i}.text`, asL(it.text))) : null,
            link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, `items.${i}.link.label`, link.label), ' →') : null));
      })),
  ]);

const gallery: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', null,
          h('figure', null,
            image(ctx, s, asImg(it.image), `items.${i}.image`, 'aspect-[4/3] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 33vw, 50vw'),
            has(ctx, it.caption) ? h('figcaption', { class: cx('mt-2 text-sm', mutedCls(s)), ...ctx.field(s, `items.${i}.caption`) }, ctx.text(s, `items.${i}.caption`, asL(it.caption))) : null)))),
  ]);

const collectionSection = (kind: 'catalog' | 'news'): Renderer => (s, ctx) => {
  const colId = typeof s.props.collection === 'string' ? s.props.collection : kind === 'news' ? 'news' : 'products';
  const col = ctx.site.collections.find((c) => c.id === colId);
  const limit = typeof s.props.limit === 'number' ? s.props.limit : 6;
  const all = asLink(s.props.allLink);
  const cards = collectionLoop(ctx, col, limit, (it) =>
    h('li', { class: cx(cardCls(s), 'flex flex-col overflow-hidden p-0') },
      it.image('image', 'aspect-[3/2] h-auto w-full object-cover'),
      h('div', { class: 'flex flex-1 flex-col p-6' },
        kind === 'news'
          ? h('p', { class: cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s)) }, it.text('publishedAt'))
          : h('p', { class: 'text-xs font-semibold uppercase tracking-wider text-accent' }, it.text('category')),
        h('h3', { class: 'mt-2 font-heading text-lg font-semibold' }, h('a', { class: 'hover:underline', href: it.href }, it.text('title'))),
        h('p', { class: cx('mt-2 flex-1 text-sm leading-relaxed', mutedCls(s)) }, it.text('summary')),
        kind === 'catalog' && s.props.showPrice !== false ? h('p', { class: 'mt-4 font-semibold' }, it.text('price')) : null)));
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    col ? h('ul', { class: cols(s, 4) }, cards) : h('p', { class: mutedCls(s) }, `Collection "${colId}" not found`),
    all && ctx.str(all.label) ? h('div', { class: 'mt-10' }, button(s, ctx, 'allLink', 'secondary')) : null,
  ]);
};

const testimonials: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 3) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cardCls(s) },
          h('figure', null,
            h('blockquote', { class: 'text-lg leading-relaxed', ...ctx.field(s, `items.${i}.quote`) }, '“', ctx.text(s, `items.${i}.quote`, asL(it.quote)), '”'),
            h('figcaption', { class: 'mt-4 text-sm' },
              h('span', { class: 'font-semibold', ...ctx.field(s, `items.${i}.author`) }, ctx.text(s, `items.${i}.author`, asL(it.author))),
              has(ctx, it.role) ? h('span', { class: cx('block', mutedCls(s)), ...ctx.field(s, `items.${i}.role`) }, ctx.text(s, `items.${i}.role`, asL(it.role))) : null))))),
  ]);

const pricing: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) => {
        const featured = it.featured === true;
        const link = asLink(it.cta);
        const lines = ctx.str(asL(it.features)).split('\n').map((l) => l.trim()).filter(Boolean);
        return h('li', { class: cx(cardCls(s), 'flex flex-col', featured && 'ring-2 ring-primary') },
          h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, `items.${i}.name`) }, ctx.text(s, `items.${i}.name`, asL(it.name))),
          h('p', { class: 'mt-4 flex items-baseline gap-1' },
            h('span', { class: 'font-heading text-4xl font-bold', ...ctx.field(s, `items.${i}.price`) }, ctx.text(s, `items.${i}.price`, asL(it.price))),
            has(ctx, it.period) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, `items.${i}.period`, asL(it.period))) : null),
          h('ul', { class: 'mt-6 flex-1 space-y-2 text-sm' },
            lines.map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-5 w-5 shrink-0')), l))),
          link && ctx.str(link.label)
            ? h('a', { class: cx('mt-8 inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) px-5 py-3 font-semibold', featured ? 'bg-primary text-on-primary' : 'ring-1 ring-primary text-primary'), href: ctx.href(link.href) }, ctx.text(s, `items.${i}.cta.label`, link.label))
            : null);
      })),
  ]);

const team: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: 'text-center' },
          image(ctx, s, asImg(it.photo), `items.${i}.photo`, 'mx-auto aspect-square h-auto w-40 rounded-full object-cover', '160px'),
          h('h3', { class: 'mt-4 font-heading text-lg font-semibold', ...ctx.field(s, `items.${i}.name`) }, ctx.text(s, `items.${i}.name`, asL(it.name))),
          h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, `items.${i}.role`) }, ctx.text(s, `items.${i}.role`, asL(it.role)))))),
  ]);

const faq: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: ctx.str(asL(it.q)), acceptedAnswer: { '@type': 'Answer', text: ctx.str(asL(it.a)) } })),
  };
  return shell(s, ctx, [
    sectionIntro(s, ctx),
    h('div', { class: 'mx-auto max-w-3xl divide-y divide-current/10' },
      items.map((it, i) =>
        h('details', { class: 'group py-4' },
          h('summary', { class: 'flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold' },
            h('span', ctx.field(s, `items.${i}.q`), ctx.text(s, `items.${i}.q`, asL(it.q))),
            h('span', { class: 'transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
          h('p', { class: cx('mt-3 leading-relaxed', mutedCls(s)), ...ctx.field(s, `items.${i}.a`) }, ctx.text(s, `items.${i}.a`, asL(it.a)))))),
    items.length ? h('script', { type: 'application/ld+json' }, raw(jsonLd(ld))) : null,
  ]);
};

const cta: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: cx('flex flex-col gap-6', s.style.align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-center md:justify-between') },
      h('div', { class: 'max-w-2xl' }, heading(s, ctx), para(s, ctx, 'text', cx('mt-3 text-lg', mutedCls(s)))),
      h('div', { class: 'flex flex-wrap gap-3' }, button(s, ctx, 'cta'), button(s, ctx, 'secondaryCta', 'secondary'))));

// ---------------------------------------------------------------- contact form


const contact: Renderer = (s, ctx) => {
  const formId = typeof s.props.form === 'string' ? s.props.form : 'contact';
  const form = ctx.site.forms.find((f) => f.id === formId);
  const org = ctx.site.seo.organization;
  const field = (name: string, label: string, el: VNode, span = false) => h('div', { class: cx('flex flex-col gap-1.5', span && 'sm:col-span-2') }, h('label', { class: 'text-sm font-medium', for: `${formId}-${name}` }, label), el);
  const input = 'min-h-11 w-full rounded-(--wb-radius) border border-black/15 bg-background px-3 py-2 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';
  const buildForm = (wide: boolean) => form
    ? h('form', {
        class: cx('wb-form grid gap-4', wide && 'sm:grid-cols-2'),
        method: 'post',
        action: formAction(ctx, form.endpoint),
        'data-wb-form': form.id,
        'data-wb-mailto': ctx.target === 'html' && !form.endpoint ? org.email || form.notifyEmail : undefined,
        'data-wb-success': ctx.str(form.successMessage) || 'Thank you!',
        'data-wb-csrf': ctx.target === 'next' ? 'fetch' : undefined,
        novalidate: true,
      },
        ctx.target === 'php' ? raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>">') : null,
        h('input', { type: 'hidden', name: '_form', value: form.id }),
        h('input', { type: 'hidden', name: '_ts', value: ctx.target === 'php' ? raw('<?= time() ?>') : '0' }),
        h('div', { class: 'wb-hp', 'aria-hidden': 'true' }, h('label', { for: `${formId}-website` }, 'Website'), h('input', { id: `${formId}-website`, type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' })),
        form.fields.map((f) => {
          const id = `${formId}-${f.name}`;
          const label = ctx.str(f.label) + (f.required ? ' *' : '');
          const common = { id, name: f.name, required: f.required || undefined, maxlength: f.maxLength, class: input };
          if (f.type === 'textarea') return field(f.name, label, h('textarea', { ...common, rows: 5 }), wide);
          if (f.type === 'select') return field(f.name, label, h('select', common, (f.options ?? []).map((o) => h('option', { value: o }, (f.optionLabels?.[o] && ctx.str(f.optionLabels[o])) || o))));
          if (f.type === 'checkbox')
            return h('div', { class: cx('flex items-start gap-3', wide && 'sm:col-span-2') }, h('input', { id, name: f.name, type: 'checkbox', required: f.required || undefined, class: 'mt-1 h-5 w-5 accent-primary' }), h('label', { for: id, class: 'text-sm' }, label));
          return field(f.name, label, h('input', { ...common, type: f.type, autocomplete: f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : f.name === 'name' ? 'name' : undefined }));
        }),
        h('button', { type: 'submit', class: cx('inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary transition hover:brightness-110', wide && 'sm:col-span-2 sm:justify-self-start') }, ctx.str(form.submitLabel) || 'Send'),
        h('p', { class: cx('wb-form-status text-sm', wide && 'sm:col-span-2'), role: 'status', 'aria-live': 'polite' }))
    : h('p', { class: mutedCls(s) }, `Form "${formId}" not found`);
  const formEl = buildForm(false);
  const info = (ic: string, label: string, href?: string) => h('li', { class: 'flex items-start gap-3' }, h('span', { class: 'text-primary' }, icon(ic, 'h-5 w-5')), href ? h('a', { class: 'hover:underline', href }, label) : h('span', null, label));
  const infos = [
    org.email ? ['mail', org.email, `mailto:${org.email}`] as const : null,
    org.phone ? ['phone', org.phone, `tel:${org.phone.replace(/[^\d+]/g, '')}`] as const : null,
    org.address ? ['pin', org.address, undefined] as const : null,
  ].filter((x) => x !== null);
  if (s.variant === 'centered') {
    return shell(s, ctx,
      h('div', { class: 'mx-auto max-w-2xl' },
        h('div', { class: 'text-center' }, heading(s, ctx), para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s)))),
        h('div', { class: cx(cardCls(s), 'mt-10 sm:p-10') }, formEl),
        infos.length ? h('ul', { class: cx('mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm', mutedCls(s)) }, infos.map(([ic, label, href]) => info(ic, label, href))) : null));
  }
  if (s.variant === 'cards') {
    return shell(s, ctx, [
      sectionIntro(s, ctx),
      infos.length
        ? h('ul', { class: 'mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3' },
            infos.map(([ic, label, href]) =>
              h('li', { class: cx(cardCls(s), 'flex items-center gap-4') },
                h('span', { class: cx('inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, icon(ic, 'h-5 w-5')),
                href ? h('a', { class: 'break-words font-semibold hover:underline', href }, label) : h('span', { class: 'font-semibold' }, label))))
        : null,
      h('div', { class: cx(cardCls(s), 'sm:p-10') }, buildForm(true)),
    ]);
  }
  return shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 gap-12 lg:grid-cols-2' },
      h('div', null,
        heading(s, ctx),
        para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))),
        h('ul', { class: 'mt-8 space-y-4' }, infos.map(([ic, label, href]) => info(ic, label, href)))),
      h('div', { class: cardCls(s) }, formEl)));
};

// ---------------------------------------------------------------- registry of renderers

export const RENDERERS: Record<Section['type'], Renderer> = {
  header, hero, logos, features, stats, about, services, gallery,
  catalog: collectionSection('catalog'), news: collectionSection('news'),
  testimonials, pricing, team, faq, cta, contact, footer,
  quiz, curriculum, schedule, links, search, process: processNumbered, columns: columnsSection, status: statusBoard, shop, selection,
};

export function renderSection(s: Section, ctx: RenderCtx): VNode {
  if (s.hidden) return null;
  const r = VARIANT_RENDERERS[s.type]?.[s.variant] ?? RENDERERS[s.type];
  try {
    const out = r(s, ctx);
    // In-app canvas and template demo only: invented figures, reviews and client names are labelled.
    if (ctx.target === 'preview' && isDemo(s) && (s.type === 'stats' || s.type === 'testimonials' || s.type === 'logos')) {
      const label = DEMO_LABEL[ctx.locale === 'ru' ? 'ru' : 'en'][s.type];
      return [h('div', { class: 'wb-demo-label', style: 'display:flex;justify-content:center;background:#FEF3C7;color:#78350F;padding:4px 12px;font:600 12px/1.4 system-ui,sans-serif', 'data-wb-demo-label': s.id }, `⚑ ${label}`), out];
    }
    return out;
  } catch (e) {
    return h('div', { class: 'p-4 text-sm text-red-700', role: 'alert' }, `Section ${s.type} failed to render: ${(e as Error).message}`);
  }
}

/** JSON for <script type="application/ld+json">, safe against </script> injection. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

