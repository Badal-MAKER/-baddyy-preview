// Рендерер AURA STUDIO: один вариант hero-секции отрисовывает весь одностраничный сайт.
// Данные: секция props (простой режим) + коллекции services/cases/calc (гибкий режим).
// Лид-форма — контракт v1 через ctx.lead (в превью демо-поток, в экспортах data-lead).
export function makeAuraRenderer(h, raw, styles, script, spec, rate, avgCheck, minClients) {
  return (section, ctx) => {
    const ru = ctx.locale === 'ru';
    const t = (pair) => (Array.isArray(pair) ? (ru ? pair[1] : pair[0]) : pair);
    const p = section.props || {};
    const site = ctx.site;
    // Редактируемый узел: data-wb-field в студии + локализованный текст.
    // Текст, изменённый владельцем; если его нет — текст шаблона.
    const own = (path, shown) => {
      if (shown && typeof shown === 'object') return shown; // already the owner's prop, with all its languages
      const value = path.split('.').reduce((at, key) => at?.[key], p)?.[ctx.locale];
      return typeof value === 'string' ? value : shown;
    };
    const node = (tag, path, pair, attrs = {}, ...children) =>
      h(tag, { ...ctx.field(section, path), ...attrs }, ctx.text(section, path, own(path, t(pair))), ...children);
    // A heading that holds only its eyebrow ({ eyebrow }) has no text of its own: the template's text stays.
    const pairOr = (key, fallback) => (p[key] !== undefined && (typeof p[key] !== 'object' || Array.isArray(p[key]) || Object.values(p[key]).some((v) => typeof v === 'string')) ? p[key] : fallback);

    const group = (id) =>
      (site.collections.find((c) => c.id === id)?.items || [])
        .filter((row) => !row.draft)
        .map((row) => ({ ...row.data, id: row.slug, title: ctx.str(row.data.title), summary: ctx.str(row.data.summary), note: ctx.str(row.data.note), label: ctx.str(row.data.label), catLabel: ctx.str(row.data.catLabel), roi: ctx.str(row.data.roi), caption: ctx.str(row.data.caption) }));
    const services = group('services').map((row) => ({ ...row, tags: String(row.tags || '').split('|').filter(Boolean) }));
    const cases = group('cases');
    const modules = group('calc-modules');
    const pace = group('calc-pace');
    const media = Object.fromEntries(group('media').map((row) => [row.id, row]));
    const logos = group('trust').map((row) => row.title);
    const metricPairs = Array.isArray(p.metrics) && p.metrics.length ? p.metrics : spec.hero.metrics;
    const metrics = metricPairs.map((m, i) => ({
      value: ctx.text(section, 'metrics.' + i + '.value', t(m.value && m.value.en !== undefined ? [m.value.en, m.value.ru] : [String(m.value ?? ''), String(m.value ?? '')])),
      label: ctx.text(section, 'metrics.' + i + '.label', t(m.label && m.label.en !== undefined ? [m.label.en, m.label.ru] : [String(m.label ?? ''), String(m.label ?? '')])),
    }));

    const img = (photo, slot, attrs = {}) => {
      if (!photo || !photo.src) return null;
      return h('img', { src: ctx.asset(photo.src), alt: ctx.str(photo.alt || ''), width: photo.width, height: photo.height, 'data-aura-slot': slot, ...attrs });
    };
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
      ? h('a', { href: langHref, lang: other, hreflang: other, class: 'aura-btn aura-btn-secondary', style: 'padding:8px 14px;font-size:12px' }, other.toUpperCase())
      : null;

    const nav = site.navigation || [];
    const navLinks = nav.map((item) => h('a', { href: ctx.href(item.href) }, ctx.str(item.label)));
    const drawerLinks = nav.map((item) => h('a', { href: ctx.href(item.href) }, ctx.str(item.label)));
    // Конфиг для клиентского скрипта: обе языковые версии строк, выбор — по cfg.locale.
    const cfgPayload = {
      id: 'aura-studio', locale: ctx.locale, rate, avgCheck, minClients,
      roiText: rawPair(pairOr('calcRoiText', spec.calc.roiText)),
      minModulesNote: rawPair(spec.calc.minModulesNote),
      calcSummaryPrefix: rawPair(['Website estimate: ', 'Расчёт с сайта: ']),
      sending: rawPair(pairOr('sendingText', spec.brief.sending)),
      clientForms: ru ? { one: 'клиента', few: 'клиентов', many: 'клиентов' } : { one: 'client', other: 'clients' },
    };
    function rawPair(pair) { return [pair?.en ?? pair?.[0] ?? '', pair?.ru ?? pair?.[1] ?? '']; }

    const sectionHead = (eyebrowPair, headingPath, headingPair, introPath, introPair, extra = null) =>
      h('div', { class: 'aura-head' },
        h('div', null, node('span', headingPath + '.eyebrow', eyebrowPair, { class: 'aura-eyebrow' }), node('h2', headingPath, headingPair)),
        introPair ? node('p', introPath, introPair) : null,
        extra);

    const navbar = () =>
      h('header', { class: 'aura-navbar' },
        h('div', { class: 'aura-nav-inner' },
          h('a', { href: '#top', class: 'aura-brand' }, h('span', { class: 'aura-brand-icon', 'aria-hidden': 'true' }, '✦'), h('span', null, 'AURA', h('em', null, '.'), 'STUDIO')),
          h('nav', { class: 'aura-nav-links', 'aria-label': t(['Main navigation', 'Главная навигация']) }, ...navLinks),
          h('div', { style: 'display:flex;align-items:center;gap:10px' },
            langSwitch,
            h('a', { href: '#brief', class: 'aura-btn aura-btn-primary aura-nav-cta' }, t(spec.navCta))),
          h('button', { type: 'button', class: 'aura-burger', 'data-aura-burger': '', 'aria-label': t(['Menu', 'Меню']), 'aria-expanded': 'false' }, '☰')),
        h('nav', { class: 'aura-drawer', 'data-aura-drawer': '', 'aria-label': t(['Mobile navigation', 'Мобильная навигация']) },
          ...drawerLinks,
          h('a', { href: '#brief', class: 'aura-btn aura-btn-primary' }, t(spec.navCta))));

    const hero = () =>
      h('section', { class: 'aura-hero', id: 'top' },
        h('div', { class: 'container aura-hero-grid' },
          h('div', null,
            h('div', { class: 'aura-pill' }, h('span', { class: 'aura-live', 'aria-hidden': 'true' }), node('span', 'pill', pairOr('pill', spec.hero.pill))),
            h('h1', ctx.field(section, 'heading'),
              ctx.text(section, 'heading', t(pairOr('heading', spec.hero.h1a))),
              h('span', { class: 'aura-gradient' }, ctx.text(section, 'gradientHeading', t(pairOr('gradientHeading', spec.hero.h1b))))),
            node('p', 'subheading', pairOr('subheading', spec.hero.sub), { class: 'aura-hero-sub' }),
            h('div', { class: 'aura-hero-actions' },
              h('a', { href: '#calculator', class: 'aura-btn aura-btn-primary' }, t(spec.hero.ctaPrimary)),
              h('a', { href: '#cases', class: 'aura-btn aura-btn-secondary' }, t(spec.hero.ctaSecondary))),
            h('div', { class: 'aura-metrics' },
              ...metrics.map((m) => h('div', { class: 'aura-metric' },
                h('strong', null, m.value),
                h('span', null, m.label))))),
          h('div', { class: 'aura-showcase' },
            h('div', { class: 'aura-photo' }, img(p.image, 'hero')),
            h('div', { class: 'aura-kpi' },
              h('div', null,
                node('div', 'kpiCaption', pairOr('kpiCaption', spec.hero.kpiCaption), { class: 'aura-kpi-caption' }),
                node('div', 'kpiValue', pairOr('kpiValue', spec.hero.kpiValue), { class: 'aura-kpi-value' })),
              node('span', 'kpiTag', pairOr('kpiTag', spec.hero.kpiTag), { class: 'aura-kpi-tag' })))));

    const trust = () =>
      h('div', { class: 'aura-trust' },
        h('div', { class: 'container aura-trust-row' },
          node('span', 'trustLabel', pairOr('trustLabel', spec.trust.label), { class: 'aura-trust-label' }),
          h('div', { class: 'aura-trust-logos' }, ...logos.map((logo) => h('span', null, logo)))));

    const servicesSection = () =>
      h('section', { class: 'aura-section', id: 'services' },
        h('div', { class: 'container' },
          sectionHead(spec.services.eyebrow, 'servicesHeading', pairOr('servicesHeading', spec.services.heading), 'servicesIntro', pairOr('servicesIntro', spec.services.intro)),
          h('div', { class: 'aura-services' },
            ...services.map((row, i) => h('article', { class: 'aura-service' },
              h('div', null,
                h('div', { class: 'aura-service-icon ' + ['aura-ic-indigo', 'aura-ic-mint', 'aura-ic-coral'][i % 3], 'aria-hidden': 'true' }, row.icon || '✦'),
                h('h3', null, row.title),
                h('p', null, row.summary),
                h('div', { class: 'aura-tags' }, ...row.tags.map((tagText) => h('span', null, tagText)))),
              h('div', { class: 'aura-service-foot' },
                h('span', { class: 'aura-price' }, (ru ? 'от ' : 'from ') + money(row.price)),
                h('a', { href: '#calculator', class: 'aura-btn aura-btn-secondary aura-select' }, t(spec.services.selectLabel))))))));

    const casesSection = () =>
      h('section', { class: 'aura-section', id: 'cases' },
        h('div', { class: 'container' },
          sectionHead(spec.cases.eyebrow, 'casesHeading', pairOr('casesHeading', spec.cases.heading), null, null,
            h('div', { class: 'aura-filters', role: 'group', 'aria-label': t(['Filter cases', 'Фильтр кейсов']) },
              h('button', { type: 'button', class: 'aura-filter active', 'data-aura-filter': 'all' }, t(pairOr('filterAll', spec.cases.filterAll))),
              h('button', { type: 'button', class: 'aura-filter', 'data-aura-filter': 'web' }, t(pairOr('filterWeb', spec.cases.filterWeb))),
              h('button', { type: 'button', class: 'aura-filter', 'data-aura-filter': 'brand' }, t(pairOr('filterBrand', spec.cases.filterBrand))))),
          h('div', { class: 'aura-cases' },
            ...cases.map((row) => h('article', { class: 'aura-case', 'data-aura-case': row.cat || '' },
              h('div', { class: 'aura-photo' }, img(row.image, row.id)),
              h('div', { class: 'aura-case-body' },
                h('div', { class: 'aura-case-top' },
                  h('span', { class: 'aura-case-cat' }, row.catLabel),
                  h('span', { class: 'aura-case-roi' }, row.roi)),
                h('h3', null, row.title),
                h('p', null, row.summary)))))));

    const calcSection = () =>
      h('section', { class: 'aura-section', id: 'calculator' },
        h('div', { class: 'container' },
          h('div', { class: 'aura-calc-wrap' },
            h('div', { class: 'aura-calc-grid' },
              h('div', null,
                node('span', 'calcHeading.eyebrow', spec.calc.eyebrow, { class: 'aura-eyebrow' }),
                node('h2', 'calcHeading', pairOr('calcHeading', spec.calc.heading)),
                node('p', 'calcIntro', pairOr('calcIntro', spec.calc.intro)),
                h('div', { class: 'aura-calc-options' },
                  ...modules.map((row, i) => h('button', {
                    type: 'button', class: 'aura-calc-check' + (i === 0 ? ' selected' : ''),
                    'data-aura-module': '', 'data-price': row.price, 'aria-pressed': i === 0 ? 'true' : 'false',
                  },
                    h('div', { class: 'aura-calc-check-head' }, h('span', null, (row.icon ? row.icon + ' ' : '') + row.title), h('span', null, money(row.price))),
                    h('small', null, row.note)))),
                h('div', { class: 'aura-pace-row' },
                  node('span', 'paceLabel', pairOr('paceLabel', spec.calc.paceLabel)),
                  h('div', { class: 'aura-speed', role: 'group', 'aria-label': t(['Launch pace', 'Темп запуска']) },
                    ...pace.map((row, i) => h('button', {
                      type: 'button', class: 'aura-speed-btn' + (i === 0 ? ' active' : ''),
                      'data-aura-pace': '', 'data-mult': row.mult, 'data-days': row.days,
                    }, row.label))))),
              h('div', { class: 'aura-calc-result' },
                h('div', null,
                  node('div', 'estimateLabel', pairOr('estimateLabel', spec.calc.estimateLabel), { class: 'aura-estimate-label' }),
                  h('div', { class: 'aura-total', 'data-aura-total': '' }, ''),
                  h('div', { class: 'aura-timeline' },
                    node('span', 'timelineLabel', pairOr('timelineLabel', spec.calc.timelineLabel)), ' ',
                    h('b', { 'data-aura-days': '' }, '')),
                  h('div', { class: 'aura-roi' },
                    h('b', null, t(pairOr('roiIntro', spec.calc.roiIntro)), ' '),
                    h('span', { 'data-aura-roi': '' }, '')),
                  h('div', { class: 'aura-calc-note', 'data-aura-calc-note': '', 'aria-live': 'polite' }, '')),
                h('div', null,
                  h('a', { href: '#brief', class: 'aura-btn aura-btn-primary', style: 'width:100%', 'data-aura-calc-cta': '' }, t(pairOr('calcCta', spec.calc.cta)))))))));

    const studioSection = () =>
      h('section', { class: 'aura-section', id: 'studio' },
        h('div', { class: 'container' },
          sectionHead(spec.studio.eyebrow, 'studioHeading', pairOr('studioHeading', spec.studio.heading), 'studioIntro', pairOr('studioIntro', spec.studio.intro)),
          h('div', { class: 'aura-team-grid' },
            ...['team', 'process'].map((slot) => {
              const row = media[slot];
              return h('figure', { style: 'margin:0' },
                h('div', { class: 'aura-showcase' },
                  h('div', { class: 'aura-photo' }, img(row?.image, slot))),
                row?.caption ? h('figcaption', { class: 'aura-caption' }, row.caption) : null);
            }))));

    const briefSection = () =>
      h('section', { class: 'aura-section', id: 'brief' },
        h('div', { class: 'container' },
          h('div', { class: 'aura-brief-banner' },
            h('div', null,
              node('h2', 'briefHeading', pairOr('briefHeading', spec.brief.heading)),
              node('p', 'briefText', pairOr('briefText', spec.brief.text))),
            h('form', {
              class: 'aura-brief-form', 'data-aura-form': 'brief', ...(lead ? lead.attrs : {}),
            },
              ...(lead ? lead.hidden : []),
              h('input', { type: 'text', name: 'name', required: true, maxLength: 120, placeholder: t(pairOr('namePlaceholder', spec.brief.namePlaceholder)), 'aria-label': t(pairOr('namePlaceholder', spec.brief.namePlaceholder)), autocomplete: 'name' }),
              h('input', { type: 'text', name: 'contact', required: true, maxLength: 160, placeholder: t(pairOr('contactPlaceholder', spec.brief.contactPlaceholder)), 'aria-label': t(pairOr('contactPlaceholder', spec.brief.contactPlaceholder)), autocomplete: 'tel' }),
              h('input', { type: 'text', name: 'summary', maxLength: 400, placeholder: t(pairOr('summaryPlaceholder', spec.brief.summaryPlaceholder)), 'aria-label': t(pairOr('summaryPlaceholder', spec.brief.summaryPlaceholder)), 'data-aura-summary': '' }),
              h('button', { type: 'submit', class: 'aura-btn-white' }, t(pairOr('submitLabel', spec.brief.submit))),
              h('div', { class: 'aura-form-success', 'data-aura-success': '', role: 'status', 'aria-live': 'polite' }, t(pairOr('successText', spec.brief.success))),
              h('div', { class: 'aura-form-error', 'data-aura-error': '', role: 'alert' }, t(pairOr('errorText', spec.brief.error)))))));

    const footerSection = () =>
      h('footer', { class: 'aura-footer' },
        h('div', { class: 'container aura-footer-inner' },
          h('div', null, '© ' + new Date().getFullYear() + ' ', node('span', 'footerNote', pairOr('footerNote', spec.footer.note)))));

    return h('div', {
      class: 'aura-site', lang: ctx.locale, 'data-aura-root': '',
      'data-aura-config': JSON.stringify(cfgPayload),
      'data-wb-section': ctx.editable ? section.id : undefined,
    },
      styles ? h('style', null, raw(styles)) : null,
      navbar(),
      hero(),
      trust(),
      servicesSection(),
      casesSection(),
      calcSection(),
      studioSection(),
      briefSection(),
      footerSection(),
      script ? h('script', null, raw(script)) : null);
  };
}
