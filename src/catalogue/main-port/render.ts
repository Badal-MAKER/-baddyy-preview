import { buildTemplate, type ColorTokens, type RenderCtx, type Section, type Site, type VNode } from '../../core';
import { mainPortEdits, mainPortPhotoSrc, type MainPortAdapter } from './adapter';
import { firstPhotoPreload } from '../first-photo';
import { kitState, registerKitPhotoPaths } from '../estates/kit';
import { MAIN_PORT_SPECS, type MainPortId } from './specs';
import { bindMainPortForms, mainPortForms } from './forms';
import leadClient from '../lead-client.js?raw';

export interface MainPortAsset {
  file: string;
  mime: string;
  data: string;
}

const ASSET_PREFIX = (id: string) => `/assets/mp/${id}/`;

/** Replace relative `assets/` and `images/` paths (including `./assets/` and `./images/`) with `/assets/mp/<id>/`. */
export function localiseMainPortAssets(id: string, html: string): string {
  const prefix = ASSET_PREFIX(id);
  return html
    .replace(/(["'`(])(?:\.\/)?(?:assets|images)\//g, `$1${prefix}`)
    .replace(/url\(\s*(?:\.\/)?(?:assets|images)\//g, `url(${prefix}`);
}

/**
 * Sandbox-safe shim for `sandbox="allow-scripts"` iframes: guards storage/history access and,
 * in preview mode, rewrites dynamically assigned `/assets/mp/<id>/<file>` URLs to data URIs.
 */
function buildRuntimeGuard(id: string, previewMap: Record<string, string> | null): string {
  const mapJson = previewMap ? JSON.stringify(previewMap).replace(/</g, '\\u003c') : 'null';
  return `(function(){try{var _s=window.localStorage;_s&&_s.getItem('__t');}catch(e){try{var m={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:function(k){return k in m?m[k]:null;},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];},clear:function(){m={};}}});}catch(_){}}try{var _ss=window.sessionStorage;_ss&&_ss.getItem('__t');}catch(e){try{var sm={};Object.defineProperty(window,'sessionStorage',{configurable:true,value:{getItem:function(k){return k in sm?sm[k]:null;},setItem:function(k,v){sm[k]=String(v);},removeItem:function(k){delete sm[k];},clear:function(){sm={};}}});}catch(_){}}try{var h=window.history;if(h&&h.replaceState){var _rs=h.replaceState.bind(h);h.replaceState=function(){try{return _rs.apply(h,arguments);}catch(_){}};}}catch(_){}var M=${mapJson};if(M){var P=${JSON.stringify(ASSET_PREFIX(id))};var fix=function(el){if(!el||!el.getAttribute)return;var s=el.getAttribute('src');if(s&&s.indexOf(P)===0&&M[s])el.setAttribute('src',M[s]);var bg=el.style&&el.style.backgroundImage;if(bg&&bg.indexOf(P)!==-1){for(var k in M){if(bg.indexOf(k)!==-1)bg=bg.split(k).join(M[k]);}el.style.backgroundImage=bg;}};var scan=function(r){try{var list=(r||document).querySelectorAll('img,[style*="assets/mp/"]');for(var i=0;i<list.length;i++)fix(list[i]);}catch(_){}};try{var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t&&t.nodeType===1)fix(t);var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1){fix(a[j]);scan(a[j]);}}}});mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','style']});}catch(_){}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){scan();});else scan();}})();`;
}

function isDarkHex(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! < 0.32;
}

function decodeBase64Utf8(b64: string): string {
  try {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return '';
  }
}

/** Zero-diff theme override CSS: returns '' when the site's theme matches the template defaults. */
export function mainPortThemeCss(id: string, theme: Site['theme'], defaults: ColorTokens): string {
  const c = theme.colors;
  const changed =
    c.background.toLowerCase() !== defaults.background.toLowerCase() ||
    c.surface.toLowerCase() !== defaults.surface.toLowerCase() ||
    c.primary.toLowerCase() !== defaults.primary.toLowerCase() ||
    c.accent.toLowerCase() !== defaults.accent.toLowerCase() ||
    c.text.toLowerCase() !== defaults.text.toLowerCase();
  if (!changed) return '';
  const fg = isDarkHex(c.background) ? '#f8fafc' : '#111827';
  const root = `#${id}`;
  return `${root}{background-color:${c.background}!important;color:${fg}!important;--bg:${c.background};--surface:${c.surface};--accent:${c.accent};--primary:${c.primary};--text:${fg};--ink:${fg}}`;
}

/**
 * Stage 3.2g: the exported RU page starts in Russian. These page scripts take the start language from their own
 * storage (and some from `?lang=`), never from `<html lang>`, so the /ru/ page opened in English. On a RU page the
 * storage read below — the exact expression of the page copy — is replaced by `'ru'` (a `?lang=` override still wins
 * where the script reads one; the visitor's switch during the visit works as before). EN pages are not changed.
 * aura-skyline and solaris-riviera read `<html lang>` already.
 */
export const MAIN_PORT_START_LANG: Partial<Record<MainPortId, string>> = {
  'chroma-live': "storage.get('chroma-lang','en')",
  'forma-atelier': "store.get('lang','en')",
  'lumin-dental': "localStorage.getItem(cfg.slug+'-lang')",
  'medcore-tech': "localStorage.getItem(cfg.slug+'-lang')",
  'nova-pulse-landing': "safeStorage.get('np_lang', 'en')",
  'prism-flow': "window.localStorage.getItem('pf_lang')",
  'solis-med': "localStorage.getItem(cfg.slug+'-lang')",
  'valmont-palace': "getStore('vp_lang', 'en')",
};

/** The page body for a locale: on a RU page the start-language read becomes `'ru'` (exactly one occurrence). */
export function mainPortBodyFor(id: MainPortId, body: string, locale: string | undefined): string {
  const expr = MAIN_PORT_START_LANG[id];
  if (locale !== 'ru' || !expr) return body;
  const at = body.indexOf(expr);
  if (at < 0 || body.indexOf(expr, at + 1) >= 0) return body;
  return body.slice(0, at) + "'ru'" + body.slice(at + expr.length);
}

export function makeMainPortRenderer(
  id: MainPortId,
  h: unknown,
  raw: unknown,
  siteHtml: string,
  assets: readonly MainPortAsset[],
  adapter?: MainPortAdapter,
) {
  const localized = localiseMainPortAssets(id, siteHtml);
  const styles = [...localized.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1] ?? '').join('\n');
  const pageBody = localized.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const bodyRu = mainPortBodyFor(id, pageBody, 'ru');
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  const spec = MAIN_PORT_SPECS[id];
  const prefix = ASSET_PREFIX(id);
  const svgSpriteAsset = assets.find((a) => a.file === 'icons.svg' && a.mime === 'image/svg+xml');
  if (adapter) registerKitPhotoPaths(id, mainPortPhotoSrc(localized, prefix, assets.map((a) => a.file)));
  const inlineSvgSprite = svgSpriteAsset ? decodeBase64Utf8(svgSpriteAsset.data).replace(/<\?xml[\s\S]*?\?>/gi, '').trim() : '';

  return function renderMainPortSection(section: Section, ctx: RenderCtx): VNode {
    const isPreview = ctx.target === 'preview';
    const body = ctx.locale === 'ru' ? bodyRu : pageBody;
    let previewMap: Record<string, string> | null = null;
    const resolve = (input: string): string => {
      if (!isPreview) return input;
      let out = input;
      if (inlineSvgSprite) {
        // Browsers block <use href="data:image/svg+xml;base64,...#id"/>; rewrite to in-document fragment refs.
        out = out.replaceAll(`href="${prefix}icons.svg#`, 'href="#').replaceAll(`href='${prefix}icons.svg#`, "href='#")
          .replaceAll(`xlink:href="${prefix}icons.svg#`, 'xlink:href="#').replaceAll(`xlink:href='${prefix}icons.svg#`, "xlink:href='#");
      }
      for (const a of assets) {
        const virtualPath = `${prefix}${a.file}`;
        if (out.includes(virtualPath)) out = out.replaceAll(virtualPath, ctx.asset(virtualPath));
      }
      return out;
    };
    if (isPreview && assets.length) {
      previewMap = {};
      for (const a of assets) {
        const virtualPath = `${prefix}${a.file}`;
        previewMap[virtualPath] = ctx.asset(virtualPath);
      }
    }
    const themeCss = mainPortThemeCss(id, ctx.site.theme, spec.colors);
    const guardScript = buildRuntimeGuard(id, previewMap);
    // Stage 3.2 TemplateAdapter: nothing is added unless the template has an adapter and the site is edited or editable.
    const edits = adapter ? mainPortEdits(id, adapter, section, ctx, body, prefix) : null;
    const emit = Boolean(edits?.emit);
    // Lead contract v1: mapped forms send to /admin on an exported site; nothing changes in the preview.
    const leads = bindMainPortForms(id, emit ? edits!.body : body, ctx);
    return el('div', { id, 'data-wb-section': ctx.editable ? section.id : undefined }, [
      firstPhotoPreload(id, ctx, adapter ? kitState(section.props).photos : undefined, h),
      el('script', {}, [trusted(guardScript)]),
      styles ? el('style', {}, [trusted(resolve(styles))]) : null,
      themeCss ? el('style', {}, [trusted(themeCss)]) : null,
      emit && edits!.css ? el('style', {}, [trusted(edits!.css)]) : null,
      emit ? el('script', {}, [trusted(edits!.script)]) : null,
      isPreview && inlineSvgSprite ? el('div', { style: 'display:none', 'aria-hidden': 'true' }, [trusted(inlineSvgSprite)]) : null,
      // a page note that only describes the preview's local demo flow ([data-local-note]) is hidden on a bound form
      leads.bound ? el('style', {}, [trusted('form[data-lead] [data-local-note]{display:none!important}')]) : null,
      leads.bound ? el('script', {}, [trusted(leadClient)]) : null,
      trusted(resolve(leads.body)),
      emit ? el('script', {}, [trusted(edits!.bridge)]) : null,
    ]) as VNode;
  };
}

export function buildMainPortSite(
  id: MainPortId,
  options: { locales?: string[]; name?: string } = {},
  assets: readonly MainPortAsset[],
): Site {
  const spec = MAIN_PORT_SPECS[id];
  const site = buildTemplate(
    (L) => ({
      id: spec.id,
      name: spec.name.en,
      preset: spec.preset,
      noHeader: true,
      org: { type: 'Organization', name: spec.name.en },
      nav: [],
      pages: [
        {
          slug: '',
          title: [spec.title.en, spec.title.ru],
          description: [spec.description.en, spec.description.ru],
          sections: [['hero', { variant: spec.id }]],
        },
      ],
      forms: mainPortForms(id, L),
      themePatch: { colors: { ...spec.colors } },
    }),
    options,
  );
  site.layout.footer = null;
  const prefix = ASSET_PREFIX(id);
  for (const a of assets) {
    site.assets.push({ path: `${prefix}${a.file}`, mime: a.mime, data: a.data });
  }
  return site;
}
