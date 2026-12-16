#!/usr/bin/env node
/**
 * Статические страницы демо магазинов (их открывает окно «Демо» в iframe): public/{sprint,forgefield,field-standard,
 * object-mobile,prism-beauty}/ и русские версии в …/ru/. Перенесено из checks/build-*.mjs ветки main; английские страницы
 * совпадают с main байт в байт, русские добавлены здесь. Проверка актуальности: tests/store-demos.test.ts.
 *   node scripts/build-store-demos.mjs [папка-вывода]   (по умолчанию public)
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { renderSprint } from '../src/catalogue/legacy/sprint/render.js';
import { sprintArt, sprintDraft, sprintScript } from '../src/catalogue/legacy/sprint/template.js';
import { sprintCSS } from '../src/catalogue/legacy/sprint/styles.js';
import { createForgefieldRenderer } from '../src/catalogue/legacy/forgefield/render.js';
import { forgefieldPages, forgefieldScript } from '../src/catalogue/legacy/forgefield/template.js';
import { css as forgefieldCSS } from '../src/catalogue/legacy/forgefield/styles.js';
import { photo as forgefieldPhoto } from '../src/catalogue/legacy/forgefield/photo.js';
import { fieldDraft, fieldScript } from '../src/catalogue/legacy/field-standard/template.js';
import { makeFieldRenderer } from '../src/catalogue/legacy/field-standard/render.js';
import { fieldCSS } from '../src/catalogue/legacy/field-standard/styles.js';
import { fieldPhotos } from '../src/catalogue/legacy/field-standard/photos.js';
import { objectDraft, objectScript } from '../src/catalogue/legacy/object-mobile/template.js';
import { makeObjectRenderer } from '../src/catalogue/legacy/object-mobile/render.js';
import { objectCSS, objectTheme } from '../src/catalogue/legacy/object-mobile/styles.js';
import { objectPhotos } from '../src/catalogue/legacy/object-mobile/photos.js';
import { prismDraft, script as prismScript } from '../src/catalogue/legacy/prism-beauty/template.js';
import { makeRenderer as makePrismRenderer } from '../src/catalogue/legacy/prism-beauty/render.js';
import { css as prismCSS } from '../src/catalogue/legacy/prism-beauty/styles.js';
import { photos as prismPhotos } from '../src/catalogue/legacy/prism-beauty/photos.js';

const out = resolve(process.argv[2] || join(import.meta.dirname, '../public'));
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const voidTags = new Set(['img', 'input']);
// Два варианта h(), как в генераторах main: sprint/forgefield возвращают объект, магазины — raw().
const raw = (html) => ({ html });
function h(tag, attrs, ...children) {
  const attributes = Object.entries(attrs || {}).filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([name, value]) => ' ' + name + (value === true ? '' : '="' + escape(value) + '"')).join('');
  const markup = children.flat(Infinity).filter((child) => child !== null && child !== undefined).map((child) => (typeof child === 'object' ? child.html : escape(child))).join('');
  return { html: '<' + tag + attributes + '>' + (voidTags.has(tag) ? '' : markup + '</' + tag + '>') };
}
const page = ({ locale, title, description, robots, assets, body }) => '<!doctype html>\n<html lang="' + locale + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  + '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) + '">' + (robots ? '<meta name="robots" content="noindex,follow">' : '')
  + '<link rel="stylesheet" href="' + assets + 'site.css"><script defer src="' + assets + 'site.js"></script></head><body>' + body + '</body></html>\n';
async function write(file, data) { await mkdir(join(file, '..'), { recursive: true }); await writeFile(file, data); }
const localize = (locale) => (en, ru) => (locale === 'ru' ? (ru ?? en) : en);
// Каталог страницы: en — корень магазина, ru — подпапка ru/; ресурсы магазина общие (в корне).
const paths = (store, locale, slug) => {
  const prefix = slug ? '../' : './';
  return { prefix, assets: (locale === 'ru' ? '../' : '') + prefix, dir: join(out, store, locale === 'ru' ? 'ru' : '', slug) };
};

const cssBase = 'html,body{margin:0}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}\n';

async function sprint() {
  await rm(join(out, 'sprint'), { recursive: true, force: true });
  await write(join(out, 'sprint/site.css'), cssBase + sprintCSS);
  await write(join(out, 'sprint/site.js'), sprintScript);
  await write(join(out, 'sprint/sprint-art.webp'), Buffer.from(sprintArt, 'base64'));
  for (const locale of ['en', 'ru']) {
    const L = localize(locale);
    const site = { ...sprintDraft(L), id: 'sprint-public' };
    for (const p of site.pages) {
      const { prefix, assets, dir } = paths('sprint', locale, p.slug);
      const body = renderSprint(h, null, '', '')({ props: p.sections[0][1].props }, {
        site, locale, field: () => null, text: (_s, _f, value) => value, str: (value) => value,
        asset: () => assets + 'sprint-art.webp', href: (path) => prefix + path.slice(1) + (path === '/' ? '' : '/'),
      });
      await write(join(dir, 'index.html'), page({ locale, title: L(...p.title) + ' | SPRINT', description: L(...p.description),
        robots: ['basket', 'buy-again'].includes(p.slug), assets, body: body.html }));
    }
  }
}

async function forgefield() {
  await rm(join(out, 'forgefield'), { recursive: true, force: true });
  await write(join(out, 'forgefield/site.css'), cssBase + forgefieldCSS);
  await write(join(out, 'forgefield/site.js'), forgefieldScript);
  await write(join(out, 'forgefield/cell.webp'), Buffer.from(forgefieldPhoto.split(',')[1], 'base64'));
  for (const locale of ['en', 'ru']) {
    const L = localize(locale);
    for (const [slug, title, titleRu, description, descriptionRu] of forgefieldPages) {
      const { prefix, assets, dir } = paths('forgefield', locale, slug);
      const body = createForgefieldRenderer(h, null, '', '', assets + 'cell.webp')(
        { props: { forgePage: slug, heading: L(title, titleRu), subheading: L(description, descriptionRu) } },
        { locale, field: () => null, text: (_s, _f, value) => value, href: (path) => prefix + path.slice(1) + (path === '/' ? '' : '/') });
      await write(join(dir, 'index.html'), page({ locale, title: L(title, titleRu) + ' | FORGEFIELD', description: L(description, descriptionRu),
        robots: ['configure', 'specification', 'request-quote', 'confirmation'].includes(slug), assets, body: body.html }));
    }
  }
}

async function shop({ store, name, draft, script, css, photos, makeRenderer, noindex }) {
  await rm(join(out, store), { recursive: true, force: true });
  await Promise.all(Object.entries(photos).map(([key, value]) => write(join(out, store, 'media', key + '.webp'), Buffer.from(value, 'base64'))));
  await write(join(out, store, 'site.css'), cssBase + css);
  await write(join(out, store, 'site.js'), script);
  const render = makeRenderer(h, raw, '', '');
  for (const locale of ['en', 'ru']) {
    const L = localize(locale);
    const site = { ...draft(L), id: store + '-public' };
    for (const p of site.pages) {
      const { prefix, assets, dir } = paths(store, locale, p.slug);
      const body = render({ props: p.sections[0][1].props }, {
        site, locale, href: (path) => prefix + path.slice(1) + (path === '/' ? '' : '/'),
        asset: (path) => assets + 'media/' + path.split('/').at(-1).replace(new RegExp('^' + store.split('-')[0] + '-'), ''),
        str: (value) => value, field: () => null, text: (_s, _f, value) => value,
      });
      await write(join(dir, 'index.html'), page({ locale, title: L(...p.title) + ' | ' + name, description: L(...p.description),
        robots: noindex.includes(p.slug), assets, body: body.html }));
    }
  }
}

// PRISM BEAUTY — перенос checks/build-prism-beauty.mjs ветки main (двуязычный с самого начала: hreflang-ссылки,
// черновик с L → {en,ru}, свой h(), отбрасывающий false).
async function prism() {
  const store = 'prism-beauty';
  await rm(join(out, store), { recursive: true, force: true });
  await Promise.all(Object.entries(prismPhotos).map(([key, value]) => write(join(out, store, 'media', key + '.webp'), Buffer.from(value, 'base64'))));
  const ph = (tag, attrs, ...children) => {
    const attributes = Object.entries(attrs || {}).filter(([, v]) => v !== undefined && v !== null && v !== false)
      .map(([k, v]) => ' ' + k + (v === true ? '' : '="' + escape(v) + '"')).join('');
    const markup = children.flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false).map((x) => (typeof x === 'object' ? x.html : escape(x))).join('');
    return raw('<' + tag + attributes + '>' + (['img', 'input'].includes(tag) ? '' : markup + '</' + tag + '>'));
  };
  const site = { ...prismDraft((en, ru) => ({ en, ru })), id: 'prism-public-demo' };
  await write(join(out, store, 'site.css'), cssBase + prismCSS);
  await write(join(out, store, 'site.js'), prismScript);
  const render = makePrismRenderer(ph, raw, '', '');
  const privatePages = new Set(['search', 'wishlist', 'bag', 'checkout', 'confirmation', 'tracking']);
  for (const locale of ['en', 'ru']) {
    const index = locale === 'ru' ? 1 : 0;
    for (const p of site.pages) {
      const prefix = '../'.repeat(Number(Boolean(p.slug)) + index) || './';
      const localizedPath = (slug, language) => prefix + (language === 'ru' ? 'ru/' : '') + (slug ? slug + '/' : '');
      const str = (value) => (typeof value === 'object' && value !== null ? value[locale] ?? value.en : value);
      const context = { site, locale, href: (path) => localizedPath(path.slice(1), locale), languageLink: (language, slug) => localizedPath(slug, language),
        asset: (path) => prefix + 'media/' + path.split('/').at(-1).replace(/^prism-/, ''), str, field: () => null, text: (_section, _key, value) => str(value) };
      const body = render({ props: p.sections[0][1].props }, context);
      const alternates = ['en', 'ru', 'x-default'].map((lang) => '<link rel="alternate" hreflang="' + lang + '" href="' + localizedPath(p.slug, lang) + '">').join('');
      const robots = privatePages.has(p.slug) ? '<meta name="robots" content="noindex,follow">' : '';
      const html = '<!doctype html>\n<html lang="' + locale + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        + '<title>' + escape(p.title[index]) + ' | PRISM BEAUTY</title><meta name="description" content="' + escape(p.description[index]) + '">' + robots + alternates
        + '<link rel="stylesheet" href="' + prefix + 'site.css"><script defer src="' + prefix + 'site.js"></script></head><body>' + body.html + '</body></html>\n';
      await write(join(out, store, locale === 'ru' ? 'ru' : '', p.slug, 'index.html'), html);
    }
  }
}

await sprint();
await forgefield();
await shop({ store: 'field-standard', name: 'FIELD STANDARD', draft: fieldDraft, script: fieldScript, css: fieldCSS, photos: fieldPhotos, makeRenderer: makeFieldRenderer,
  noindex: ['search', 'wishlist', 'bag', 'checkout', 'confirmation', 'tracking', 'account'] });
await shop({ store: 'object-mobile', name: 'OBJECT MOBILE', draft: objectDraft, script: objectScript, css: objectCSS + objectTheme, photos: objectPhotos, makeRenderer: makeObjectRenderer,
  noindex: ['search', 'wishlist', 'bag', 'checkout', 'confirmation', 'tracking', 'account', 'compare', 'compatibility', 'shop-the-look'] });
await prism();
console.log('Store demo pages written to ' + out);
