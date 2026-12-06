import type { Plugin } from 'vite';
import { SITE_CONTACTS, organizationSchema } from '../src/workspace/site-contacts.js';
import { storeCover } from '../src/workspace/store-previews.js';

/**
 * Search and social metadata for the home page of the web build (GitHub Pages).
 * The app sets lang and title per interface language at runtime; this static head is what
 * crawlers and link previews read first. Windows and mobile builds stay without it.
 */
const TITLE = 'Baddyy website builder: templates, live demos, ZIP export';
const DESCRIPTION = 'Build a website from ready templates with live demos, check it against search engine rules and download the full source as a ZIP for your own hosting. Free plan available.';

export function seoHead(): Plugin {
  const site = SITE_CONTACTS.siteUrl.replace(/\/?$/, '/');
  const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const ld = { '@context': 'https://schema.org', '@graph': [
    organizationSchema(),
    { '@type': 'WebSite', '@id': site + '#website', url: site, name: 'webstudio Baddyy', publisher: { '@id': site + '#organization' }, inLanguage: ['en', 'ru'] },
    { '@type': 'WebApplication', '@id': site + '#app', name: 'webstudio Baddyy', url: site, description: DESCRIPTION, applicationCategory: 'DesignApplication',
      operatingSystem: 'Web, Windows, iOS, Android', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, inLanguage: ['en', 'ru'],
      publisher: { '@id': site + '#organization' }, offers: { '@type': 'Offer', name: 'Free', price: '0.00', priceCurrency: 'USD' } },
  ] };
  const tags = [
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="canonical" href="${site}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="webstudio Baddyy">`,
    `<meta property="og:title" content="${esc(TITLE)}">`,
    `<meta property="og:description" content="${esc(DESCRIPTION)}">`,
    `<meta property="og:url" content="${site}">`,
    `<meta property="og:image" content="${site}baddyy-brand.jpg">`,
    `<meta property="og:image:width" content="2752">`,
    `<meta property="og:image:height" content="1536">`,
    `<meta property="og:image:alt" content="webstudio Baddyy website builder">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:locale:alternate" content="ru_RU">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    // The home hero preview (PRISM BEAUTY cover) is the mobile LCP image: start it before the app bundle runs.
    `<script>(()=>{const c=${JSON.stringify({ en: storeCover('prism-beauty', 'en'), ru: storeCover('prism-beauty', 'ru') })}[/^(ru|uk|be|kk)/i.test(navigator.language)?'ru':'en'];if(/[?&](view|demo)=/.test(location.search))return;const l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.imageSrcset=c.srcSet;l.imageSizes='(min-width: 820px) min(45vw, 560px), 90vw';document.head.append(l)})()</script>`,
  ].join('\n    ');
  return {
    name: 'baddyy-seo-head',
    transformIndexHtml: (html) => html
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>\n    ${tags}`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(DESCRIPTION)}"`),
  };
}
