import { asArr, asImg, asL, asLink, formAction, h, pagePath, raw, type RenderCtx, type Section, type VNode } from '../../core';
import { headingLevel, icon } from '../../core/sections/kit';

type Renderer = (s: Section, ctx: RenderCtx) => VNode;
type Attrs = Record<string, string | number | boolean | undefined | null>;

const cx = (...a: unknown[]) => a.filter(Boolean).join(' ');
const num = (v: unknown, d: number) => (typeof v === 'number' && isFinite(v) ? v : typeof v === 'string' && v.trim() !== '' && isFinite(+v) ? +v : d);
const lines = (ctx: RenderCtx, v: unknown) => ctx.str(asL(v)).split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
const delay = (n: number): Attrs => ({ 'data-vx-reveal': true, style: `--d:${n}` });

/** Editable text node: the element carries data-wb-field in the studio preview. */
const ed = (tag: string, cls: string | undefined, s: Section, ctx: RenderCtx, path: string, v: unknown, extra: Attrs = {}) =>
  h(tag, { class: cls, ...ctx.field(s, path), ...extra }, ctx.text(s, path, asL(v)));

function link(s: Section, ctx: RenderCtx, v: unknown, path: string, cls: string, extra: Attrs = {}): VNode {
  const l = asLink(v);
  if (!l || !ctx.str(l.label)) return null;
  return h('a', { class: cls || undefined, href: ctx.href(l.href), ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...ctx.field(s, `${path}.label`), ...extra }, ctx.text(s, `${path}.label`, l.label));
}

function root(s: Section, ctx: RenderCtx, tag: string, cls: string, kids: VNode): VNode {
  const r = s.style.responsive;
  return h(tag, {
    id: s.attrs.id || undefined,
    class: cx('vx wb-section', cls, s.attrs.className),
    'data-wb-section': ctx.editable ? s.id : undefined,
    'data-wb-pad-phone': r?.phone?.paddingY,
    'data-wb-pad-tablet': r?.tablet?.paddingY,
    'data-wb-hide-phone': r?.phone?.hidden || undefined,
    'data-wb-hide-tablet': r?.tablet?.hidden || undefined,
    'data-vx-locale': ctx.locale,
    'data-vx-static': ctx.editable || undefined,
  }, kids);
}

const section = (s: Section, ctx: RenderCtx, cls: string, kids: VNode) => root(s, ctx, 'section', cx('vx-sec', cls), h('div', { class: 'vx-wrap' }, kids));

function head(s: Section, ctx: RenderCtx): VNode {
  const lvl = headingLevel(s, ctx);
  return h('div', { class: 'vx-head', ...delay(0) },
    ctx.str(asL(s.props.eyebrow)) ? ed('p', 'vx-eyebrow', s, ctx, 'eyebrow', s.props.eyebrow) : null,
    ed(`h${lvl}`, undefined, s, ctx, 'heading', s.props.heading),
    ctx.str(asL(s.props.intro)) ? ed('p', 'vx-lead', s, ctx, 'intro', s.props.intro) : null);
}

const jsonScript = (data: unknown) =>
  h('script', { type: 'application/json' }, raw(JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)));

export function createVectorRenderers(css: string, js: string) {
  // ------------------------------------------------------------ header (+ styles)
  const header: Renderer = (s, ctx) => {
    const { site } = ctx;
    const logo = asImg(s.props.logo);
    const id = `${s.id}-menu`;
    const home = pagePath(site, '', ctx.locale, ctx.target);
    const items = site.navigation.map((n, i) => ({ n, i, href: ctx.href(n.href), ext: n.external }));
    const nav = items.map(({ n, href, ext }) => h('a', { href, ...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, ctx.str(n.label)));
    const menu = items.map(({ n, href }) => h('a', { href }, ctx.str(n.label)));
    return root(s, ctx, 'header', 'vx-header', [
      raw(`<style>${css}</style>`),
      h('div', { class: 'vx-wrap' },
        h('div', { class: 'vx-bar' },
          h('a', { class: 'vx-logo', href: home, 'aria-label': ctx.str(asL(s.props.logoText)) || site.meta.name },
            logo
              ? h('img', { src: ctx.asset(logo.src), alt: '', width: logo.width, height: logo.height })
              : h('span', { class: 'vx-mark', 'aria-hidden': 'true' }, h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', focusable: 'false' }, h('path', { d: 'M4 6l8 13 8-13' }))),
            h('span', ctx.field(s, 'logoText'), ctx.text(s, 'logoText', asL(s.props.logoText)))),
          h('nav', { class: 'vx-nav', 'aria-label': ctx.locale === 'ru' ? 'Основное меню' : 'Main' }, nav),
          h('div', { class: 'vx-actions' },
            link(s, ctx, s.props.signIn, 'signIn', 'vx-signin'),
            link(s, ctx, s.props.cta, 'cta', 'vx-btn'),
            h('button', { type: 'button', class: 'vx-burger', 'data-vx-burger': true, 'aria-expanded': 'false', 'aria-controls': id, 'aria-label': ctx.locale === 'ru' ? 'Меню' : 'Menu' }, h('span')))),
        ),
      h('div', { class: 'vx-menu', id, hidden: true },
        h('div', { class: 'vx-wrap' }, menu, link(s, ctx, s.props.signIn, 'signIn', 'vx-menu-in'), link(s, ctx, s.props.cta, 'cta', 'vx-btn'))),
    ]);
  };

  // ------------------------------------------------------------ hero
  const hero: Renderer = (s, ctx) => {
    const lvl = headingLevel(s, ctx, true);
    const metrics = asArr(s.props.metrics).slice(0, 2);
    const data = lines(ctx, s.props.chartData).join(',').split(/[,;\s]+/).map(Number).filter((n) => isFinite(n) && n >= 0).slice(0, 24);
    const peak = Math.max(1, ...data);
    const queue = asArr(s.props.queue);
    const trust = lines(ctx, s.props.trust).slice(0, 3);
    const chartLabel = `${ctx.str(asL(s.props.chartTitle))}: ${data.join(', ')}`;
    return section(s, ctx, 'vx-hero', h('div', { class: 'vx-hero-grid' },
      h('div', null,
        h('p', { class: 'vx-badge', ...delay(0) },
          ed('b', undefined, s, ctx, 'badgeTag', s.props.badgeTag), ' ', ed('span', undefined, s, ctx, 'eyebrow', s.props.eyebrow)),
        h(`h${lvl}`, { ...delay(1) },
          h('span', ctx.field(s, 'heading'), ctx.text(s, 'heading', asL(s.props.heading))), ' ',
          h('span', { class: 'vx-hl', ...ctx.field(s, 'headingAccent') }, ctx.text(s, 'headingAccent', asL(s.props.headingAccent)))),
        ed('p', 'vx-sub', s, ctx, 'subheading', s.props.subheading, delay(2)),
        h('div', { class: 'vx-cta', ...delay(3) }, link(s, ctx, s.props.primaryCta, 'primaryCta', 'vx-btn'), link(s, ctx, s.props.secondaryCta, 'secondaryCta', 'vx-btn vx-btn-ghost')),
        trust.length ? h('ul', { class: 'vx-trust', ...delay(4) }, trust.map((t) => h('li', null, icon('check', 'vx-ck'), t))) : null),
      h('div', { class: 'vx-mock', ...delay(2), 'aria-label': ctx.str(asL(s.props.mockTitle)) || undefined },
        h('div', { class: 'vx-mock-top', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), ed('span', undefined, s, ctx, 'mockTitle', s.props.mockTitle)),
        h('dl', { class: 'vx-metrics' }, metrics.map((m, i) => h('div', { class: 'vx-metric' },
          ed('dt', undefined, s, ctx, `metrics.${i}.label`, m.label),
          h('dd', null, h('span', { 'data-vx-counter': true, ...ctx.field(s, `metrics.${i}.value`) }, ctx.text(s, `metrics.${i}.value`, asL(m.value))),
            ctx.str(asL(m.unit)) ? ed('small', undefined, s, ctx, `metrics.${i}.unit`, m.unit) : null)))),
        h('div', { class: 'vx-chart' },
          h('div', { class: 'vx-chart-h' }, ed('span', undefined, s, ctx, 'chartTitle', s.props.chartTitle), ed('span', undefined, s, ctx, 'chartNote', s.props.chartNote)),
          h('div', { class: 'vx-bars', role: 'img', 'aria-label': chartLabel }, data.map((v, i) => h('i', { style: `--h:${Math.max(4, Math.round((v / peak) * 100))}%;--i:${i}` })))),
        h('div', { class: 'vx-queue', 'data-vx-queue': true },
          h('div', { class: 'vx-queue-h' }, ed('span', undefined, s, ctx, 'queueTitle', s.props.queueTitle), h('output', { 'data-vx-count-out': true, 'aria-live': 'polite' }, String(queue.length))),
          queue.map((q, i) => h('div', { class: 'vx-q' },
            h('div', null, ed('strong', undefined, s, ctx, `queue.${i}.title`, q.title), ed('span', undefined, s, ctx, `queue.${i}.meta`, q.meta)),
            h('button', { type: 'button', class: 'vx-btn', 'data-vx-approve': true, ...ctx.field(s, 'approveLabel') }, ctx.text(s, 'approveLabel', asL(s.props.approveLabel))))),
          h('p', { class: 'vx-empty', 'data-vx-empty': true, role: 'status', hidden: queue.length ? true : undefined, ...ctx.field(s, 'emptyText') }, ctx.text(s, 'emptyText', asL(s.props.emptyText)))))));
  };

  // ------------------------------------------------------------ logos marquee
  const logos: Renderer = (s, ctx) => {
    const items = asArr(s.props.items);
    const entry = (it: Record<string, unknown>, i: number, live: boolean) => {
      const img = asImg(it.image);
      const name = ctx.str(asL(it.name));
      return h('li', null, img
        ? h('img', { src: ctx.asset(img.src), alt: live ? name : '', width: img.width, height: img.height, loading: 'lazy', decoding: 'async' })
        : live ? h('span', ctx.field(s, `items.${i}.name`), ctx.text(s, `items.${i}.name`, asL(it.name))) : name);
    };
    const copy = (live: boolean) => h('ul', live ? null : { 'aria-hidden': 'true' }, items.map((it, i) => entry(it, i, live)));
    return section(s, ctx, 'vx-logos', [
      ed('p', undefined, s, ctx, 'heading', s.props.heading, delay(0)),
      h('div', { class: 'vx-marquee', ...delay(1) }, h('div', { class: 'vx-track' }, copy(true), ctx.editable ? null : copy(false))),
    ]);
  };

  // ------------------------------------------------------------ modules (tabs)
  const tabs: Renderer = (s, ctx) => {
    const mods = asArr(s.props.modules);
    const id = (kind: string, i: number) => `${s.id}-${kind}${i}`;
    return section(s, ctx, '', [
      head(s, ctx),
      h('div', { class: 'vx-tabs', role: 'tablist', 'aria-label': ctx.str(asL(s.props.heading)) || undefined, ...delay(1) },
        mods.map((m, i) => h('button', { type: 'button', role: 'tab', class: 'vx-tab', id: id('t', i), 'aria-controls': id('p', i), 'aria-selected': i === 0 ? 'true' : 'false', tabindex: i === 0 ? 0 : -1, ...ctx.field(s, `modules.${i}.name`) }, ctx.text(s, `modules.${i}.name`, asL(m.name))))),
      mods.map((m, i) => h('div', { class: 'vx-panel', role: 'tabpanel', id: id('p', i), 'aria-labelledby': id('t', i), hidden: !ctx.editable && i > 0 ? true : undefined, tabindex: 0 },
        h('div', null,
          ed('h3', undefined, s, ctx, `modules.${i}.title`, m.title),
          ed('p', 'vx-lead', s, ctx, `modules.${i}.text`, m.text),
          h('ul', { class: 'vx-points' }, lines(ctx, m.points).map((p) => h('li', null, icon('check', 'vx-ck'), p)))),
        h('ol', { class: 'vx-flow', 'aria-label': ctx.locale === 'ru' ? 'Схема процесса' : 'Process' }, lines(ctx, m.flow).map((f, k) => h('li', null, h('b', null, String(k + 1)), f))))),
    ]);
  };

  // ------------------------------------------------------------ bento
  const bento: Renderer = (s, ctx) => {
    const items = asArr(s.props.items);
    return section(s, ctx, 'vx-alt', [
      head(s, ctx),
      h('div', { class: 'vx-bento' }, items.map((it, i) => {
        const big = i === 0;
        return h('article', { class: cx('vx-tile', big && 'vx-tile-big'), ...delay(i % 3) },
          big && ctx.str(asL(s.props.bigValue)) ? ed('div', 'vx-big', s, ctx, 'bigValue', s.props.bigValue) : h('span', { class: 'vx-ico' }, icon(it.icon, 'vx-svg')),
          ed('h3', undefined, s, ctx, `items.${i}.title`, it.title),
          ed('p', undefined, s, ctx, `items.${i}.text`, it.text));
      })),
    ]);
  };

  // ------------------------------------------------------------ ROI calculator
  const calculator: Renderer = (s, ctx) => {
    const inputs = asArr(s.props.inputs);
    const consts = asArr(s.props.consts);
    const results = asArr(s.props.results);
    const cfg = {
      currency: ctx.str(asL(s.props.currency)),
      inputs: inputs.map((i) => ({ key: String(i.key ?? ''), format: String(i.format || 'number'), unit: ctx.str(asL(i.unit)) })),
      consts: consts.map((c) => ({ key: String(c.key ?? ''), value: num(c.value, 0) })),
      results: results.map((r) => ({ label: ctx.str(asL(r.label)), formula: String(r.formula ?? ''), format: String(r.format || 'number') })),
    };
    const [main, ...rest] = results;
    const cta = asLink(s.props.cta);
    return section(s, ctx, '', [
      head(s, ctx),
      h('div', { class: 'vx-calc', 'data-vx-calc': true, ...delay(1) },
        h('div', { class: 'vx-inputs' }, inputs.map((i, n) => {
          const id = `${s.id}-in${n}`;
          const min = num(i.min, 0), max = Math.max(min + 1, num(i.max, 100)), step = num(i.step, 1);
          return h('div', { class: 'vx-range' },
            h('label', { for: id }, h('span', ctx.field(s, `inputs.${n}.label`), ctx.text(s, `inputs.${n}.label`, asL(i.label))), h('output', { for: id })),
            h('input', { id, type: 'range', min, max, step, value: Math.min(max, Math.max(min, num(i.value, min))) }),
            h('small', null, h('span', null, String(min)), h('span', null, String(max))));
        })),
        h('div', { class: 'vx-result' },
          main ? h('div', { class: 'vx-main' }, ed('small', undefined, s, ctx, 'results.0.label', main.label), h('output', { 'data-vx-out': true, 'aria-live': 'polite' }, '—')) : null,
          rest.length ? h('dl', null, rest.map((r, k) => h('div', null, ed('dt', undefined, s, ctx, `results.${k + 1}.label`, r.label), h('dd', { 'data-vx-out': true }, '—')))) : null,
          cta && ctx.str(cta.label) ? h('a', { class: 'vx-btn', href: ctx.href(cta.href), 'data-vx-send': true, 'data-vx-prefix': ctx.str(asL(s.props.ctaPrefix)), ...ctx.field(s, 'cta.label') }, ctx.text(s, 'cta.label', cta.label)) : null)),
      jsonScript(cfg),
      ctx.str(asL(s.props.note)) ? ed('p', 'vx-note', s, ctx, 'note', s.props.note) : null,
    ]);
  };

  // ------------------------------------------------------------ case
  const caseStudy: Renderer = (s, ctx) => {
    const kpis = asArr(s.props.kpis);
    const author = ctx.str(asL(s.props.author));
    return section(s, ctx, 'vx-alt', h('div', { class: 'vx-case', ...delay(0) },
      h('figure', null,
        h('blockquote', ctx.field(s, 'quote'), ctx.text(s, 'quote', asL(s.props.quote))),
        h('figcaption', { class: 'vx-who' },
          h('span', { class: 'vx-ava', 'aria-hidden': 'true' }, (author[0] ?? 'V').toUpperCase()),
          h('span', null, ed('b', undefined, s, ctx, 'author', s.props.author), h('br'), ed('span', undefined, s, ctx, 'role', s.props.role), ', ', ed('span', undefined, s, ctx, 'company', s.props.company)))),
      h('div', { class: 'vx-kpis' }, kpis.map((k, i) => h('div', { class: 'vx-kpi' }, ed('b', undefined, s, ctx, `kpis.${i}.value`, k.value), ed('span', undefined, s, ctx, `kpis.${i}.label`, k.label))))));
  };

  // ------------------------------------------------------------ pricing
  const money = (ctx: RenderCtx, str: string, discount: number) => {
    const m = /^(\D*?)(\d[\d\s\u00a0]*(?:[.,]\d+)?)(.*)$/.exec(str.trim());
    if (!m) return str;
    const value = parseFloat(m[2]!.replace(/[\s\u00a0]/g, '').replace(',', '.'));
    const out = Math.round(value * (1 - discount / 100));
    return `${m[1]}${out.toLocaleString(ctx.locale === 'ru' ? 'ru-RU' : 'en-US')}${m[3]}`;
  };
  const pricing: Renderer = (s, ctx) => {
    const plans = asArr(s.props.plans);
    const discount = Math.min(90, Math.max(0, num(s.props.discount, 20)));
    const btn = (key: 'month' | 'year', label: unknown, on: boolean) =>
      h('button', { type: 'button', 'data-vx-period': key, 'aria-pressed': on ? 'true' : 'false' }, ctx.text(s, `${key}Label`, asL(label)), key === 'year' && discount ? h('em', null, `−${discount}%`) : null);
    return section(s, ctx, '', [
      head(s, ctx),
      h('div', { 'data-vx-pricing': true },
        h('div', { class: 'vx-toggle', role: 'group', 'aria-label': ctx.locale === 'ru' ? 'Период оплаты' : 'Billing period', ...delay(1) }, btn('month', s.props.monthLabel, true), btn('year', s.props.yearLabel, false)),
        h('div', { class: 'vx-plans' }, plans.map((p, i) => {
          const price = ctx.str(asL(p.price));
          const pop = p.featured === true;
          return h('article', { class: cx('vx-plan', pop && 'vx-pop'), ...delay(i) },
            pop ? ed('span', 'vx-pop-tag', s, ctx, 'popularLabel', s.props.popularLabel) : null,
            ed('h3', undefined, s, ctx, `plans.${i}.name`, p.name),
            ed('p', 'vx-note-sm', s, ctx, `plans.${i}.text`, p.text),
            h('p', { class: 'vx-price' },
              h('span', { class: 'vx-per-m', ...ctx.field(s, `plans.${i}.price`) }, ctx.text(s, `plans.${i}.price`, asL(p.price))),
              ctx.editable ? null : h('span', { class: 'vx-per-y' }, money(ctx, price, discount)),
              ctx.str(asL(p.period)) ? ed('small', undefined, s, ctx, `plans.${i}.period`, p.period) : null),
            h('ul', null, lines(ctx, p.features).map((f) => h('li', null, icon('check', 'vx-ck'), f))),
            link(s, ctx, p.cta, `plans.${i}.cta`, 'vx-btn'));
        }))),
    ]);
  };

  // ------------------------------------------------------------ security
  const security: Renderer = (s, ctx) =>
    section(s, ctx, 'vx-dark', [
      head(s, ctx),
      h('div', { class: 'vx-sec-grid' }, asArr(s.props.items).map((it, i) => h('article', { class: 'vx-cert', ...delay(i % 4) },
        h('span', { class: 'vx-ico' }, icon(it.icon, 'vx-svg')),
        ed('b', undefined, s, ctx, `items.${i}.title`, it.title),
        ed('p', undefined, s, ctx, `items.${i}.text`, it.text)))),
    ]);

  // ------------------------------------------------------------ faq
  const faq: Renderer = (s, ctx) => {
    const items = asArr(s.props.items);
    const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((it) => ({ '@type': 'Question', name: ctx.str(asL(it.q)), acceptedAnswer: { '@type': 'Answer', text: ctx.str(asL(it.a)) } })) };
    return section(s, ctx, '', [
      head(s, ctx),
      h('div', { class: 'vx-faq', ...delay(1) }, items.map((it, i) => h('details', null,
        h('summary', ctx.field(s, `items.${i}.q`), ctx.text(s, `items.${i}.q`, asL(it.q))),
        ed('p', undefined, s, ctx, `items.${i}.a`, it.a)))),
      items.length ? h('script', { type: 'application/ld+json' }, raw(JSON.stringify(ld).replace(/</g, '\\u003c'))) : null,
    ]);
  };

  // ------------------------------------------------------------ demo form
  const demo: Renderer = (s, ctx) => {
    const formId = typeof s.props.form === 'string' ? s.props.form : 'demo-request';
    const form = ctx.site.forms.find((f) => f.id === formId);
    const org = ctx.site.seo.organization;
    const points = lines(ctx, s.props.points);
    const fieldNode = (f: NonNullable<typeof form>['fields'][number]) => {
      const id = `${formId}-${f.name}`;
      const label = ctx.str(f.label) + (f.required ? ' *' : '');
      const err = h('p', { class: 'vx-err', id: `${id}-err`, 'aria-live': 'polite' });
      const common = { id, name: f.name, required: f.required || undefined, maxlength: f.maxLength, 'aria-describedby': `${id}-err` };
      if (f.type === 'checkbox') return h('div', { class: 'vx-check' }, h('input', { ...common, type: 'checkbox' }), h('div', null, h('label', { for: id }, label), err));
      const control = f.type === 'textarea' ? h('textarea', { ...common, rows: 4 })
        : f.type === 'select' ? h('select', common, (f.options ?? []).map((o) => h('option', { value: o }, (f.optionLabels?.[o] && ctx.str(f.optionLabels[o])) || o)))
        : h('input', { ...common, type: f.type, autocomplete: f.type === 'email' ? 'email' : f.name === 'name' ? 'name' : f.name === 'company' ? 'organization' : undefined });
      return h('div', { class: 'vx-field' }, h('label', { for: id }, label), control, err);
    };
    const formEl = form
      ? h('form', {
          class: 'wb-form vx-form', method: 'post', action: formAction(ctx, form.endpoint), 'data-wb-form': form.id,
          'data-wb-mailto': ctx.target === 'html' && !form.endpoint ? org.email || form.notifyEmail : undefined,
          'data-wb-success': ctx.str(form.successMessage) || 'Thank you!', 'data-wb-csrf': ctx.target === 'next' ? 'fetch' : undefined, novalidate: true,
        },
        ctx.target === 'php' ? raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>">') : null,
        h('input', { type: 'hidden', name: '_form', value: form.id }),
        h('input', { type: 'hidden', name: '_ts', value: ctx.target === 'php' ? raw('<?= time() ?>') : '0' }),
        h('div', { class: 'wb-hp', 'aria-hidden': 'true' }, h('label', { for: `${formId}-website` }, 'Website'), h('input', { id: `${formId}-website`, type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' })),
        form.fields.map(fieldNode),
        h('button', { type: 'submit', class: 'vx-btn' }, ctx.str(form.submitLabel) || 'Send'),
        h('p', { class: 'wb-form-status vx-status', role: 'status', 'aria-live': 'polite' }))
      : h('p', { class: 'vx-note-sm' }, `Form "${formId}" not found`);
    return section(s, ctx, 'vx-alt', h('div', { class: 'vx-demo' },
      h('div', { ...delay(0) },
        head(s, ctx),
        points.length ? h('ul', null, points.map((p) => h('li', null, icon('check', 'vx-ck'), p))) : null),
      h('div', { class: 'vx-card', ...delay(1) }, formEl)));
  };

  // ------------------------------------------------------------ footer (+ script)
  const footer: Renderer = (s, ctx) => {
    const cols = asArr(s.props.columns);
    const year = new Date(ctx.site.meta.updatedAt || Date.now()).getFullYear();
    const legal = asArr(s.props.legalLinks);
    return root(s, ctx, 'footer', 'vx-footer', [
      h('div', { class: 'vx-wrap' },
        h('div', { class: 'vx-fgrid' },
          h('div', null, h('a', { class: 'vx-logo', href: pagePath(ctx.site, '', ctx.locale, ctx.target) }, h('span', ctx.field(s, 'brand'), ctx.text(s, 'brand', asL(s.props.brand) ?? { und: ctx.site.meta.name }))), ed('p', undefined, s, ctx, 'text', s.props.text)),
          cols.map((c, ci) => h('nav', { 'aria-label': ctx.str(asL(c.title)) || undefined },
            ed('h3', undefined, s, ctx, `columns.${ci}.title`, c.title),
            h('ul', null, asArr(c.links).map((l, li) => {
              const lk = asLink({ ...l, label: l.label });
              return lk ? h('li', null, h('a', { href: ctx.href(lk.href), ...(lk.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, ctx.text(s, `columns.${ci}.links.${li}.label`, lk.label))) : null;
            }))))),
        h('div', { class: 'vx-legal' },
          h('span', null, `© ${year} ${ctx.str(asL(s.props.brand)) || ctx.site.meta.name}. `, ed('span', undefined, s, ctx, 'copyright', s.props.copyright)),
          h('span', null, legal.map((l, i) => link(s, ctx, l, `legalLinks.${i}`, ''))))),
      raw(`<script>(function(){${js}\n})();</script>`),
    ]);
  };

  return { header, hero, logos, tabs, bento, calculator, caseStudy, pricing, security, faq, demo, footer };
}
