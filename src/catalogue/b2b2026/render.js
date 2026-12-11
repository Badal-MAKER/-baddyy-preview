// Универсальный рендерер пакета b2b2026: один вариант hero-секции рисует многостраничный B2B-сайт.
// Страница определяется ctx.page.slug ('' — главная). Движок параметризован spec (контент + палитра),
// переносится в Next-экспорт через toString(). Лид-форма — контракт v1 через ctx.lead (data-lead).
export function makeB2BRenderer(h, raw, styles, script, spec, rate) {
  return (section, ctx) => {
    const ru = ctx.locale === 'ru';
    const t = (pair) => (Array.isArray(pair) ? (ru ? pair[1] : pair[0]) : pair);
    const p = section.props || {};
    const site = ctx.site;
    const view = ctx.page.slug || '';
    const node = (tag, path, pair, attrs = {}, ...children) =>
      h(tag, { ...ctx.field(section, path), ...attrs }, ctx.text(section, path, t(pair)), ...children);
    const pairOr = (key, fallback) => (p[key] !== undefined ? p[key] : fallback);

    const group = (id) =>
      (site.collections.find((c) => c.id === id)?.items || [])
        .filter((row) => !row.draft)
        .map((row) => ({ ...row.data, id: row.slug, title: ctx.str(row.data.title), summary: ctx.str(row.data.summary), note: ctx.str(row.data.note), label: ctx.str(row.data.label), catLabel: ctx.str(row.data.catLabel), metric: ctx.str(row.data.metric), tags: ctx.str(row.data.tags), days: ctx.str(row.data.days) }));
    const logos = group('trust').map((row) => row.title);
    const money = (rub) => {
      if (ctx.locale === 'ru') return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(Number(rub) || 0);
      const usd = Math.round(((Number(rub) || 0) * rate) / 10) * 10;
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
    };

    const lead = ctx.lead('brief');
    const other = ru ? 'en' : 'ru';
    const base = other === site.meta.defaultLocale ? '' : '/' + other;
    const langHref = ctx.target === 'next' && base ? base : base + '/';
    const langSwitch = site.meta.locales.includes(other)
      ? h('a', { href: langHref, lang: other, hreflang: other, class: 'b2b-btn b2b-btn-ghost', style: 'padding:8px 13px;font-size:12px' }, other.toUpperCase())
      : null;
    const navLinks = (site.navigation || []).map((item) => h('a', { href: ctx.href(item.href) }, ctx.str(item.label)));

    const rawPair = (pair) => [pair?.en ?? pair?.[0] ?? '', pair?.ru ?? pair?.[1] ?? ''];
    const calcSectionSpec = spec.home.find((s) => s.kind === 'calc') || Object.values(spec.pages).map((pg) => pg.sections.find((s) => s.kind === 'calc')).find(Boolean);
    const cfgPayload = {
      id: spec.id, locale: ctx.locale, rate,
      avgCheck: calcSectionSpec?.avgCheck ?? 0, minClients: calcSectionSpec?.minClients ?? 2,
      roiText: rawPair(calcSectionSpec?.roiText),
      minNote: rawPair(calcSectionSpec?.minNote),
      summaryPrefix: rawPair(['Estimate from the site: ', 'Расчёт с сайта: ']),
      sending: rawPair(spec.cta.sending),
      clientsForms: ru ? { one: 'клиента', few: 'клиентов', many: 'клиентов' } : { one: 'client', other: 'clients' },
    };

    // ---------- Визуальные мокапы hero (чистая графика, без фото) ----------
    const visualDashboard = () =>
      h('div', { class: 'b2b-mock b2b-mock-dashboard', 'aria-hidden': 'true' },
        h('div', { class: 'b2b-mock-top' }, h('span', null), h('span', null), h('span', null)),
        h('div', { class: 'b2b-mock-body' },
          h('div', { class: 'b2b-mock-side' }, ...Array.from({ length: 5 }, (_, i) => h('i', { style: 'width:' + (56 - i * 6) + '%' }))),
          h('div', { class: 'b2b-mock-main' },
            h('div', { class: 'b2b-mock-kpis' },
              h('div', null, h('small', null, t(['MRR', 'MRR'])), h('strong', null, '$84K'), h('em', { class: 'up' }, '▲ 18%')),
              h('div', null, h('small', null, t(['Automation rate', 'Автоматизация'])), h('strong', null, '92%'), h('em', { class: 'up' }, '▲ 6%'))),
            h('div', { class: 'b2b-mock-chart' },
              ...[38, 55, 42, 70, 58, 82, 64, 90, 76, 96].map((v) => h('i', { style: 'height:' + v + '%' }))),
            h('div', { class: 'b2b-mock-row' },
              h('span', { class: 'b2b-mock-chip' }, '⚡ ' + t(['12,480 tasks automated today', '12 480 задач автоматизировано сегодня'])),
              h('span', { class: 'b2b-mock-chip b2b-mock-chip-live' }, h('i', null), t(['live', 'онлайн']))))));

    const visualEditorial = () =>
      h('div', { class: 'b2b-mock b2b-mock-editorial', 'aria-hidden': 'true' },
        h('div', { class: 'b2b-ed-quote' }, '“', t(['Clarity is the rarest currency in business.', 'Ясность — самая редкая валюта в бизнесе.'])),
        h('div', { class: 'b2b-ed-stats' },
          h('div', null, h('strong', null, '340+'), h('span', null, t(['engagements delivered', 'проектов выполнено']))),
          h('div', null, h('strong', null, '$2.1B'), h('span', null, t(['client value created', 'стоимости создано клиентам']))),
          h('div', null, h('strong', null, '96%'), h('span', null, t(['clients return', 'клиентов возвращаются'])))));

    const visualPlant = () =>
      h('div', { class: 'b2b-mock b2b-mock-plant', 'aria-hidden': 'true' },
        h('div', { class: 'b2b-plant-grid' },
          ...[
            ['CNC', '5-axis'], ['WELD', 'ISO 3834'], ['COAT', 'e-coat'], ['QC', 'CMM 0.01'],
            ['ASM', 'line 4'], ['PACK', 'auto'],
          ].map((c) => h('div', { class: 'b2b-plant-cell' }, h('b', null, c[0]), h('span', null, c[1])))),
        h('div', { class: 'b2b-plant-gauges' },
          h('div', { class: 'b2b-gauge' }, h('svg', { viewBox: '0 0 40 40' }, h('circle', { cx: 20, cy: 20, r: 16 }), h('circle', { class: 'val', cx: 20, cy: 20, r: 16, style: 'stroke-dasharray:88 100' })), h('span', null, t(['OEE 88%', 'OEE 88%']))),
          h('div', { class: 'b2b-gauge' }, h('svg', { viewBox: '0 0 40 40' }, h('circle', { cx: 20, cy: 20, r: 16 }), h('circle', { class: 'val', cx: 20, cy: 20, r: 16, style: 'stroke-dasharray:97 100' })), h('span', null, t(['On-time 97%', 'В срок 97%']))),
          h('div', { class: 'b2b-gauge' }, h('svg', { viewBox: '0 0 40 40' }, h('circle', { cx: 20, cy: 20, r: 16 }), h('circle', { class: 'val', cx: 20, cy: 20, r: 16, style: 'stroke-dasharray:99.9 100;stroke-dashoffset:-12' })), h('span', null, t(['Defects 0.1%', 'Брак 0.1%'])))));

    const visualNetwork = () =>
      h('div', { class: 'b2b-mock b2b-mock-network', 'aria-hidden': 'true' },
        h('svg', { class: 'b2b-net-svg', viewBox: '0 0 320 200' },
          h('path', { d: 'M20 150 Q90 60 160 100 T300 40', class: 'b2b-net-route' }),
          h('path', { d: 'M20 150 Q140 170 240 150 T300 40', class: 'b2b-net-route alt' }),
          ...[[20, 150], [160, 100], [300, 40], [240, 150], [90, 70]].map((pt) => h('circle', { cx: pt[0], cy: pt[1], r: 5, class: 'b2b-net-node' }))),
        h('div', { class: 'b2b-net-card' },
          h('div', { class: 'b2b-net-live' }, h('i', null), t(['LIVE TRACKING', 'ОТСЛЕЖИВАНИЕ ОНЛАЙН'])),
          h('strong', null, 'JKT → SIN · 4D 6H'),
          h('span', null, t(['1,240 TEU · on schedule', '1 240 TEU · по расписанию']))));

    const photoUrl = (key) => ctx.asset('/assets/img/' + spec.id + '-' + key + '.webp');
    const photoImg = (key, extra) => (key && spec.photos && spec.photos[key]
      ? h('img', { src: photoUrl(key), alt: t(spec.photos[key]), width: 1280, height: 720, decoding: 'async', ...extra })
      : null);
    const visualPhoto = () =>
      h('div', { class: 'b2b-mock b2b-mock-photo' }, photoImg(spec.heroPhoto, { loading: 'eager', fetchpriority: 'high' }));

    const heroVisuals = { dashboard: visualDashboard, editorial: visualEditorial, plant: visualPlant, network: visualNetwork, photo: visualPhoto };

    // ---------- Общие блоки ----------
    const navbar = () =>
      h('header', { class: 'b2b-navbar' },
        h('div', { class: 'container b2b-nav-inner' },
          h('a', { href: ctx.href('/'), class: 'b2b-brand' }, h('span', { class: 'b2b-brand-mark', 'aria-hidden': 'true' }), spec.brandShort),
          h('nav', { class: 'b2b-nav-links', 'aria-label': t(['Main navigation', 'Главная навигация']) }, ...navLinks),
          h('div', { style: 'display:flex;align-items:center;gap:10px' },
            langSwitch,
            h('a', { href: ctx.href('/contact'), class: 'b2b-btn b2b-btn-primary b2b-nav-cta' }, t(spec.navCta))),
          h('button', { type: 'button', class: 'b2b-burger', 'data-b2b-burger': '', 'aria-label': t(['Menu', 'Меню']), 'aria-expanded': 'false' }, '☰')),
        h('nav', { class: 'b2b-drawer', 'data-b2b-drawer': '', 'aria-label': t(['Mobile navigation', 'Мобильная навигация']) },
          ...navLinks,
          h('a', { href: ctx.href('/contact'), class: 'b2b-btn b2b-btn-primary' }, t(spec.navCta))));

    const hero = () =>
      h('section', { class: 'b2b-hero', id: 'top' },
        h('div', { class: 'container b2b-hero-grid' },
          h('div', null,
            h('div', { class: 'b2b-pill' }, h('span', { class: 'b2b-live', 'aria-hidden': 'true' }), node('span', 'pill', pairOr('pill', spec.hero.pill))),
            h('h1', ctx.field(section, 'heading'),
              ctx.text(section, 'heading', t(pairOr('heading', spec.hero.h1a))),
              h('span', { class: 'b2b-gradient' }, ctx.text(section, 'gradientHeading', t(pairOr('gradientHeading', spec.hero.h1b))))),
            node('p', 'subheading', pairOr('subheading', spec.hero.sub), { class: 'b2b-hero-sub' }),
            h('div', { class: 'b2b-hero-actions' },
              h('a', { href: ctx.href(spec.hero.ctaPrimaryHref), class: 'b2b-btn b2b-btn-primary' }, t(spec.hero.ctaPrimary)),
              h('a', { href: ctx.href(spec.hero.ctaSecondaryHref), class: 'b2b-btn b2b-btn-secondary' }, t(spec.hero.ctaSecondary))),
            h('div', { class: 'b2b-metrics' },
              ...spec.hero.metrics.map((m) => h('div', { class: 'b2b-metric' },
                h('strong', { 'data-b2b-count': '', 'data-value': t(m.value) }, t(m.value)),
                h('span', null, t(m.label)))))),
          h('div', { class: 'b2b-showcase' },
            (heroVisuals[spec.heroVisual] || visualDashboard)(),
            h('div', { class: 'b2b-kpi' },
              h('div', null,
                node('div', 'kpiCaption', spec.hero.kpi.caption, { class: 'b2b-kpi-caption' }),
                node('div', 'kpiValue', spec.hero.kpi.value, { class: 'b2b-kpi-value' })),
              node('span', 'kpiTag', spec.hero.kpi.tag, { class: 'b2b-kpi-tag' })))));

    const pageHead = (pg) =>
      h('section', { class: 'b2b-page-head' },
        h('div', { class: 'container' },
          h('div', { class: 'b2b-pill' }, h('span', { class: 'b2b-live', 'aria-hidden': 'true' }), t(pg.eyebrow)),
          h('h1', null, t(pg.title)),
          h('p', null, t(pg.sub))));

    const trust = () =>
      h('div', { class: 'b2b-trust' },
        h('div', { class: 'container b2b-trust-row' },
          node('span', 'trustLabel', spec.trust.label, { class: 'b2b-trust-label' }),
          h('div', { class: 'b2b-trust-logos' }, ...logos.map((logo) => h('span', null, logo)))));

    const head = (sec, eyebrowPath, headingPath, headingPair, introPath, introPair, extra) =>
      h('div', { class: 'b2b-head' },
        h('div', null, node('span', eyebrowPath, sec.eyebrow, { class: 'b2b-eyebrow' }), node('h2', headingPath, headingPair)),
        introPair ? node('p', introPath, introPair) : null,
        extra || null);

    // ---------- Секции ----------
    const servicesSection = (sec) => {
      const services = group('services').map((row) => ({ ...row, tags: String(row.tags || '').split('|').filter(Boolean) }));
      return h('section', { class: 'b2b-section', id: 'services' },
        h('div', { class: 'container' },
          head(sec, 'services.eyebrow', 'services.heading', sec.heading, 'services.intro', sec.intro),
          h('div', { class: 'b2b-services' },
            ...services.map((row) => h('article', { class: 'b2b-service' },
              row.photo ? h('div', { class: 'b2b-service-photo' }, photoImg(row.photo, { loading: 'lazy' })) : null,
              h('div', null,
                row.photo ? null : h('div', { class: 'b2b-service-icon', 'aria-hidden': 'true' }, row.icon || '✦'),
                h('h3', null, row.title),
                h('p', null, row.summary),
                h('div', { class: 'b2b-tags' }, ...row.tags.map((tagText) => h('span', null, tagText)))),
              h('div', { class: 'b2b-service-foot' },
                row.price ? h('span', { class: 'b2b-price' }, (ru ? 'от ' : 'from ') + money(row.price)) : h('span', null),
                h('a', { href: ctx.href('/contact'), class: 'b2b-btn b2b-btn-secondary b2b-select' }, t(sec.selectLabel))))))));
    };

    const casesSection = (sec) => {
      const cases = group('cases');
      return h('section', { class: 'b2b-section', id: 'cases' },
        h('div', { class: 'container' },
          head(sec, 'cases.eyebrow', 'cases.heading', sec.heading, 'cases.intro', sec.intro || null,
            h('div', { class: 'b2b-filters', role: 'group', 'aria-label': t(['Filter cases', 'Фильтр кейсов']) },
              h('button', { type: 'button', class: 'b2b-filter active', 'data-b2b-filter': 'all' }, t(sec.filterAll)),
              ...sec.filters.map((f) => h('button', { type: 'button', class: 'b2b-filter', 'data-b2b-filter': f.key }, t(f.label))))),
          h('div', { class: 'b2b-cases' },
            ...cases.map((row) => h('article', { class: 'b2b-case', 'data-b2b-case': row.cat || '' },
              row.photo ? h('div', { class: 'b2b-case-photo' }, photoImg(row.photo, { loading: 'lazy' })) : null,
              h('div', { class: 'b2b-case-body' },
                h('div', { class: 'b2b-case-top' },
                  h('span', { class: 'b2b-case-cat' }, row.catLabel),
                  h('span', { class: 'b2b-case-roi' }, row.metric)),
                h('h3', null, row.title),
                h('p', null, row.summary)))))));
    };

    const calcSection = (sec) => {
      const modules = group('calc-modules');
      const pace = group('calc-pace');
      return h('section', { class: 'b2b-section', id: 'calculator' },
        h('div', { class: 'container' },
          h('div', { class: 'b2b-calc-wrap' },
            h('div', { class: 'b2b-calc-grid' },
              h('div', null,
                node('span', 'calc.eyebrow', sec.eyebrow, { class: 'b2b-eyebrow' }),
                node('h2', 'calc.heading', sec.heading),
                node('p', 'calc.intro', sec.intro),
                h('div', { class: 'b2b-calc-options' },
                  ...modules.map((row, i) => h('button', {
                    type: 'button', class: 'b2b-calc-check' + (i === 0 ? ' selected' : ''),
                    'data-b2b-module': '', 'data-price': row.price, 'aria-pressed': i === 0 ? 'true' : 'false',
                  },
                    h('div', { class: 'b2b-calc-check-head' }, h('span', null, (row.icon ? row.icon + ' ' : '') + row.title), h('span', null, money(row.price))),
                    h('small', null, row.note)))),
                h('div', { class: 'b2b-pace-row' },
                  node('span', 'calc.paceLabel', sec.paceLabel),
                  h('div', { class: 'b2b-speed', role: 'group', 'aria-label': t(['Launch pace', 'Темп запуска']) },
                    ...pace.map((row) => h('button', {
                      type: 'button', class: 'b2b-speed-btn' + (row.mult === 1 ? ' active' : ''),
                      'data-b2b-pace': '', 'data-mult': row.mult, 'data-days': row.days,
                    }, row.label))))),
              h('div', { class: 'b2b-calc-result' },
                h('div', null,
                  node('div', 'calc.estimateLabel', sec.estimateLabel, { class: 'b2b-estimate-label' }),
                  h('div', { class: 'b2b-total', 'data-b2b-total': '' }, ''),
                  h('div', { class: 'b2b-timeline' },
                    node('span', 'calc.timelineLabel', sec.timelineLabel), ' ',
                    h('b', { 'data-b2b-days': '' }, '')),
                  h('div', { class: 'b2b-roi' },
                    h('b', null, t(sec.roiIntro), ' '),
                    h('span', { 'data-b2b-roi': '' }, '')),
                  h('div', { class: 'b2b-calc-note', 'data-b2b-calc-note': '', 'aria-live': 'polite' }, '')),
                h('div', null,
                  h('a', { href: ctx.href('/contact'), class: 'b2b-btn b2b-btn-primary', style: 'width:100%', 'data-b2b-calc-cta': '' }, t(sec.cta))))))));
    };

    const specsSection = (sec) =>
      h('section', { class: 'b2b-section', id: 'capabilities' },
        h('div', { class: 'container' },
          head(sec, 'specs.eyebrow', 'specs.heading', sec.heading, 'specs.intro', sec.intro),
          h('div', { class: 'b2b-spec-table', role: 'table' },
            h('div', { class: 'b2b-spec-row b2b-spec-head', role: 'row' },
              h('span', { role: 'columnheader' }, t(['Capability', 'Компетенция'])),
              h('span', { role: 'columnheader' }, t(['Specification', 'Спецификация'])),
              h('span', { role: 'columnheader' }, t(['Note', 'Примечание']))),
            ...sec.rows.map((row) => h('div', { class: 'b2b-spec-row', role: 'row' },
              h('span', { role: 'cell' }, t(row.title)),
              h('strong', { role: 'cell' }, t(row.value)),
              h('span', { role: 'cell' }, t(row.note))))),
          h('div', { class: 'b2b-certs' },
            ...sec.certs.map((c) => h('span', { class: 'b2b-cert' }, '✓ ', t(c))))));

    const lanesSection = (sec) =>
      h('section', { class: 'b2b-section', id: 'lanes' },
        h('div', { class: 'container' },
          head(sec, 'lanes.eyebrow', 'lanes.heading', sec.heading, 'lanes.intro', sec.intro),
          h('div', { class: 'b2b-lane-stats' },
            ...sec.stats.map((s) => h('div', { class: 'b2b-lane-stat' },
              h('strong', { 'data-b2b-count': '', 'data-value': t(s.value) }, t(s.value)),
              h('span', null, t(s.label))))),
          h('div', { class: 'b2b-lanes' },
            ...sec.rows.map((row) => h('article', { class: 'b2b-lane' },
              h('div', { class: 'b2b-lane-route' },
                h('b', null, t(row.from)), h('span', { class: 'b2b-lane-arrow', 'aria-hidden': 'true' }, '⟶'), h('b', null, t(row.to)),
                h('em', { class: 'b2b-lane-tag' }, t(row.tag))),
              h('div', { class: 'b2b-lane-meta' },
                h('span', null, t(row.time)),
h('strong', null, money(row.price) + ' ' + t(sec.unitLabel))))))));

    const stepsSection = (sec) =>
      h('section', { class: 'b2b-section', id: 'process' },
        h('div', { class: 'container' },
          head(sec, 'steps.eyebrow', 'steps.heading', sec.heading, 'steps.intro', sec.intro),
          h('div', { class: 'b2b-steps' },
            ...sec.rows.map((row, i) => h('article', { class: 'b2b-step' },
              h('span', { class: 'b2b-step-num', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
              h('h3', null, t(row.title)),
              h('p', null, t(row.summary)))))));

    // Тарифы с переключателем месяц/год
    const pricingSection = (sec) => {
      const d = sec.data;
      return h('section', { class: 'b2b-section', id: 'pricing' },
        h('div', { class: 'container' },
          head(sec, 'pricing.eyebrow', 'pricing.heading', d.heading, 'pricing.intro', d.intro,
            h('div', { class: 'b2b-billing', role: 'group', 'aria-label': t(['Billing period', 'Период оплаты']) },
              h('button', { type: 'button', class: 'b2b-speed-btn active', 'data-b2b-billing': 'monthly' }, t(d.monthlyLabel)),
              h('button', { type: 'button', class: 'b2b-speed-btn', 'data-b2b-billing': 'annual' }, t(d.annualLabel)),
              h('span', { class: 'b2b-billing-note' }, t(d.annualNote)))),
          h('div', { class: 'b2b-pricing' },
            ...d.tiers.map((tier) => h('article', { class: 'b2b-tier' + (tier.hot ? ' hot' : '') },
              tier.hot ? h('span', { class: 'b2b-tier-flag' }, t(['Popular', 'Популярный'])) : null,
              h('h3', null, t(tier.name)),
              h('p', { class: 'b2b-tier-blurb' }, t(tier.blurb)),
              h('div', { class: 'b2b-tier-price' },
                h('strong', { 'data-b2b-price-monthly': money(tier.monthly), 'data-b2b-price-annual': money(Math.round(tier.annual / 12)) }, money(tier.monthly))),
                h('span', { class: 'b2b-tier-per' }, t(['per month', 'в месяц'])),
              h('ul', null, ...tier.features.map((f) => h('li', null, t(f)))),
              h('a', { href: ctx.href('/contact'), class: 'b2b-btn ' + (tier.hot ? 'b2b-btn-primary' : 'b2b-btn-secondary'), style: 'width:100%' }, t(tier.cta)))))));
    };

    // Insight-центр: гейт на скачивание отчёта (email → «PDF отправлен»)
    const insightsSection = (sec) => {
      const d = sec.data;
      return h('section', { class: 'b2b-section', id: 'insights' },
        h('div', { class: 'container' },
          head(sec, 'insights.eyebrow', 'insights.heading', d.heading, 'insights.intro', d.intro),
          h('div', { class: 'b2b-insights' },
            ...d.rows.map((row, i) => h('article', { class: 'b2b-insight' },
              h('div', { class: 'b2b-insight-top' },
                h('span', { class: 'b2b-insight-tag' }, t(row.tag)),
                h('span', { class: 'b2b-insight-date' }, t(row.date))),
              h('h3', null, t(row.title)),
              h('p', null, t(row.summary)),
              h('button', { type: 'button', class: 'b2b-btn b2b-btn-secondary b2b-select', 'data-b2b-gate': String(i) }, t(row.cta)),
              h('div', { class: 'b2b-gate', 'data-b2b-gate-panel': String(i) },
                h('strong', null, t(d.gateHeading)),
                h('p', null, t(d.gateText)),
                h('form', { class: 'b2b-gate-form', 'data-b2b-gate-form': '' },
                  h('input', { type: 'email', name: 'email', required: true, placeholder: t(d.gatePlaceholder), 'aria-label': t(d.gatePlaceholder) }),
                  h('button', { type: 'submit', class: 'b2b-btn b2b-btn-primary' }, t(d.gateCta))),
                h('div', { class: 'b2b-gate-success', 'data-b2b-gate-success': '', role: 'status' }, t(d.gateSuccess))))))));
    };

    // Новостная лента
    const newsSection = (sec) => {
      const d = sec.data;
      return h('section', { class: 'b2b-section', id: 'news' },
        h('div', { class: 'container' },
          head(sec, 'news.eyebrow', 'news.heading', d.heading, 'news.intro', d.intro),
          h('div', { class: 'b2b-news' },
            ...d.rows.map((row) => h('article', { class: 'b2b-news-row' },
              h('div', { class: 'b2b-news-meta' },
                h('span', { class: 'b2b-insight-date' }, t(row.date)),
                h('span', { class: 'b2b-news-tag' }, t(row.tag))),
              h('div', null,
                h('h3', null, t(row.title)),
                h('p', null, t(row.summary))))))));
    };

    // Конфигуратор мгновенной сметы
    const quoteSection = (sec) => {
      const d = sec.data;
      return h('section', { class: 'b2b-section', id: 'quote' },
        h('div', { class: 'container' },
          h('div', { class: 'b2b-calc-wrap' },
            h('div', { class: 'b2b-calc-grid' },
              h('div', null,
                node('span', 'quote.eyebrow', d.eyebrow, { class: 'b2b-eyebrow' }),
                node('h2', 'quote.heading', d.heading),
                node('p', 'quote.intro', d.intro),
                ...d.rows.map((row, ri) => h('label', { class: 'b2b-quote-row' },
                  h('span', null, t(row.label)),
                  h('select', { 'data-b2b-quote-select': '', 'data-row': String(ri) },
                    ...row.options.map((opt, oi) => h('option', { value: String(opt.mult), selected: oi === 0 }, t(opt.label)))))),
                h('div', { class: 'b2b-quote-volumes', role: 'radiogroup', 'aria-label': t(d.volumeLabel) },
                  node('span', 'quote.volumeLabel', d.volumeLabel),
                  ...d.volumes.map((v, i) => h('label', { class: 'b2b-quote-volume' + (i === 0 ? ' active' : '') },
                    h('input', { type: 'radio', name: 'b2b-volume', value: String(v.mult), checked: i === 0 }),
                    h('span', null, t(v.label)))))),
              h('div', { class: 'b2b-calc-result' },
                h('div', null,
                  node('div', 'quote.estimateLabel', d.estimateLabel, { class: 'b2b-estimate-label' }),
                  h('div', { class: 'b2b-total', 'data-b2b-quote-total': '', 'data-base': d.basePrice }, ''),
                  h('div', { class: 'b2b-calc-note' }, t(d.note))),
                h('div', null,
                  h('a', { href: ctx.href('/contact'), class: 'b2b-btn b2b-btn-primary', style: 'width:100%' }, t(d.cta))))))));
    };

    // Виджет трекинга груза
    const trackSection = (sec) => {
      const d = sec.data;
      return h('section', { class: 'b2b-section', id: 'tracking' },
        h('div', { class: 'container' },
          h('div', { class: 'b2b-calc-wrap' },
            head(sec, 'track.eyebrow', 'track.heading', d.heading, 'track.intro', d.intro),
            h('form', { class: 'b2b-track-form', 'data-b2b-track-form': '' },
              h('input', { type: 'text', name: 'track', required: true, placeholder: t(d.placeholder), 'aria-label': t(d.placeholder) }),
              h('button', { type: 'submit', class: 'b2b-btn b2b-btn-primary' }, t(d.cta))),
            h('div', { class: 'b2b-track-result', 'data-b2b-track-result': '', hidden: true },
              h('div', { class: 'b2b-track-stages' },
                ...d.stages.map((stg, i) => h('div', { class: 'b2b-track-stage', 'data-b2b-stage': String(i) },
                  h('span', { class: 'b2b-track-dot', 'aria-hidden': 'true' }),
                  h('span', null, t(stg))))),
              h('div', { class: 'b2b-track-meta' },
                h('span', null, t(d.resultPrefix), ' '),
                h('strong', { 'data-b2b-track-eta': '' }, '—'))),
            h('div', { class: 'b2b-calc-note', 'data-b2b-track-invalid': '' , 'aria-live': 'polite' }, ''))));
    };

    const briefSection = () =>
      h('section', { class: 'b2b-section', id: 'brief' },
        h('div', { class: 'container' },
          h('div', { class: 'b2b-brief-banner' },
            h('div', null,
              node('h2', 'brief.heading', spec.cta.heading),
              node('p', 'brief.text', spec.cta.text)),
            h('form', { class: 'b2b-brief-form', 'data-b2b-form': 'brief', ...(lead ? lead.attrs : {}) },
              ...(lead ? lead.hidden : []),
              h('input', { type: 'text', name: 'name', required: true, maxLength: 120, placeholder: t(spec.cta.namePlaceholder), 'aria-label': t(spec.cta.namePlaceholder), autocomplete: 'name' }),
              h('input', { type: 'text', name: 'contact', required: true, maxLength: 160, placeholder: t(spec.cta.contactPlaceholder), 'aria-label': t(spec.cta.contactPlaceholder), autocomplete: 'tel' }),
              h('input', { type: 'text', name: 'summary', maxLength: 400, placeholder: t(spec.cta.summaryPlaceholder), 'aria-label': t(spec.cta.summaryPlaceholder), 'data-b2b-summary': '' }),
              h('button', { type: 'submit', class: 'b2b-btn-white' }, t(spec.cta.submit)),
              h('div', { class: 'b2b-form-success', 'data-b2b-success': '', role: 'status', 'aria-live': 'polite' }, t(spec.cta.success)),
              h('div', { class: 'b2b-form-error', 'data-b2b-error': '', role: 'alert' }, t(spec.cta.error))))));

    const footerSection = () =>
      h('footer', { class: 'b2b-footer' },
        h('div', { class: 'container b2b-footer-inner' },
          h('div', null, '© ' + new Date().getFullYear() + ' ', node('span', 'footer.note', spec.footer)),
          h('div', { class: 'b2b-footer-links' }, ...navLinks)));

    const renderers = {
      services: servicesSection, cases: casesSection, calc: calcSection,
      specs: specsSection, lanes: lanesSection, steps: stepsSection,
      pricing: pricingSection, insights: insightsSection, news: newsSection,
      quote: quoteSection, track: trackSection,
    };

    const pageContent = view === ''
      ? [hero(), trust(), ...spec.home.map((sec) => (renderers[sec.kind] || (() => null))(sec))]
      : (() => {
          const pg = spec.pages[view];
          if (!pg) return [h('section', { class: 'b2b-section' }, h('div', { class: 'container' }, h('h1', null, t(['Page not found', 'Страница не найдена']))))];
          return [pageHead(pg), ...pg.sections.map((sec) => (renderers[sec.kind] || (() => null))(sec))];
        })();

    const paletteStyle = '--b2b-bg:' + spec.palette.background + ';--b2b-surface:' + spec.palette.surface +
      ';--b2b-text:' + spec.palette.text + ';--b2b-primary:' + spec.palette.primary +
      ';--b2b-accent:' + spec.palette.accent + ';--b2b-muted:' + spec.palette.muted;

    return h('div', {
      class: 'b2b-site' + (spec.dark ? ' b2b-dark' : ''), lang: ctx.locale, 'data-b2b-root': '',
      style: paletteStyle,
      'data-b2b-config': JSON.stringify(cfgPayload),
      'data-wb-section': ctx.editable ? section.id : undefined,
    },
      styles ? h('style', null, raw(styles)) : null,
      navbar(),
      ...pageContent,
      briefSection(),
      footerSection(),
      script ? h('script', null, raw(script)) : null);
  };
}
