#!/usr/bin/env node
/**
 * Builds the static info and legal pages linked from the site footer, in English and Russian:
 *   public/<slug>/index.html      (English)
 *   public/ru/<slug>/index.html   (Russian)
 *   public/sitemap.xml            (home + every page, with hreflang alternates)
 * Each page has a unique title and description, canonical + hreflang links, Open Graph tags and JSON-LD
 * (Organization, WebPage/AboutPage/ContactPage/FAQPage, BreadcrumbList). Texts: scripts/info-pages-content.mjs;
 * contacts: src/workspace/site-contacts.js.
 *
 *   npm run build:info
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { SITE_CONTACTS as c, organizationSchema } from '../src/workspace/site-contacts.js';
import { FOOTER_ART, INSTAGRAM_OUTLINE, SOLUTIONS, footerGroups, footerText, infoLink } from '../src/workspace/site-footer.js';
import { pages, UPDATED } from './info-pages-content.mjs';

const root = resolve(import.meta.dirname, '..');
const site = c.siteUrl.replace(/\/?$/, '/');
const LANGS = ['en', 'ru'];
const ORDER = ['about', 'features', 'pricing', 'help', 'contact', 'privacy', 'terms', 'cookies', 'accessibility', 'report-abuse'];
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const url = (lang, slug) => site + (lang === 'ru' ? 'ru/' : '') + (slug ? slug + '/' : '');
const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

const organization = organizationSchema(c);

const STYLE = `:root{color-scheme:light;--ink:#0b0d12;--text:#2a3342;--muted:#4a4e63;--line:#0c14281f;--link:#0b2f6b}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:#fff}
a{color:var(--link);text-underline-offset:3px}a:hover{text-decoration-thickness:2px}
:is(a,button):focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
.skip{position:absolute;left:-999px}.skip:focus{left:16px;top:12px;z-index:9;background:#fff;padding:8px 12px}
.bar,.wrap{max-width:72rem;margin:auto;padding-inline:max(16px,5vw)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:16px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:600;text-decoration:none;letter-spacing:-.01em}
.bar nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.bar nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none}
.bar nav .cta{background:var(--ink);color:#fff}.bar nav .lang{border:1px solid #0c142833;color:var(--ink)}
.hero{background:radial-gradient(60% 90% at 0% 0%,#85bbee 0%,#85bbee00 100%),radial-gradient(50% 90% at 100% 0%,#bde7b3 0%,#bde7b300 100%),radial-gradient(50% 80% at 60% 120%,#c4f29a 0%,#c4f29a00 100%),radial-gradient(40% 60% at 30% 50%,#fff 0%,#fff0 100%),#f6fafd}
.hero .wrap{padding-block:48px 56px}
.crumbs ol{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 20px;padding:0;list-style:none;font-size:14px;color:var(--text)}
.crumbs li+li::before{content:"/";margin-right:6px;color:var(--muted)}
h1{margin:0;max-width:22ch;font-size:clamp(34px,6vw,60px);line-height:1.06;letter-spacing:-.035em;font-weight:600;text-wrap:balance;overflow-wrap:break-word;hyphens:auto}
.lead{max-width:62ch;margin:20px 0 0;font-size:clamp(17px,2vw,20px);color:var(--text)}
main .wrap{padding-block:40px 64px}
main section{max-width:48rem;scroll-margin-top:24px}
main section+section{margin-top:40px}
h2{margin:0 0 12px;font-size:clamp(22px,3vw,28px);line-height:1.2;letter-spacing:-.02em;font-weight:600}
h3{margin:0 0 6px;font-size:19px}
p,li,dd{color:var(--text)}ul,ol{padding-left:1.25em}li+li{margin-top:6px}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:12px;padding:0;list-style:none}
.facts li{margin:0;padding:18px;border-radius:16px;background:#f3f8fd;box-shadow:inset 0 0 0 1px var(--line)}
.facts strong{display:block;font-size:32px;line-height:1.1;color:var(--ink)}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:16px}
main .plans section{margin:0;padding:22px;border-radius:18px;box-shadow:inset 0 0 0 1px var(--line);background:#fbfdff}
.price{margin:0 0 12px;font-size:26px;font-weight:600;color:var(--ink);line-height:1.25}.price small{font-size:15px;font-weight:400;color:var(--muted)}
.plans ul{margin:0;font-size:15px}.note{font-size:15px}
section:has(> .plans){max-width:none}
table{width:100%;border-collapse:collapse;font-size:15px}th,td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{color:var(--ink)}.table{overflow-x:auto}
dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 20px;margin:0}dt{font-weight:600}dd{margin:0}
.soon{color:var(--muted);font-style:italic}
.reset-consent{min-height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-weight:600;cursor:pointer}
.consent-status{color:var(--muted);margin-left:8px}
details{border-bottom:1px solid var(--line)}details:first-of-type{border-top:1px solid var(--line)}
summary{display:flex;justify-content:space-between;gap:16px;padding:16px 0;font-weight:600;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}summary::after{content:"+";font-size:22px;line-height:1}details[open] summary::after{content:"−"}
details p{margin:0 0 16px}
@media (max-width:560px){.bar nav .cta{display:none}}`;

// The site footer (src/workspace/site-footer.js + .css), as static HTML: the same look, links and texts.
const FOOTER_CSS = readFileSync(join(root, 'src/workspace/site-footer.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '');
const ARROW = '<svg class="baddyy-footer-arrow" viewBox="5.5 5.5 13 13" width="11" height="11" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CLOSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const IG = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="${INSTAGRAM_OUTLINE}"/></svg>`;
// Pills open their group's panel over the pills; × or Esc closes it (no script: the links stay in the page).
const FOOTER_JS = `(()=>{const nav=document.querySelector('.baddyy-footer-nav');if(!nav)return;let open=null;
const pill=id=>nav.querySelector('[aria-controls="'+id+'"]');
const show=id=>{const last=open;if(last){document.getElementById(last).hidden=true;pill(last).setAttribute('aria-expanded','false');}open=id;
nav.querySelectorAll('.baddyy-footer-pill,.baddyy-footer-social').forEach(x=>{x.inert=!!id;});
if(id){nav.dataset.open=id;const p=document.getElementById(id);p.hidden=false;pill(id).setAttribute('aria-expanded','true');p.querySelector('.baddyy-footer-close').focus({preventScroll:true});}
else{delete nav.dataset.open;if(last)pill(last).focus({preventScroll:true});}};
nav.addEventListener('click',e=>{const b=e.target.closest('.baddyy-footer-pill');if(b)show(b.getAttribute('aria-controls'));else if(e.target.closest('.baddyy-footer-close'))show(null);});
nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)show(null);});})();`.replace(/\n/g, '');

function footer(lang, up) {
  const text = footerText(lang);
  const rel = (href) => href.startsWith('./') ? up + href.slice(2) : href;
  const route = { nicheLink: (id) => ({ href: `./?view=templates${id ? '&niche=' + id : ''}` }) };
  const groups = footerGroups({ lang, route, niches: Object.keys(SOLUTIONS).map((id) => ({ id })), templates: null });
  const set = (list) => list.split(', ').map((item) => up + item).join(', ');
  const pills = groups.map((g, i) => `<button type="button" class="baddyy-footer-pill" data-group="${g.id}" aria-expanded="false" aria-controls="footer-${g.id}">${esc(g.title)}<span class="baddyy-footer-count">· ${g.links.length}</span>${ARROW}</button>`
    + (i === 1 || i === 3 ? '<span class="baddyy-footer-break" data-on="phone" aria-hidden="true"></span>' : i === 2 ? '<span class="baddyy-footer-break" data-on="desktop" aria-hidden="true"></span>' : '')).join('');
  const panels = groups.map((g) => `<div id="footer-${g.id}" class="baddyy-footer-panel" role="region" aria-label="${esc(g.title)}" hidden><div class="baddyy-footer-panel-head"><p class="baddyy-footer-panel-title">${esc(g.title)}</p><button type="button" class="baddyy-footer-close" aria-label="${text.close}">${CLOSE}</button></div><ul class="baddyy-footer-sheet">${g.links.map((l) => `<li><a href="${esc(rel(l.href))}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('');
  const instagram = `<a class="baddyy-footer-social" href="${c.instagram ? esc(c.instagram) : up + (lang === 'ru' ? 'ru/' : '') + 'contact/#social'}"${c.instagram ? ' rel="me noopener" target="_blank"' : ''} aria-label="${text.instagram}">${IG}</a>`;
  const legal = text.legalLinks.map(([label, wide, slug, desktopOnly]) => `<li${desktopOnly ? ' data-on="desktop"' : ''}><a href="${rel(infoLink(lang, slug))}">${esc(label)}${wide ? `<span class="baddyy-footer-wide">${esc(wide)}</span>` : ''}</a></li>`).join('');
  return `<footer class="baddyy-footer">
<div class="baddyy-footer-top"><div class="baddyy-footer-brand"><img class="baddyy-footer-mark" src="${up}assets/footer/baddy-mark-320.webp" srcset="${set(FOOTER_ART.mark)}" sizes="(min-width:1024px) 135px, 60px" width="866" height="1044" alt="" loading="lazy" decoding="async"><div class="baddyy-footer-name"><p class="baddyy-footer-word"><span class="baddyy-footer-wordmark" role="img" aria-label="Baddy" style="-webkit-mask-image:url(${up}${FOOTER_ART.watermark});mask-image:url(${up}${FOOTER_ART.watermark})"></span> <span class="baddyy-footer-badge">site builder</span></p><p class="baddyy-footer-tag"><span class="baddyy-footer-wide">${text.builder} · </span>${esc(text.place)}</p></div></div>
<nav class="baddyy-footer-nav" aria-label="${text.nav}"><div class="baddyy-footer-pills">${pills}${instagram}</div>${panels}</nav></div>
<div class="baddyy-footer-art" aria-hidden="true"><img class="baddyy-footer-watermark" src="${up}${FOOTER_ART.watermark}" width="4019" height="1525" alt="" loading="lazy" decoding="async"><img class="baddyy-footer-glass" src="${up}assets/footer/baddy-mark-640.webp" srcset="${set(FOOTER_ART.mark)}" sizes="(min-width:1024px) 31vw, 45vw" width="866" height="1044" alt="" loading="lazy" decoding="async"></div>
<div class="baddyy-footer-base"><ul class="baddyy-footer-legal" aria-label="${text.legal}">${legal}</ul><p class="baddyy-footer-copy">${esc(text.copy)}</p></div>
</footer>
<script>${FOOTER_JS}</script>`;
}

function render(lang, slug, page, _all) {
  const ru = lang === 'ru';
  const t = (r, e) => ru ? r : e;
  const up = ru ? '../../' : '../';
  const other = ru ? 'en' : 'ru';
  const self = url(lang, slug);
  const home = t('Главная', 'Home');
  const faq = page.faq ? `<section id="faq"><h2>${t('Частые вопросы', 'Frequently asked questions')}</h2>${page.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : '';
  const ld = { '@context': 'https://schema.org', '@graph': [
    organization,
    { '@type': 'WebSite', '@id': site + '#website', url: site, name: 'Baddy site builder', publisher: { '@id': site + '#organization' }, inLanguage: ['en', 'ru'] },
    { '@type': page.type, '@id': self, url: self, name: page.title, description: page.description, inLanguage: lang, isPartOf: { '@id': site + '#website' },
      about: { '@id': site + '#organization' }, dateModified: UPDATED.iso,
      ...(page.faq ? { mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : {}) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: home, item: site },
      { '@type': 'ListItem', position: 2, name: page.nav, item: self },
    ] },
    ...(slug === 'pricing' || slug === 'features' ? [{ '@type': 'SoftwareApplication', name: 'Baddy site builder', applicationCategory: 'DesignApplication',
      operatingSystem: 'Web, Windows, iOS, Android', publisher: { '@id': site + '#organization' },
      offers: [['Free', 0], ['Pro monthly', 19], ['Pro yearly', 180], ['Studio monthly', 39], ['Studio yearly', 348]]
        .map(([name, price]) => ({ '@type': 'Offer', name, price: price.toFixed(2), priceCurrency: 'USD' })) }] : []),
  ] };
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="${lang}" href="${self}">
<link rel="alternate" hreflang="${other}" href="${url(other, slug)}">
<link rel="alternate" hreflang="x-default" href="${url('en', slug)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Baddy site builder">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${self}">
<meta property="og:image" content="${site}baddyy-brand.jpg">
<meta property="og:locale" content="${ru ? 'ru_RU' : 'en_US'}">
<meta property="og:locale:alternate" content="${ru ? 'en_US' : 'ru_RU'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6fafd">
<link rel="icon" href="${up}favicon.ico" sizes="any">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png?v=2">
<style>${STYLE}${FOOTER_CSS}</style>
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<a class="skip" href="#content">${t('Перейти к содержанию', 'Skip to content')}</a>
<header class="hero">
<div class="bar">
<a class="brand" href="${up}"><img src="${up}baddyy-logo.svg" width="146" height="36" alt="Baddy site builder"></a>
<nav aria-label="${t('Быстрые ссылки', 'Quick links')}"><a class="cta" href="${up}?view=templates">${t('Начать бесплатно', 'Start for free')}</a><a class="lang" href="${(ru ? '../../' : '../ru/') + slug}/" hreflang="${other}" lang="${other}">${ru ? 'English' : 'Русский'}</a></nav>
</div>
<div class="wrap">
<nav class="crumbs" aria-label="${t('Навигационная цепочка', 'Breadcrumb')}"><ol><li><a href="${up}">${home}</a></li><li aria-current="page">${esc(page.nav)}</li></ol></nav>
<h1>${esc(page.h1)}</h1>
<p class="lead">${esc(page.lead)}</p>
</div>
</header>
<main id="content">
<div class="wrap">
${page.sections.map((s) => `<section${s.id ? ` id="${s.id}"` : ''}><h2>${esc(s.h2)}</h2>${s.html.includes('<table') ? s.html.replace(/<table>[\s\S]*<\/table>/, (table) => `<div class="table">${table}</div>`) : s.html}</section>`).join('\n')}
${faq}
</div>
</main>
${footer(lang, up)}
</body>
</html>
`;
}

const urls = [];
for (const lang of LANGS) {
  const all = pages(lang, c);
  for (const slug of ORDER) {
    const page = all[slug];
    if (!page) throw new Error(`Missing ${lang}/${slug}`);
    if (page.description.length > 165) console.warn(`Long description (${page.description.length}): ${lang}/${slug}`);
    if (strip(page.title).length > 70) console.warn(`Long title (${page.title.length}): ${lang}/${slug}`);
    const file = join(root, 'public', lang === 'ru' ? 'ru' : '', slug, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, render(lang, slug, page, all));
  }
}
for (const slug of ['', ...ORDER]) {
  urls.push(`<url><loc>${url('en', slug)}</loc><lastmod>${UPDATED.iso}</lastmod>${slug ? `<xhtml:link rel="alternate" hreflang="en" href="${url('en', slug)}"/><xhtml:link rel="alternate" hreflang="ru" href="${url('ru', slug)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url('en', slug)}"/>` : ''}</url>`);
  if (slug) urls.push(`<url><loc>${url('ru', slug)}</loc><lastmod>${UPDATED.iso}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${url('en', slug)}"/><xhtml:link rel="alternate" hreflang="ru" href="${url('ru', slug)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url('en', slug)}"/></url>`);
}
writeFileSync(join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Info pages: ${ORDER.length * LANGS.length} (public/<slug>/, public/ru/<slug>/), sitemap: ${urls.length} URLs`);
