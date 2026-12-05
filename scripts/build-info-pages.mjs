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
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { SITE_CONTACTS as c } from '../src/workspace/site-contacts.js';
import { INSTAGRAM_PATH } from '../src/workspace/site-footer.js';
import { pages, UPDATED } from './info-pages-content.mjs';

const root = resolve(import.meta.dirname, '..');
const site = c.siteUrl.replace(/\/?$/, '/');
const LANGS = ['en', 'ru'];
const ORDER = ['about', 'features', 'pricing', 'help', 'contact', 'privacy', 'terms', 'cookies', 'accessibility', 'report-abuse'];
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const url = (lang, slug) => site + (lang === 'ru' ? 'ru/' : '') + (slug ? slug + '/' : '');
const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

const organization = {
  '@type': 'Organization', '@id': site + '#organization', name: 'webstudio Baddyy', url: site,
  logo: site + 'baddyy-mark-512.png', foundingDate: String(c.founded),
  address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
  ...(c.email || c.phone ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', ...(c.email ? { email: c.email } : {}), ...(c.phone ? { telephone: c.phone } : {}), availableLanguage: ['English', 'Russian'] } } : {}),
  ...(c.instagram ? { sameAs: [c.instagram] } : {}),
};

const STYLE = `:root{color-scheme:light;--ink:#0b0d12;--text:#2a3342;--muted:#4a4e63;--line:#0c14281f;--link:#0b2f6b}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:#fff}
a{color:var(--link);text-underline-offset:3px}a:hover{text-decoration-thickness:2px}
:is(a,button):focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
.skip{position:absolute;left:-999px}.skip:focus{left:16px;top:12px;z-index:9;background:#fff;padding:8px 12px}
.bar,.wrap,.foot>div{max-width:72rem;margin:auto;padding-inline:max(16px,5vw)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:16px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:600;text-decoration:none;letter-spacing:-.01em}
.bar nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.bar nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none}
.bar nav .cta{background:var(--ink);color:#fff}.bar nav .lang{border:1px solid #0c142833;color:var(--ink)}
.hero{background:radial-gradient(60% 90% at 0% 0%,#85bbee 0%,#85bbee00 100%),radial-gradient(50% 90% at 100% 0%,#bde7b3 0%,#bde7b300 100%),radial-gradient(50% 80% at 60% 120%,#c4f29a 0%,#c4f29a00 100%),radial-gradient(40% 60% at 30% 50%,#fff 0%,#fff0 100%),#f6fafd}
.hero .wrap{padding-block:48px 56px}
.crumbs ol{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 20px;padding:0;list-style:none;font-size:14px;color:var(--text)}
.crumbs li+li::before{content:"/";margin-right:6px;color:var(--muted)}
h1{margin:0;max-width:22ch;font-size:clamp(34px,6vw,60px);line-height:1.06;letter-spacing:-.035em;font-weight:600;text-wrap:balance}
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
details{border-bottom:1px solid var(--line)}details:first-of-type{border-top:1px solid var(--line)}
summary{display:flex;justify-content:space-between;gap:16px;padding:16px 0;font-weight:600;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}summary::after{content:"+";font-size:22px;line-height:1}details[open] summary::after{content:"−"}
details p{margin:0 0 16px}
.foot{border-top:1px solid var(--line);background:radial-gradient(50% 80% at 0% 100%,#85bbee33 0%,#85bbee00 100%),radial-gradient(44% 70% at 100% 100%,#c4f29a3d 0%,#c4f29a00 100%),#fbfdff}
.foot>div{padding-block:40px calc(28px + env(safe-area-inset-bottom))}
.foot ul{display:flex;flex-wrap:wrap;gap:4px 20px;margin:0 0 20px;padding:0;list-style:none}
.foot li+li{margin:0}.foot ul a{display:inline-block;padding:6px 0;font-size:15px;color:var(--text)}
.foot p{margin:0;font-size:14px;color:var(--muted)}
.ig{display:inline-grid;place-items:center;width:44px;height:44px;margin-bottom:16px;border-radius:50%;background:var(--ink);color:#fff}
@media (max-width:560px){.bar nav .cta{display:none}}`;

const IG = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="${INSTAGRAM_PATH}"/></svg>`;

function render(lang, slug, page, all) {
  const ru = lang === 'ru';
  const t = (r, e) => ru ? r : e;
  const up = ru ? '../../' : '../';
  const other = ru ? 'en' : 'ru';
  const self = url(lang, slug);
  const home = t('Главная', 'Home');
  const faq = page.faq ? `<section id="faq"><h2>${t('Частые вопросы', 'Frequently asked questions')}</h2>${page.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : '';
  const ld = { '@context': 'https://schema.org', '@graph': [
    organization,
    { '@type': 'WebSite', '@id': site + '#website', url: site, name: 'webstudio Baddyy', publisher: { '@id': site + '#organization' }, inLanguage: ['en', 'ru'] },
    { '@type': page.type, '@id': self, url: self, name: page.title, description: page.description, inLanguage: lang, isPartOf: { '@id': site + '#website' },
      about: { '@id': site + '#organization' }, dateModified: UPDATED.iso,
      ...(page.faq ? { mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : {}) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: home, item: site },
      { '@type': 'ListItem', position: 2, name: page.nav, item: self },
    ] },
    ...(slug === 'pricing' || slug === 'features' ? [{ '@type': 'SoftwareApplication', name: 'webstudio Baddyy', applicationCategory: 'DesignApplication',
      operatingSystem: 'Web, Windows, iOS, Android', publisher: { '@id': site + '#organization' },
      offers: [['Free', 0], ['Pro monthly', 9.99], ['Pro yearly', 79.99], ['Studio monthly', 24.99], ['Studio yearly', 199.99], ['Lifetime', 349.99]]
        .map(([name, price]) => ({ '@type': 'Offer', name, price: price.toFixed(2), priceCurrency: 'USD' })) }] : []),
  ] };
  const footLinks = ORDER.map((s) => `<li><a href="${up}${ru ? 'ru/' : ''}${s}/"${s === slug ? ' aria-current="page"' : ''}>${esc(all[s].nav)}</a></li>`).join('');
  const instagram = c.instagram ? `<a class="ig" href="${esc(c.instagram)}" rel="me noopener" target="_blank" aria-label="${t('Baddyy в Instagram', 'Baddyy on Instagram')}">${IG}</a>`
    : `<a class="ig" href="${up}${ru ? 'ru/' : ''}contact/#social" aria-label="${t('Baddyy в Instagram', 'Baddyy on Instagram')}">${IG}</a>`;
  const year = Math.max(new Date().getFullYear(), c.founded);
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
<meta property="og:site_name" content="webstudio Baddyy">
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
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<style>${STYLE}</style>
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<a class="skip" href="#content">${t('Перейти к содержанию', 'Skip to content')}</a>
<header class="hero">
<div class="bar">
<a class="brand" href="${up}"><img src="${up}baddyy-mark.svg" width="32" height="32" alt="">webstudio Baddyy</a>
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
<footer class="foot">
<div>
${instagram}
<nav aria-label="${t('Информация о компании', 'Company information')}"><ul>${footLinks}</ul></nav>
<p>${t('Головной офис: ', 'Head office: ')}${esc(c.office[lang])} · © ${c.founded}–${year} webstudio Baddyy. ${t('Все права защищены.', 'All rights reserved.')}</p>
</div>
</footer>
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
  urls.push(`<url><loc>${url('en', slug)}</loc>${slug ? `<lastmod>${UPDATED.iso}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${url('en', slug)}"/><xhtml:link rel="alternate" hreflang="ru" href="${url('ru', slug)}"/>` : ''}</url>`);
  if (slug) urls.push(`<url><loc>${url('ru', slug)}</loc><lastmod>${UPDATED.iso}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${url('en', slug)}"/><xhtml:link rel="alternate" hreflang="ru" href="${url('ru', slug)}"/></url>`);
}
writeFileSync(join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Info pages: ${ORDER.length * LANGS.length} (public/<slug>/, public/ru/<slug>/), sitemap: ${urls.length} URLs`);
