import { workspaceDialog } from "./catalogue-2026/workspace-dialog.js";
import { addExportPassport, passportCopy } from './export-passport.js';
import { addAetherToNext } from './aether/next-export.js';
import{C as Ss,u as T,r as C,j as t,d as yt,a as ve,s as wt,b as je,c as ln,e as j,g as A,f as Ae,S as pe,B as $,m as Oe,h as vt,i as cn,k as $t,l as dn,n as K,o as P,F as L,p as F,I as R,T as be,q as pn,t as kt,v as U,w as mn,x as ie,y as un,z as hn,A as gn,D as fn,E as ot,G as qe,H as xn,J as bn,K as yn,L as wn,M as vn,N as St,O as $n,P as _t,Q as kn,R as Sn,U as _s,V as Ls,W as js,X as _n,Y as Lt,Z as jt,_ as Tt,$ as Ct,a0 as At,a1 as Ln,a2 as Ts,a3 as Ue,a4 as Nt,a5 as jn,a6 as Ge,a7 as M,a8 as Fe,a9 as te,aa as Tn,ab as $e,ac as Cn,ad as Et,ae as An,af as Nn,ag as lt,ah as En,ai as In,aj as Z,ak as re,al as Rn,am as Pn,an as Ke,ao as Dn,ap as On,aq as q,ar as Fn,as as Pe,at as Cs,au as zn,av as ze,aw as Mn,ax as As,ay as Bn,az as Ns,aA as Es,aB as Is,aC as Rs,aD as ge,aE as Un,aF as ct,aG as Ps,aH as Ds,aI as Ce,aJ as Os,aK as Re,aL as Fs,aM as It,aN as Rt,aO as Hn,aP as qn,aQ as Wn,aR as fe,aS as Vn,aT as Gn,aU as Je,aV as zs,aW as Ms,aX as Bs,aY as Us,aZ as Hs,a_ as qs,a$ as Jn,cs as qt,ct as Ws,cu as Vs,cv as Wt,cw as Vt,cx as Gt,c4 as dt,bS as Xn,bB as Yn,bq as Kn,bC as Zn,cy as Gs,cz as Js,b0 as Xs,b1 as Ys,b2 as Ks,b3 as Zs,b4 as Qs,b5 as ea,b6 as ta,b7 as na,b8 as sa,b9 as aa,ba as ia,bb as ra,bc as oa,bd as la,be as ca,bf as da,bg as pa,bh as ma,bi as ua,bj as ha,bk as ga,bl as fa,bm as xa,bn as ba,bo as ya,bp as wa,br as va,bs as $a,bt as ka,bu as Sa,bv as _a,bw as La,bx as ja,by as Ta,bz as Ca,bA as Aa,bD as Na,bE as Ea,bF as Ia,bG as Ra,bH as Pa,bI as Da,bJ as Oa,bK as Fa,bL as za,bM as Ma,bN as Ba,bO as Ua,bP as Ha,bQ as qa,bR as Wa,bT as Va,bU as Ga,bV as Ja,bW as Xa,bX as Ya,bY as Ka,bZ as Za,b_ as Qa,b$ as ei,c0 as ti,c1 as ni,c2 as si,c3 as ai,c5 as ii,c6 as ri,c7 as oi,c8 as li,c9 as ci,ca as di,cb as pi,cc as mi,cd as ui,ce as hi,cf as gi,cg as fi,ch as xi,ci as bi,cj as yi,ck as wi,cl as vi,cm as $i,cn as ki,co as Si,cp as _i,cq as Li,cr as ji}from"./index-BIh05mbW.js";const Ti=Object.freeze(Object.defineProperty({__proto__:null,ART_RE:Xs,AdminPreset:Ys,AdminSection:Ks,Asset:Zs,BLOCK_KINDS:bn,BgToken:Qs,CATALOGUE_TEMPLATES:ea,Collection:ta,CollectionField:Ss,CollectionItem:na,ColorTokens:sa,DEMO_KEY:aa,DEMO_LABEL:ia,DEMO_TYPES:ra,FONT_STACKS:Wn,FieldType:oa,FontId:la,Form:ca,FormField:da,History:pa,ICONS:un,Integrations:ma,LText:ua,Link:ha,MAX_COLUMNS:vn,Organization:ga,Page:fa,RADIUS:xa,RENDERERS:ba,SCHEMA_URL:ya,SCHEMA_VERSION:wa,SECTIONS:pe,SECTION_TYPES:Kn,SPACING:va,Section:pn,SectionAttrs:$a,SectionStyle:ka,SectionType:Sa,Site:_a,Space:La,TEMPLATES:ja,THEME_PRESETS:Hn,Theme:Ta,WITHDRAWN:Ca,WithdrawnMaterialError:Cn,absoluteUrl:Aa,addBlock:yn,addColumn:wn,addLocale:Mn,addPage:Yn,addSection:Zn,addSnapshot:Na,applyGuardrails:lt,applyPreset:qn,art:Ea,artSvg:Ia,articleBody:Ra,asArr:Pa,asImg:In,asL:Z,asLink:Da,assertSite:Oa,blankTemplate:Fa,buildTemplate:za,changePageSlug:On,columnsSection:Ma,confirmDemo:dn,contactForm:Ba,contrast:Vn,createCtx:Ua,createSection:Ha,cx:qa,defaultAssetUrl:Wa,demoSections:An,detailPages:yt,duplicatePage:Xn,duplicateSection:vt,emptyCanvas:Va,ensureContrast:Ga,escapeHtml:Fe,findSection:Ae,findWithdrawn:$e,fixThemeContrast:Nn,formAction:Ja,getPath:Xa,h:Ya,hexToRgb:Ka,insertSection:Za,isBuiltinArt:mn,isDemo:$t,isObj:U,isRaw:Qa,jsonLd:ei,lFactory:ti,linksToPage:Pn,luminance:ni,mapTexts:si,migrate:ai,moveBlockInColumn:ot,moveBlockToColumn:qe,movePage:dt,moveSection:Oe,onColor:ii,pageFile:ri,pageHref:oi,pageMeta:li,pagePath:ci,parseSite:Rn,phpString:te,postFields:di,presetTheme:pi,productFields:mi,raw:ui,readColumns:hn,readGridPosition:fn,removeBlock:xn,removeColumn:gn,removeLocale:zn,removePage:Fn,removeSection:cn,renamePage:Dn,renderDocument:ve,renderPage:hi,renderSection:gi,replaceWithdrawn:Gn,restoreSnapshot:fi,rgbToHex:xi,seoTitle:Ge,serializeSite:Ue,setPath:$n,setText:ln,setTheme:fe,shade:bi,slugify:St,smartTruncate:re,structuredData:yi,svgDataUri:wi,t:M,templateById:vi,themeContrastIssues:Et,themeCss:$i,themeCssVars:ki,toHtml:Si,touch:_t,trailing:_i,uid:Li,uniqueSlug:En,updatePage:Re,updateSection:kt,withDemo:ji},Symbol.toStringTag,{value:"Module"})),Qn=`/* webstudio Baddyy — Tailwind CSS v4 source for exported sites. Rebuild: npx @tailwindcss/cli -i src/input.css -o assets/site.css --minify */
@import "tailwindcss" source(none);
@source "../../core";
@source "./site.js";

@theme inline {
  --color-primary: var(--wb-primary);
  --color-on-primary: var(--wb-on-primary);
  --color-secondary: var(--wb-secondary);
  --color-on-secondary: var(--wb-on-secondary);
  --color-accent: var(--wb-accent);
  --color-on-accent: var(--wb-on-accent);
  --color-background: var(--wb-background);
  --color-surface: var(--wb-surface);
  --color-text: var(--wb-text);
  --color-muted: var(--wb-muted);
  --color-dark: var(--wb-dark);
  --color-on-dark: var(--wb-on-dark);
  --font-heading: var(--wb-font-heading);
  --font-body: var(--wb-font-body);
}

@layer base {
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  img, svg, video { max-width: 100%; }
  img { height: auto; }
  :focus-visible { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition: none !important; animation: none !important; } }
}

@layer components {
  .wb-skip { position: absolute; left: -10000px; top: 0; z-index: 100; background: var(--wb-primary); color: var(--wb-on-primary); padding: .75rem 1rem; border-radius: var(--wb-radius); }
  .wb-skip:focus { left: 1rem; top: 1rem; }
  .wb-hp { position: absolute !important; left: -10000px !important; width: 1px; height: 1px; overflow: hidden; }
  .wb-menu > summary::-webkit-details-marker, details > summary::-webkit-details-marker { display: none; }
  .wb-form-status[data-state="error"] { color: #B42318; }
  .wb-form-status[data-state="ok"] { color: #067647; }
  .wb-badge { position: fixed; right: .75rem; bottom: .75rem; z-index: 50; font: 600 12px/1 var(--wb-font-body); background: #111827; color: #fff; padding: .5rem .75rem; border-radius: 9999px; text-decoration: none; box-shadow: 0 4px 14px rgb(0 0 0 / .2); }
  [data-wb-field] { cursor: text; }
  /* Shop catalogue: two facet filters (fabric × type) on radio inputs; empty state per combination (no JavaScript).
     Hiding uses !important: the tiles carry the \`flex\` utility, and the utilities layer wins over components. */
  .wb-cat-empty { display: none; }
  .wb-cat > .wb-cf-all:checked ~ .wb-cat-body label[data-c="f-all"], .wb-cat > .wb-ct-all:checked ~ .wb-cat-body label[data-c="t-all"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-cat > .wb-cf-0:checked ~ .wb-cat-body .wb-cat-item:not([data-f="0"]), .wb-cat > .wb-ct-0:checked ~ .wb-cat-body .wb-cat-item:not([data-t="0"]) { display: none !important; }
  .wb-cat > .wb-cf-0:checked ~ .wb-cat-body label[data-c="f-0"], .wb-cat > .wb-ct-0:checked ~ .wb-cat-body label[data-c="t-0"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-cat > .wb-cf-0:focus-visible ~ .wb-cat-body label[data-c="f-0"], .wb-cat > .wb-ct-0:focus-visible ~ .wb-cat-body label[data-c="t-0"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-cat > .wb-cf-1:checked ~ .wb-cat-body .wb-cat-item:not([data-f="1"]), .wb-cat > .wb-ct-1:checked ~ .wb-cat-body .wb-cat-item:not([data-t="1"]) { display: none !important; }
  .wb-cat > .wb-cf-1:checked ~ .wb-cat-body label[data-c="f-1"], .wb-cat > .wb-ct-1:checked ~ .wb-cat-body label[data-c="t-1"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-cat > .wb-cf-1:focus-visible ~ .wb-cat-body label[data-c="f-1"], .wb-cat > .wb-ct-1:focus-visible ~ .wb-cat-body label[data-c="t-1"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-cat > .wb-cf-2:checked ~ .wb-cat-body .wb-cat-item:not([data-f="2"]), .wb-cat > .wb-ct-2:checked ~ .wb-cat-body .wb-cat-item:not([data-t="2"]) { display: none !important; }
  .wb-cat > .wb-cf-2:checked ~ .wb-cat-body label[data-c="f-2"], .wb-cat > .wb-ct-2:checked ~ .wb-cat-body label[data-c="t-2"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-cat > .wb-cf-2:focus-visible ~ .wb-cat-body label[data-c="f-2"], .wb-cat > .wb-ct-2:focus-visible ~ .wb-cat-body label[data-c="t-2"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-cat > .wb-cf-3:checked ~ .wb-cat-body .wb-cat-item:not([data-f="3"]), .wb-cat > .wb-ct-3:checked ~ .wb-cat-body .wb-cat-item:not([data-t="3"]) { display: none !important; }
  .wb-cat > .wb-cf-3:checked ~ .wb-cat-body label[data-c="f-3"], .wb-cat > .wb-ct-3:checked ~ .wb-cat-body label[data-c="t-3"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-cat > .wb-cf-3:focus-visible ~ .wb-cat-body label[data-c="f-3"], .wb-cat > .wb-ct-3:focus-visible ~ .wb-cat-body label[data-c="t-3"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-cat > .wb-cf-all:focus-visible ~ .wb-cat-body label[data-c="f-all"], .wb-cat > .wb-ct-all:focus-visible ~ .wb-cat-body label[data-c="t-all"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-cat > .wb-cf-all:checked ~ .wb-ct-all:checked ~ .wb-cat-body .wb-cat-empty[data-ef="all"][data-et="all"] { display: block; }
  .wb-cat > .wb-cf-all:checked ~ .wb-ct-0:checked ~ .wb-cat-body .wb-cat-empty[data-ef="all"][data-et="0"] { display: block; }
  .wb-cat > .wb-cf-all:checked ~ .wb-ct-1:checked ~ .wb-cat-body .wb-cat-empty[data-ef="all"][data-et="1"] { display: block; }
  .wb-cat > .wb-cf-all:checked ~ .wb-ct-2:checked ~ .wb-cat-body .wb-cat-empty[data-ef="all"][data-et="2"] { display: block; }
  .wb-cat > .wb-cf-all:checked ~ .wb-ct-3:checked ~ .wb-cat-body .wb-cat-empty[data-ef="all"][data-et="3"] { display: block; }
  .wb-cat > .wb-cf-0:checked ~ .wb-ct-all:checked ~ .wb-cat-body .wb-cat-empty[data-ef="0"][data-et="all"] { display: block; }
  .wb-cat > .wb-cf-0:checked ~ .wb-ct-0:checked ~ .wb-cat-body .wb-cat-empty[data-ef="0"][data-et="0"] { display: block; }
  .wb-cat > .wb-cf-0:checked ~ .wb-ct-1:checked ~ .wb-cat-body .wb-cat-empty[data-ef="0"][data-et="1"] { display: block; }
  .wb-cat > .wb-cf-0:checked ~ .wb-ct-2:checked ~ .wb-cat-body .wb-cat-empty[data-ef="0"][data-et="2"] { display: block; }
  .wb-cat > .wb-cf-0:checked ~ .wb-ct-3:checked ~ .wb-cat-body .wb-cat-empty[data-ef="0"][data-et="3"] { display: block; }
  .wb-cat > .wb-cf-1:checked ~ .wb-ct-all:checked ~ .wb-cat-body .wb-cat-empty[data-ef="1"][data-et="all"] { display: block; }
  .wb-cat > .wb-cf-1:checked ~ .wb-ct-0:checked ~ .wb-cat-body .wb-cat-empty[data-ef="1"][data-et="0"] { display: block; }
  .wb-cat > .wb-cf-1:checked ~ .wb-ct-1:checked ~ .wb-cat-body .wb-cat-empty[data-ef="1"][data-et="1"] { display: block; }
  .wb-cat > .wb-cf-1:checked ~ .wb-ct-2:checked ~ .wb-cat-body .wb-cat-empty[data-ef="1"][data-et="2"] { display: block; }
  .wb-cat > .wb-cf-1:checked ~ .wb-ct-3:checked ~ .wb-cat-body .wb-cat-empty[data-ef="1"][data-et="3"] { display: block; }
  .wb-cat > .wb-cf-2:checked ~ .wb-ct-all:checked ~ .wb-cat-body .wb-cat-empty[data-ef="2"][data-et="all"] { display: block; }
  .wb-cat > .wb-cf-2:checked ~ .wb-ct-0:checked ~ .wb-cat-body .wb-cat-empty[data-ef="2"][data-et="0"] { display: block; }
  .wb-cat > .wb-cf-2:checked ~ .wb-ct-1:checked ~ .wb-cat-body .wb-cat-empty[data-ef="2"][data-et="1"] { display: block; }
  .wb-cat > .wb-cf-2:checked ~ .wb-ct-2:checked ~ .wb-cat-body .wb-cat-empty[data-ef="2"][data-et="2"] { display: block; }
  .wb-cat > .wb-cf-2:checked ~ .wb-ct-3:checked ~ .wb-cat-body .wb-cat-empty[data-ef="2"][data-et="3"] { display: block; }
  .wb-cat > .wb-cf-3:checked ~ .wb-ct-all:checked ~ .wb-cat-body .wb-cat-empty[data-ef="3"][data-et="all"] { display: block; }
  .wb-cat > .wb-cf-3:checked ~ .wb-ct-0:checked ~ .wb-cat-body .wb-cat-empty[data-ef="3"][data-et="0"] { display: block; }
  .wb-cat > .wb-cf-3:checked ~ .wb-ct-1:checked ~ .wb-cat-body .wb-cat-empty[data-ef="3"][data-et="1"] { display: block; }
  .wb-cat > .wb-cf-3:checked ~ .wb-ct-2:checked ~ .wb-cat-body .wb-cat-empty[data-ef="3"][data-et="2"] { display: block; }
  .wb-cat > .wb-cf-3:checked ~ .wb-ct-3:checked ~ .wb-cat-body .wb-cat-empty[data-ef="3"][data-et="3"] { display: block; }
  /* Shop builder: colours of the other fabrics, unavailable notice. */
  .wb-shop-opt[hidden] { display: none; }
  .wb-shop-opt:has(input:checked) { color: var(--wb-primary); box-shadow: inset 0 0 0 1.5px var(--wb-primary); }
  .wb-shop-opt:has(input:focus-visible) { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  /* Status board: period switch + service filter on radio inputs (works without JavaScript). */
  .wb-st-input { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .wb-st-empty { display: none; }
  .wb-status > .wb-per-0:checked ~ .wb-st-body .wb-st-period[data-per="1"] { display: none; }
  .wb-status > .wb-per-0:checked ~ .wb-st-body label[data-per-label="0"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-per-0:focus-visible ~ .wb-st-body label[data-per-label="0"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-per-1:checked ~ .wb-st-body .wb-st-period[data-per="0"] { display: none; }
  .wb-status > .wb-per-1:checked ~ .wb-st-body label[data-per-label="1"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-per-1:focus-visible ~ .wb-st-body label[data-per-label="1"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-svc-all:checked ~ .wb-st-body label[data-svc-label="all"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-svc-all:focus-visible ~ .wb-st-body label[data-svc-label="all"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-svc-0:checked ~ .wb-st-body .wb-st-inc:not([data-svc="0"]) { display: none; }
  .wb-status > .wb-svc-0:checked ~ .wb-st-body .wb-st-empty[data-svc="0"] { display: block; }
  .wb-status > .wb-svc-0:checked ~ .wb-st-body label[data-svc-label="0"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-svc-0:focus-visible ~ .wb-st-body label[data-svc-label="0"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-svc-1:checked ~ .wb-st-body .wb-st-inc:not([data-svc="1"]) { display: none; }
  .wb-status > .wb-svc-1:checked ~ .wb-st-body .wb-st-empty[data-svc="1"] { display: block; }
  .wb-status > .wb-svc-1:checked ~ .wb-st-body label[data-svc-label="1"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-svc-1:focus-visible ~ .wb-st-body label[data-svc-label="1"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-svc-2:checked ~ .wb-st-body .wb-st-inc:not([data-svc="2"]) { display: none; }
  .wb-status > .wb-svc-2:checked ~ .wb-st-body .wb-st-empty[data-svc="2"] { display: block; }
  .wb-status > .wb-svc-2:checked ~ .wb-st-body label[data-svc-label="2"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-svc-2:focus-visible ~ .wb-st-body label[data-svc-label="2"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  .wb-status > .wb-svc-3:checked ~ .wb-st-body .wb-st-inc:not([data-svc="3"]) { display: none; }
  .wb-status > .wb-svc-3:checked ~ .wb-st-body .wb-st-empty[data-svc="3"] { display: block; }
  .wb-status > .wb-svc-3:checked ~ .wb-st-body label[data-svc-label="3"] { color: var(--wb-primary); box-shadow: inset 0 0 0 1px var(--wb-primary); }
  .wb-status > .wb-svc-3:focus-visible ~ .wb-st-body label[data-svc-label="3"] { outline: 2px solid var(--wb-primary); outline-offset: 2px; }
  /* Soft perspective grid with a glow behind the status hero; decorative, below the content. */
  .wb-st-grid::before { content: ''; position: absolute; z-index: -1; left: -30%; right: -30%; top: 22%; bottom: -12%; background-image: linear-gradient(rgb(59 130 246 / .28) 1px, transparent 1px), linear-gradient(90deg, rgb(59 130 246 / .28) 1px, transparent 1px); background-size: 56px 56px; transform: perspective(700px) rotateX(58deg); transform-origin: top; mask-image: linear-gradient(to bottom, transparent, #000 25%, #000 70%, transparent); pointer-events: none; }
  .wb-st-grid::after { content: ''; position: absolute; z-index: -1; inset: 20% 10% auto; height: 50%; background: radial-gradient(closest-side, rgb(56 189 248 / .18), transparent); pointer-events: none; }
  /* Hero tabs (variant "tabs"): radio inputs switch photo + text without JavaScript (keyboard: arrow keys). */
  .wb-tab-input { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .wb-tab-media, .wb-tab-text { display: none; }
  .wb-tab-label:hover { box-shadow: inset 0 0 0 1px var(--wb-accent); }
  .wb-tabs > .wb-tab-input:nth-of-type(1):checked ~ .wb-tabs-grid [data-tab="0"].wb-tab-media, .wb-tabs > .wb-tab-input:nth-of-type(1):checked ~ .wb-tabs-grid [data-tab="0"].wb-tab-text { display: block; }
  .wb-tabs > .wb-tab-input:nth-of-type(1):checked ~ .wb-tabs-grid label[data-tab="0"] { color: var(--wb-accent); box-shadow: inset 0 0 0 1px var(--wb-accent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
  .wb-tabs > .wb-tab-input:nth-of-type(1):focus-visible ~ .wb-tabs-grid label[data-tab="0"] { outline: 2px solid var(--wb-accent); outline-offset: 2px; }
  .wb-tabs > .wb-tab-input:nth-of-type(2):checked ~ .wb-tabs-grid [data-tab="1"].wb-tab-media, .wb-tabs > .wb-tab-input:nth-of-type(2):checked ~ .wb-tabs-grid [data-tab="1"].wb-tab-text { display: block; }
  .wb-tabs > .wb-tab-input:nth-of-type(2):checked ~ .wb-tabs-grid label[data-tab="1"] { color: var(--wb-accent); box-shadow: inset 0 0 0 1px var(--wb-accent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
  .wb-tabs > .wb-tab-input:nth-of-type(2):focus-visible ~ .wb-tabs-grid label[data-tab="1"] { outline: 2px solid var(--wb-accent); outline-offset: 2px; }
  .wb-tabs > .wb-tab-input:nth-of-type(3):checked ~ .wb-tabs-grid [data-tab="2"].wb-tab-media, .wb-tabs > .wb-tab-input:nth-of-type(3):checked ~ .wb-tabs-grid [data-tab="2"].wb-tab-text { display: block; }
  .wb-tabs > .wb-tab-input:nth-of-type(3):checked ~ .wb-tabs-grid label[data-tab="2"] { color: var(--wb-accent); box-shadow: inset 0 0 0 1px var(--wb-accent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
  .wb-tabs > .wb-tab-input:nth-of-type(3):focus-visible ~ .wb-tabs-grid label[data-tab="2"] { outline: 2px solid var(--wb-accent); outline-offset: 2px; }
  .wb-tabs > .wb-tab-input:nth-of-type(4):checked ~ .wb-tabs-grid [data-tab="3"].wb-tab-media, .wb-tabs > .wb-tab-input:nth-of-type(4):checked ~ .wb-tabs-grid [data-tab="3"].wb-tab-text { display: block; }
  .wb-tabs > .wb-tab-input:nth-of-type(4):checked ~ .wb-tabs-grid label[data-tab="3"] { color: var(--wb-accent); box-shadow: inset 0 0 0 1px var(--wb-accent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
  .wb-tabs > .wb-tab-input:nth-of-type(4):focus-visible ~ .wb-tabs-grid label[data-tab="3"] { outline: 2px solid var(--wb-accent); outline-offset: 2px; }
}

@media (width < 640px) {
  [data-wb-hide-phone] { display: none; }
  [data-wb-pad-phone="none"] { padding-block: 0; }
  [data-wb-pad-phone="sm"] { padding-block: var(--wb-space-sm); }
  [data-wb-pad-phone="md"] { padding-block: var(--wb-space-md); }
  [data-wb-pad-phone="lg"] { padding-block: var(--wb-space-lg); }
  [data-wb-pad-phone="xl"] { padding-block: var(--wb-space-xl); }
}
@media (640px <= width < 1024px) {
  [data-wb-hide-tablet] { display: none; }
  [data-wb-pad-tablet="none"] { padding-block: 0; }
  [data-wb-pad-tablet="sm"] { padding-block: var(--wb-space-sm); }
  [data-wb-pad-tablet="md"] { padding-block: var(--wb-space-md); }
  [data-wb-pad-tablet="lg"] { padding-block: var(--wb-space-lg); }
  [data-wb-pad-tablet="xl"] { padding-block: var(--wb-space-xl); }
}
@media (prefers-reduced-motion: no-preference) {
  [data-wb-entrance="fade"] > div { animation: wb-section-fade 320ms ease-out both; }
  [data-wb-entrance="rise"] > div { animation: wb-section-rise 320ms ease-out both; }
  @keyframes wb-section-fade { from { opacity: 0.5; } }
  @keyframes wb-section-rise { from { opacity: 0.5; transform: translateY(10px); } }
}

.wb-freeform { display: grid; gap: var(--wb-space-sm); }
.wb-freeform-block { min-width: 0; overflow-wrap: anywhere; }
@media (width >= 1024px) {
  .wb-freeform { grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: minmax(1rem, auto); }
  .wb-freeform-block {
    grid-column: var(--wb-grid-column, 1) / span var(--wb-grid-width, 12);
    grid-row: var(--wb-grid-row, auto);
  }
}
`,Ci=`
(function(){
  var sel = null, editing = null;
  function send(m){ parent.postMessage(Object.assign({ wb: 1 }, m), '*'); }
  function startEdit(f){
    if (editing === f) return;
    editing = f; f.setAttribute('contenteditable', 'plaintext-only'); f.focus();
    var r = document.createRange(); r.selectNodeContents(f); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    send({ type: 'edit-start' });
  }
  // Keyboard access: every editable text is focusable; Enter or F2 starts editing.
  document.querySelectorAll('[data-wb-field]').forEach(function(f){ if (f.tagName !== 'IMG') { f.setAttribute('tabindex', '0'); f.setAttribute('role', 'textbox'); f.setAttribute('aria-label', 'Edit text'); } });
  document.addEventListener('keydown', function(e){
    if (editing) return;
    var f = document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-wb-field]');
    if (f && f.tagName !== 'IMG' && (e.key === 'Enter' || e.key === 'F2')) { e.preventDefault(); e.stopImmediatePropagation(); startEdit(f); var sec = f.closest('[data-wb-section]'); if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') }); }
  });
  document.addEventListener('click', function(e){
    var a = e.target.closest('a'); if (a) e.preventDefault();
    var f = e.target.closest('[data-wb-field]');
    if (f && f.tagName !== 'IMG') {
      if (editing === f) return;
      e.preventDefault(); e.stopPropagation();
      startEdit(f);
    }
    var sec = e.target.closest('[data-wb-section]');
    if (sec) send({ type: 'select', id: sec.getAttribute('data-wb-section') });
  }, true);
  document.addEventListener('submit', function(e){ e.preventDefault(); }, true);
  document.addEventListener('input', function(e){ var f = e.target.closest && e.target.closest('[data-wb-field]'); if (f) send({ type: 'text', field: f.getAttribute('data-wb-field'), value: f.innerText }); });
  document.addEventListener('keydown', function(e){
    if (!editing) return;
    if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && !/^(P|DIV|BLOCKQUOTE)$/.test(editing.tagName))) { e.preventDefault(); editing.blur(); }
  });
  document.addEventListener('focusout', function(e){
    if (editing && e.target === editing) { var f = editing; editing = null; f.removeAttribute('contenteditable'); send({ type: 'commit', field: f.getAttribute('data-wb-field'), value: f.innerText }); }
  });
  var t; window.addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(function(){ send({ type: 'scroll', y: scrollY }); }, 80); });
  window.addEventListener('message', function(e){
    var d = e.data || {}; if (!d.wb) return;
    if (d.type === 'scroll') window.scrollTo(0, d.y);
    if (d.type === 'select') {
      if (sel) sel.classList.remove('wb-selected');
      sel = d.id ? document.querySelector('[data-wb-section="' + d.id + '"]') : null;
      if (sel) { sel.classList.add('wb-selected'); if (d.reveal) sel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    if (d.type === 'motion' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var section = Array.from(document.querySelectorAll('[data-wb-section]')).find(function(node){ return node.getAttribute('data-wb-section') === d.id; });
      if (!section || !section.firstElementChild) return;
      section.removeAttribute('data-wb-entrance');
      void section.offsetWidth;
      section.setAttribute('data-wb-entrance', d.effect);
    }
    if (d.type === 'overflow') send({ type: 'overflow', value: document.documentElement.scrollWidth > innerWidth + 1, width: innerWidth });
  });
  send({ type: 'ready' });
})();`,Ai="@media(width>=1024px){.wb-freeform{outline:1px dashed #818cf8;background-image:repeating-linear-gradient(to right,#818cf826 0,#818cf826 1px,transparent 1px,transparent calc(100% / 12));}.wb-freeform-block{outline:1px dashed #818cf880;}}",Ni="[data-wb-field]{cursor:text}[data-wb-field]:focus-visible{outline:2px solid #6366F1;outline-offset:2px}[data-wb-field]:hover{outline:2px dashed rgba(99,102,241,.6);outline-offset:2px}[contenteditable]{outline:2px solid #6366F1!important;outline-offset:2px;background:rgba(99,102,241,.06)}[data-wb-section]{position:relative}[data-wb-section]:hover{box-shadow:inset 0 0 0 1px rgba(99,102,241,.35)}.wb-selected{box-shadow:inset 0 0 0 2px #6366F1!important}";function es(e,n){const s=A(),a=s.site,r=a.pages.find(d=>d.id===e)??a.pages[0],i=yt(a).find(d=>d.page.id===e),o=ve(a,i?.page??r,{target:"preview",locale:s.locale,editable:n,inlineCss:wt(a)+(Ni+(s.mode==="pro"?Ai:""))},i);return n?o.replace("</body>",`<script>${Ci}<\/script></body>`):o}function Ei(e,n){window.dispatchEvent(new CustomEvent("wb-section-motion",{detail:{id:e,effect:n}}))}function Ii(){const e=T(h=>h.site),n=T(h=>h.mode),s=T(h=>h.pageId),a=T(h=>h.locale),r=T(h=>h.device),i=T(h=>h.sectionId),o=C.useRef(null),d=C.useRef(0),[p,c]=C.useState(null),l=C.useRef(null),[u,m]=C.useState({w:0,h:0});C.useEffect(()=>{const h=l.current;if(!h)return;const g=new ResizeObserver(()=>m({w:h.clientWidth-32,h:h.clientHeight-32}));return g.observe(h),()=>g.disconnect()},[]);const y=C.useMemo(()=>p??(e?es(s,!0):""),[p,e,s,a,n]);if(C.useEffect(()=>{const h=g=>{if(g.source!==o.current?.contentWindow||!g.data?.wb)return;const b=g.data,w=A();if(b.type==="ready"&&(o.current?.contentWindow?.postMessage({wb:1,type:"scroll",y:d.current},"*"),o.current?.contentWindow?.postMessage({wb:1,type:"select",id:w.sectionId},"*")),b.type==="scroll"&&(d.current=b.y??0),b.type==="select"&&b.id&&je(b.id),b.type==="edit-start"&&c(y),(b.type==="text"||b.type==="commit")&&b.field&&w.site){const[k,v]=b.field.split("|");if(!k||!v)return;const S=ln(w.site,k,v,w.locale,(b.value??"").replace(/\u00a0/g," ").replace(/\n+$/,""));b.type==="text"?j(S,{transient:!0}):(j(S),c(null))}};return window.addEventListener("message",h),()=>window.removeEventListener("message",h)},[y]),C.useEffect(()=>{const h=g=>{const{id:b,effect:w}=g.detail;o.current?.contentWindow?.postMessage({wb:1,type:"motion",id:b,effect:w},"*")};return window.addEventListener("wb-section-motion",h),()=>window.removeEventListener("wb-section-motion",h)},[]),C.useEffect(()=>{o.current?.contentWindow?.postMessage({wb:1,type:"select",id:i,reveal:!0},"*")},[i]),!e)return null;const f=u.w?Math.min(1,u.w/r):1;return t.jsx("div",{ref:l,className:"h-full overflow-auto bg-slate-950 p-2 sm:p-4",children:t.jsx("div",{className:"mx-auto",style:{width:r*f,height:u.h?u.h:void 0},children:t.jsx("iframe",{ref:o,title:"Canvas",sandbox:"allow-scripts",srcDoc:y,className:"origin-top-left rounded-lg bg-white shadow-2xl ring-1 ring-slate-800",style:{width:r,height:u.h?u.h/f:"70vh",transform:`scale(${f})`}})})})}async function Ri(e){const n=[];for(const s of e)for(const a of[360,768,1280]){const r=document.createElement("iframe");r.setAttribute("sandbox","allow-scripts"),r.style.cssText=`position:fixed;left:-20000px;top:0;width:${a}px;height:800px;border:0`,r.srcdoc=es(s,!0),document.body.appendChild(r);const i=await new Promise(o=>{const d=setTimeout(()=>{window.removeEventListener("message",p),o(!1)},4e3);function p(c){c.source!==r.contentWindow||!c.data?.wb||(c.data.type==="ready"&&setTimeout(()=>r.contentWindow?.postMessage({wb:1,type:"overflow"},"*"),150),c.data.type==="overflow"&&(clearTimeout(d),window.removeEventListener("message",p),o(!!c.data.value)))}window.addEventListener("message",p)});r.remove(),n.push({pageId:s,width:a,overflow:i})}return n}function xe(e,n){return U(e)&&typeof e[n]=="string"?e[n]:""}async function Pi(){const n=await A().platform.pickFile(["image/png","image/jpeg","image/webp","image/svg+xml",".png",".jpg",".jpeg",".webp",".svg"]);if(!n)return null;if(n.bytes.length>4*1024*1024)return await workspaceDialog("Max 4 MB per image",{notice:true}),null;let s=n.mime.startsWith("image/")?n.mime:"image/jpeg",a="";for(let m=0;m<n.bytes.length;m+=32768)a+=String.fromCharCode(...n.bytes.subarray(m,m+32768));let r=btoa(a);const o=await(m=>new Promise(y=>{const f=new Image;f.onload=()=>y(f),f.onerror=()=>y(null),f.src=m}))(`data:${s};base64,${r}`);let d={width:o?.naturalWidth||1600,height:o?.naturalHeight||1e3};const p=2400;if(o&&s!=="image/svg+xml"&&(n.bytes.length>4e5||Math.max(d.width,d.height)>p)){const m=Math.min(1,p/Math.max(d.width,d.height)),y=document.createElement("canvas");y.width=Math.round(d.width*m),y.height=Math.round(d.height*m),y.getContext("2d").drawImage(o,0,0,y.width,y.height);let f=y.toDataURL("image/webp",.82);f.startsWith("data:image/webp")||(f=y.toDataURL("image/jpeg",.85)),s=f.slice(5,f.indexOf(";")),r=f.slice(f.indexOf(",")+1),d={width:y.width,height:y.height}}const c=s==="image/webp"?"webp":s==="image/jpeg"?"jpg":(n.name.split(".").pop()??"jpg").toLowerCase().replace(/[^a-z0-9]/g,""),l=`/assets/uploads/${St(n.name.replace(/\.[^.]+$/,""))||"image"}-${Date.now().toString(36)}.${c}`,u=A().site;return j({...u,assets:[...u.assets,{path:l,mime:s,data:r}]},{guard:!1,transient:!0}),{src:l,...d}}function Pt({def:e,value:n,onChange:s,site:a,locale:r,lang:i,pro:o,freeform:d}){const p=e.label[i];if(e.pro&&!o)return null;switch(e.kind){case"text":case"textarea":{const c=xe(n,r);return t.jsx(L,{label:p,count:e.max?{n:c.length,max:e.max}:void 0,children:l=>e.kind==="text"?t.jsx(R,{id:l,value:c,onChange:u=>s({...U(n)?n:{},[r]:u.target.value})}):t.jsx(be,{id:l,value:c,onChange:u=>s({...U(n)?n:{},[r]:u.target.value})})})}case"number":return t.jsx(L,{label:p,children:c=>t.jsx(R,{id:c,type:"number",value:typeof n=="number"?n:"",onChange:l=>s(l.target.value===""?void 0:Number(l.target.value))})});case"boolean":return t.jsxs("label",{className:"mb-3 flex items-center gap-2 text-sm text-slate-200",children:[t.jsx("input",{type:"checkbox",className:"h-4 w-4 accent-indigo-500",checked:n===!0,onChange:c=>s(c.target.checked)}),p]});case"icon":return t.jsx(L,{label:p,children:c=>t.jsx(F,{id:c,value:typeof n=="string"?n:"",onChange:l=>s(l.target.value),children:Object.keys(un).map(l=>t.jsx("option",{children:l},l))})});case"collection":return t.jsx(L,{label:p,children:c=>t.jsx(F,{id:c,value:typeof n=="string"?n:"",onChange:l=>s(l.target.value),children:a.collections.map(l=>t.jsx("option",{value:l.id,children:xe(l.label,r)||l.id},l.id))})});case"form":return t.jsx(L,{label:p,children:c=>t.jsx(F,{id:c,value:typeof n=="string"?n:"",onChange:l=>s(l.target.value),children:a.forms.map(l=>t.jsx("option",{children:l.id},l.id))})});case"link":{const c=U(n)?n:{label:{},href:""},l=a.pages.map(u=>u.slug?`/${u.slug}`:"/");return t.jsxs("fieldset",{className:"mb-3 rounded-lg border border-slate-800 p-3",children:[t.jsx("legend",{className:"px-1 text-xs font-semibold text-slate-300",children:p}),t.jsx(L,{label:i==="ru"?"Текст":"Label",count:{n:xe(c.label,r).length,max:40},children:u=>t.jsx(R,{id:u,value:xe(c.label,r),onChange:m=>s({...c,label:{...U(c.label)?c.label:{},[r]:m.target.value}})})}),t.jsx(L,{label:i==="ru"?"Куда ведёт":"Destination",children:u=>t.jsxs(t.Fragment,{children:[t.jsx(R,{id:u,list:`${u}-pages`,value:typeof c.href=="string"?c.href:"",onChange:m=>s({...c,href:m.target.value}),placeholder:"/contact, #section, https://…"}),t.jsx("datalist",{id:`${u}-pages`,children:l.map(m=>t.jsx("option",{value:m},m))})]})}),o?t.jsxs("label",{className:"flex items-center gap-2 text-xs text-slate-300",children:[t.jsx("input",{type:"checkbox",className:"accent-indigo-500",checked:c.external===!0,onChange:u=>s({...c,external:u.target.checked})}),i==="ru"?"Открывать в новой вкладке":"Open in a new tab"]}):null]})}case"image":{const c=U(n)?n:null;return t.jsxs("fieldset",{className:"mb-3 rounded-lg border border-slate-800 p-3",children:[t.jsx("legend",{className:"px-1 text-xs font-semibold text-slate-300",children:p}),c?t.jsxs("p",{className:"mb-2 truncate text-[11px] text-slate-400",children:[String(c.src)," · ",String(c.width),"×",String(c.height)," ",mn(String(c.src))?t.jsx(ie,{children:"built-in"}):null]}):t.jsx("p",{className:"mb-2 text-xs text-slate-500",children:"—"}),t.jsxs("div",{className:"mb-2 flex flex-wrap gap-2",children:[t.jsx($,{size:"sm",variant:"secondary",onClick:async()=>{const l=await Pi();l&&s({...c??{},...l,alt:c?.alt??{}})},children:i==="ru"?"Загрузить":"Upload"}),c?t.jsx($,{size:"sm",variant:"ghost",onClick:()=>s(void 0),children:i==="ru"?"Убрать":"Remove"}):t.jsx($,{size:"sm",variant:"ghost",onClick:()=>s({src:"/assets/img/wb-abstract-1.svg",width:1600,height:1e3,alt:{}}),children:i==="ru"?"Иллюстрация":"Illustration"})]}),c?t.jsx(L,{label:i==="ru"?"Alt-описание (для Google и незрячих)":"Alt text (Google & screen readers)",count:{n:xe(c.alt,r).length,max:125},children:l=>t.jsx(R,{id:l,value:xe(c.alt,r),onChange:u=>s({...c,alt:{...U(c.alt)?c.alt:{},[r]:u.target.value}})})}):null,c&&o?t.jsxs("label",{className:"flex items-center gap-2 text-xs text-slate-300",children:[t.jsx("input",{type:"checkbox",className:"accent-indigo-500",checked:c.priority===!0,onChange:l=>s({...c,priority:l.target.checked})}),"LCP: fetchpriority=high"]}):null]})}case"list":{const c=Array.isArray(n)?n:[],l=e.maxItems??12;return t.jsxs("fieldset",{className:"mb-3 rounded-lg border border-slate-800 p-3",children:[t.jsxs("legend",{className:"px-1 text-xs font-semibold text-slate-300",children:[p," ",t.jsxs("span",{className:"text-slate-500",children:["(",c.length,"/",l,")"]})]}),c.map((u,m)=>t.jsxs("details",{className:"mb-2 rounded-lg bg-slate-950/60 ring-1 ring-slate-800",open:c.length<=2,children:[t.jsxs("summary",{className:"flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs text-slate-300",children:[t.jsxs("span",{className:"truncate",children:[m+1,". ",xe(U(u)?u.title??u.name??u.q??u.label??u.question??u.value??u.quote:null,r)||"—"]}),t.jsxs("span",{className:"flex gap-1",children:[t.jsx($,{size:"sm",variant:"ghost","aria-label":"Up",disabled:m===0,onClick:y=>{y.preventDefault();const f=[...c];[f[m-1],f[m]]=[f[m],f[m-1]],s(f)},children:"↑"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Delete",onClick:y=>{y.preventDefault(),s(c.filter((f,h)=>h!==m))},children:"✕"})]})]}),t.jsx("div",{className:"px-3 pb-2",children:(e.item??[]).map(y=>t.jsx(Pt,{def:y,value:U(u)?u[y.key]:void 0,onChange:f=>s(c.map((h,g)=>g===m?{...U(h)?h:{},[y.key]:f}:h)),site:a,locale:r,lang:i,pro:o},y.key))})]},m)),t.jsxs($,{size:"sm",variant:"secondary",disabled:c.length>=l,onClick:()=>s([...c,structuredClone(U(c[c.length-1])?c[c.length-1]:{})]),children:["+ ",i==="ru"?"Добавить":"Add"]})]})}case"blocks":return t.jsx(Oi,{label:p,value:n,onChange:s,site:a,locale:r,lang:i,pro:o,freeform:d});default:return null}}const Jt={heading:["Заголовок","Heading"],text:["Текст","Text"],image:["Фото","Image"],button:["Кнопка","Button"],link:["Ссылка","Link"],list:["Список","List"]},Di={heading:{key:"text",label:{ru:"Текст заголовка",en:"Heading text"},kind:"text",max:90},text:{key:"text",label:{ru:"Текст",en:"Text"},kind:"textarea",max:1200},list:{key:"text",label:{ru:"Пункты (по строке)",en:"Items (one per line)"},kind:"textarea",max:1200},image:{key:"image",label:{ru:"Изображение",en:"Image"},kind:"image"},button:{key:"link",label:{ru:"Кнопка",en:"Button"},kind:"link"},link:{key:"link",label:{ru:"Ссылка",en:"Link"},kind:"link"}};function Oi({label:e,value:n,onChange:s,site:a,locale:r,lang:i,pro:o,freeform:d}){const p=hn({cols:n}),[c,l]=C.useState(null),[u,m]=C.useState(null),y=()=>{l(null),m(null)},f=(w,k)=>i==="ru"?w:k,h=w=>Object.fromEntries(a.meta.locales.map(k=>[k,w])),g=w=>w==="image"?{kind:w,image:{src:"/assets/img/wb-abstract-1.svg",width:1600,height:1e3,alt:{}}}:w==="button"||w==="link"?{kind:w,link:{label:h(f("Подробнее","Learn more")),href:"/"}}:{kind:w,text:h(w==="heading"?f("Новый заголовок","New heading"):w==="list"?f(`Пункт 1
Пункт 2`,`Item 1
Item 2`):f("Новый текст","New text"))},b=w=>xe(w.kind==="button"||w.kind==="link"?w.link?.label:w.kind==="image"?w.image?.alt:w.text,r).split(`
`)[0]||"—";return t.jsxs("fieldset",{className:"mb-3 rounded-lg border border-slate-800 p-3",children:[t.jsx("legend",{className:"px-1 text-xs font-semibold text-slate-300",children:e}),t.jsx("p",{className:"mb-2 text-[11px] text-slate-400",children:f(`Позиции сетки: ${p.length} колонк${p.length===1?"а":p.length<5?"и":""}. На телефоне колонки идут друг под другом.`,`Grid positions: ${p.length} column${p.length===1?"":"s"}. On phones columns stack.`)}),p.map((w,k)=>t.jsxs("div",{className:K("mb-3 rounded-lg bg-slate-950/60 p-2 ring-1",u===k?"ring-indigo-400":"ring-slate-800"),onDragOver:v=>{!c||c.column===k||(v.preventDefault(),v.dataTransfer.dropEffect="move",m(k))},onDrop:v=>{c&&(v.preventDefault(),s(qe(p,c.column,c.index,k)),y())},role:"group","aria-label":f(`Колонка ${k+1}`,`Column ${k+1}`),children:[t.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2",children:[t.jsxs("p",{className:"text-xs font-semibold text-indigo-200",children:[f("Колонка","Column")," ",k+1]}),t.jsx($,{size:"sm",variant:"ghost",disabled:p.length<=1,onClick:()=>s(gn(p,k)),"aria-label":f(`Удалить колонку ${k+1} (блоки перейдут в соседнюю)`,`Remove column ${k+1} (blocks move to the neighbour)`),children:"✕"})]}),w.blocks.length===0?t.jsx("p",{className:"mb-1 text-[11px] text-slate-500",children:f("Пусто","Empty")}):null,w.blocks.map((v,S)=>{const D=Di[v.kind],O=fn(v.position),E=I=>s(p.map((ne,W)=>W===k?{blocks:ne.blocks.map((se,J)=>J===S?{...se,...I}:se)}:ne)),N=D.key;return t.jsxs("details",{className:"mb-1 rounded bg-slate-900 ring-1 ring-slate-800",children:[t.jsxs("summary",{className:"flex cursor-pointer items-center justify-between gap-1 px-2 py-1.5 text-xs text-slate-300",children:[o?t.jsx("span",{className:"cursor-grab select-none px-1 text-slate-500",draggable:!0,"aria-hidden":"true",title:f("Перетащить в другую колонку","Drag into another column"),onDragStart:I=>{I.dataTransfer.setData("text/plain",String(S)),I.dataTransfer.effectAllowed="move",l({column:k,index:S})},onDragEnd:y,children:"⠿"}):null,t.jsxs("span",{className:"truncate",children:[t.jsx("b",{children:f(...Jt[v.kind])})," · ",b(v)]}),t.jsxs("span",{className:"flex shrink-0 gap-0.5",children:[t.jsx($,{size:"sm",variant:"ghost","aria-label":f("Блок выше","Block up"),disabled:S===0,onClick:I=>{I.preventDefault(),s(ot(p,k,S,-1))},children:"↑"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":f("Блок ниже","Block down"),disabled:S===w.blocks.length-1,onClick:I=>{I.preventDefault(),s(ot(p,k,S,1))},children:"↓"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":f("В колонку слева","To the left column"),disabled:k===0,onClick:I=>{I.preventDefault(),s(qe(p,k,S,k-1))},children:"←"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":f("В колонку справа","To the right column"),disabled:k===p.length-1,onClick:I=>{I.preventDefault(),s(qe(p,k,S,k+1))},children:"→"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":f("Удалить блок","Delete block"),onClick:I=>{I.preventDefault(),s(xn(p,k,S))},children:"✕"})]})]}),t.jsxs("div",{className:"px-2 pb-2",children:[t.jsx(Pt,{def:D,value:v[N],site:a,locale:r,lang:i,pro:o,onChange:I=>E({[N]:I})}),o&&d?t.jsxs("div",{className:"mt-2 rounded border border-slate-800 p-2",children:[t.jsxs("label",{className:"flex items-center gap-2 text-xs",children:[t.jsx("input",{type:"checkbox",checked:!!O,onChange:I=>E({position:I.target.checked?{column:1,row:1,width:12}:void 0})}),f("Задать позицию на компьютере","Set desktop position")]}),O?[{key:"column",label:f("Колонка","Grid column"),max:12},{key:"row",label:f("Строка","Grid row"),max:48},{key:"width",label:f("Ширина в колонках","Column span"),max:13-O.column}].map(({key:I,label:ne,max:W})=>t.jsx(L,{label:ne,children:se=>t.jsx(F,{id:se,value:O[I],onChange:J=>{const H={...O,[I]:Number(J.target.value)};E({position:{...H,width:Math.min(H.width,13-H.column)}})},children:Array.from({length:W},(J,H)=>t.jsx("option",{children:H+1},H+1))})},I)):null]}):null]})]},S)}),t.jsx("div",{className:"mt-1 flex flex-wrap gap-1",role:"group","aria-label":f(`Добавить блок в колонку ${k+1}`,`Add a block to column ${k+1}`),children:bn.map(v=>t.jsxs($,{size:"sm",variant:"secondary",onClick:()=>s(yn(p,k,g(v))),children:["+ ",f(...Jt[v])]},v))})]},k)),t.jsxs($,{size:"sm",variant:"secondary",disabled:p.length>=vn,onClick:()=>s(wn(p)),children:["+ ",f("Колонка","Column")]})]})}function Fi(){const e=T(h=>h.site),n=T(h=>h.sectionId),s=T(h=>h.locale),a=T(h=>h.lang),r=T(h=>h.mode),i=T(h=>h.notes),o=r==="pro",d=n?Ae(e,n):void 0,[p,c]=C.useState(null);if(!d)return t.jsx("p",{className:"p-4 text-sm text-slate-400",children:a==="ru"?"Выберите секцию на холсте или в списке слева. Кликните по тексту на холсте, чтобы изменить его.":"Select a section on the canvas or in the list. Click any text on the canvas to edit it."});const l=d.section,u=pe[l.type],m=h=>j(kt(A().site,l.id,h)),y=(h,g)=>j(zi(A().site,l.id,h,g)),f=i.filter(h=>h.path.includes(l.id)||d.loc.where==="page"&&h.path.startsWith(`pages.${d.loc.pageIndex}.sections.${d.loc.index}`));return t.jsxs("div",{children:[t.jsxs("div",{className:"flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3",children:[t.jsxs("div",{children:[t.jsx("p",{className:"text-sm font-semibold text-white",children:u.label[a]}),t.jsxs("p",{className:"text-[11px] text-slate-500",children:[l.type," · ",l.id]})]}),d.loc.where==="page"?t.jsxs("div",{className:"flex gap-1",children:[t.jsx($,{size:"sm",variant:"ghost","aria-label":"Up",onClick:()=>j(Oe(e,l.id,-1)),children:"↑"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Down",onClick:()=>j(Oe(e,l.id,1)),children:"↓"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Duplicate",onClick:()=>j(vt(e,l.id)),children:"⧉"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Delete",onClick:()=>{j(cn(e,l.id)),je(null)},children:"🗑"})]}):null]}),$t(l)?t.jsxs("div",{role:"note","aria-label":a==="ru"?"Демоданные":"Demo data",className:"border-b border-slate-800 bg-amber-500/10 px-4 py-3",children:[t.jsx("p",{className:"text-xs text-amber-200",children:a==="ru"?"Здесь вымышленные примеры (цифры, отзывы или клиенты из шаблона). Замените их своими. Пока пометка стоит, «Проверка» предупреждает, а на холсте видна метка; на сайт она не попадает.":"This holds invented examples (figures, reviews or clients from the template). Replace them with your own. While marked, QA warns and the canvas shows a label; the published site never does."}),t.jsx($,{size:"sm",variant:"secondary",className:"mt-2",onClick:()=>j(dn(A().site,l.id)),children:a==="ru"?"Это мои данные":"These are my data"})]}):null,f.length?t.jsx("div",{className:"space-y-1 border-b border-slate-800 px-4 py-3",children:f.slice(0,6).map((h,g)=>t.jsxs("p",{className:K("text-[11px]",h.level==="fixed"?"text-emerald-300":"text-amber-300"),children:[h.level==="fixed"?"✓":"!"," ",h.message]},g))}):null,t.jsxs(P,{title:a==="ru"?"Содержимое":"Content",children:[u.variants.length>1?t.jsx(L,{label:a==="ru"?"Вариант раскладки":"Layout variant",children:h=>t.jsx(F,{id:h,value:l.variant,onChange:g=>m({variant:g.target.value}),children:u.variants.filter(g=>g!=="freeform"||o||l.variant==="freeform").map(g=>t.jsx("option",{value:g,disabled:g==="freeform"&&!o,children:g==="freeform"?a==="ru"?"Свободная сетка (Профи)":"Free grid (Pro)":g},g))})}):null,u.fields.filter(h=>!h.variants||h.variants.includes(l.variant)).map(h=>t.jsx(Pt,{def:h,value:l.props[h.key],onChange:g=>y(h.key,g),site:e,locale:s,lang:a,pro:o,freeform:l.variant==="freeform"},h.key))]}),t.jsxs(P,{title:a==="ru"?"Оформление":"Style",children:[t.jsx(L,{label:a==="ru"?"Фон":"Background",children:h=>t.jsx(F,{id:h,value:l.style.background,onChange:g=>m({style:{...l.style,background:g.target.value}}),children:["background","surface","primary","secondary","dark"].map(g=>t.jsx("option",{children:g},g))})}),u.columns[1]>1&&l.type!=="columns"?t.jsx(L,{label:`${a==="ru"?"Колонки на десктопе":"Desktop columns"}: ${l.style.columns}`,hint:a==="ru"?"На телефонах сетка автоматически перестраивается в 1–2 колонки.":"On phones the grid collapses to 1–2 columns automatically.",children:h=>t.jsx("input",{id:h,type:"range",className:"w-full accent-indigo-500",min:o?1:u.columns[0],max:o?6:u.columns[1],value:l.style.columns,onChange:g=>m({style:{...l.style,columns:Number(g.target.value)}})})}):null,o?t.jsxs(t.Fragment,{children:[t.jsx(L,{label:a==="ru"?"Вертикальные отступы":"Vertical padding",children:h=>t.jsx(F,{id:h,value:l.style.paddingY,onChange:g=>m({style:{...l.style,paddingY:g.target.value}}),children:["none","sm","md","lg","xl"].map(g=>t.jsx("option",{children:g},g))})}),t.jsx(L,{label:a==="ru"?"Выравнивание":"Alignment",children:h=>t.jsxs(F,{id:h,value:l.style.align,onChange:g=>m({style:{...l.style,align:g.target.value}}),children:[t.jsx("option",{children:"left"}),t.jsx("option",{children:"center"})]})}),t.jsx(L,{label:a==="ru"?"Уровень заголовка":"Heading level",children:h=>t.jsxs(F,{id:h,value:String(l.style.headingLevel??""),onChange:g=>m({style:{...l.style,headingLevel:g.target.value?Number(g.target.value):void 0}}),children:[t.jsx("option",{value:"",children:"auto"}),t.jsx("option",{value:"1",children:"H1"}),t.jsx("option",{value:"2",children:"H2"}),t.jsx("option",{value:"3",children:"H3"})]})})]}):null,t.jsxs("label",{className:"flex items-center gap-2 text-sm text-slate-200",children:[t.jsx("input",{type:"checkbox",className:"h-4 w-4 accent-indigo-500",checked:l.hidden,onChange:h=>m({hidden:h.target.checked})}),a==="ru"?"Скрыть секцию":"Hide section"]})]}),o&&d.loc.where==="page"?t.jsxs(P,{title:a==="ru"?"Адаптивность и анимация":"Responsive layout and motion",children:[["phone","tablet"].map(h=>{const g=l.style.responsive?.[h],b=h==="phone"?a==="ru"?"Телефон":"Phone":a==="ru"?"Планшет":"Tablet",w=k=>m({style:{...l.style,responsive:{...l.style.responsive,[h]:{...g,...k}}}});return t.jsxs("div",{className:"mb-4",children:[t.jsx(L,{label:`${b} · ${a==="ru"?"Вертикальные отступы":"Vertical padding"}`,children:k=>t.jsxs(F,{id:k,value:g?.paddingY??"",onChange:v=>w({paddingY:v.target.value||void 0}),children:[t.jsx("option",{value:"",children:a==="ru"?"Базовое значение":"Use base value"}),["none","sm","md","lg","xl"].map(v=>t.jsx("option",{children:v},v))]})}),l.type!=="hero"?t.jsxs("label",{className:"flex items-center gap-2 text-sm text-slate-200",children:[t.jsx("input",{type:"checkbox",checked:g?.hidden??!1,onChange:k=>w({hidden:k.target.checked||void 0})}),a==="ru"?`Скрыть: ${b}`:`Hide on ${b.toLowerCase()}`]}):null]},h)}),t.jsx(L,{label:a==="ru"?"Появление при загрузке":"Entrance on page load",children:h=>t.jsxs(F,{id:h,value:l.style.entrance??"",onChange:g=>m({style:{...l.style,entrance:g.target.value||void 0}}),children:[t.jsx("option",{value:"",children:a==="ru"?"Без анимации":"No animation"}),t.jsx("option",{value:"fade",children:a==="ru"?"Плавное появление":"Fade in"}),t.jsx("option",{value:"rise",children:a==="ru"?"Появление снизу":"Rise in"})]})}),t.jsx($,{size:"sm",variant:"secondary",disabled:!l.style.entrance,onClick:()=>{l.style.entrance&&Ei(l.id,l.style.entrance)},children:a==="ru"?"Проиграть на холсте":"Play on canvas"})]}):null,o?t.jsxs(P,{title:a==="ru"?"Атрибуты (Профи)":"Attributes (Pro)",children:[t.jsx(L,{label:"id (anchor)",hint:"#id",children:h=>t.jsx(R,{id:h,value:l.attrs.id??"",onChange:g=>m({attrs:{...l.attrs,id:g.target.value.replace(/[^A-Za-z0-9_-]/g,"")||void 0}})})}),t.jsx(L,{label:"class",children:h=>t.jsx(R,{id:h,value:l.attrs.className,onChange:g=>m({attrs:{...l.attrs,className:g.target.value}}),placeholder:"e.g. scroll-mt-24"})}),t.jsx(L,{label:"data-* (key=value per line)",children:h=>t.jsx(be,{id:h,value:Object.entries(l.attrs.data).map(([g,b])=>`${g}=${b}`).join(`
`),onChange:g=>m({attrs:{...l.attrs,data:Object.fromEntries(g.target.value.split(`
`).map(b=>b.split("=")).filter(([b])=>b&&/^[a-z][a-z0-9-]*$/.test(b.trim())).map(([b,...w])=>[b.trim(),w.join("=").trim()]))}})})}),t.jsx(L,{label:"JSON",hint:a==="ru"?"Изменения применяются только после проверки схемой.":"Applied only after schema validation.",children:h=>t.jsxs(t.Fragment,{children:[t.jsx(be,{id:h,className:"font-mono text-[11px]",rows:10,value:p?.id===l.id?p.text:JSON.stringify(l,null,2),onChange:g=>c({id:l.id,text:g.target.value})}),p?.error?t.jsx("p",{className:"mt-1 text-[11px] text-rose-300",role:"alert",children:p.error}):null,t.jsx($,{size:"sm",className:"mt-2",disabled:p?.id!==l.id,onClick:()=>{try{const g=pn.safeParse({...JSON.parse(p.text),id:l.id});if(!g.success){c({...p,error:g.error.issues.map(b=>`${b.path.join(".")}: ${b.message}`).join("; ")});return}j(ts(A().site,l.id,g.data)),c(null)}catch(g){c({...p,error:g.message})}},children:a==="ru"?"Применить JSON":"Apply JSON"})]})})]}):null]})}function zi(e,n,s,a){const r=Ae(e,n);if(!r)return e;const i={...$n(r.section.props,s,a)};return a===void 0&&delete i[s],_t(ts(e,n,{...r.section,props:i}))}function ts(e,n,s){const a=Ae(e,n);if(!a)return e;if(a.loc.where==="layout")return{...e,layout:{...e.layout,[a.loc.slot]:s}};const{pageIndex:r,index:i}=a.loc;return{...e,pages:e.pages.map((o,d)=>d!==r?o:{...o,sections:o.sections.map((p,c)=>c===i?s:p)})}}function Xt(e,n){return n?e.replace("</body>",`${Nt}
</body>`):e}function ns(e,n){const s=new Map;for(const a of kn(e,"html")){const r=ve(e,a.page,{target:"html",locale:a.locale,cssHref:"/assets/site.css",jsHref:"/assets/site.js"},a.detail);s.set(Sn(e,a,"html"),_s(Xt(r,n.badge),js(e),Ls(e)))}s.set("404.html",Xt(ve(e,_n(e),{target:"html",cssHref:"/assets/site.css",jsHref:"/assets/site.js"}),n.badge)),s.set("assets/site.css",wt(e)),s.set("assets/site.js",Lt),s.set("THIRD_PARTY_NOTICES.txt",jt);for(const[a,r]of Tt(e))s.set(a,r);return s.set("favicon.svg",Ct(e)),s.set("manifest.webmanifest",At(e)),s.set("robots.txt",Ln(e,{})),s.set("sitemap.xml",Ts(e,"html")),s.set("src/input.css",Qn.replace('@source "../../core";','@source "../**/*.html";').replace('@source "./site.js";','@source "../assets/site.js";')),s.set("src/site.json",Ue(e)),s.set("package.json",JSON.stringify({name:"site",private:!0,scripts:{"build:css":"tailwindcss -i src/input.css -o assets/site.tailwind.css --minify"},devDependencies:{"@tailwindcss/cli":"^4.3.5",tailwindcss:"^4.3.5"}},null,2)),s.set("README.md",`# ${e.meta.name}

Exported by **webstudio Baddyy** (static HTML5 + Tailwind CSS + JS).

- Upload everything except \`src/\`, \`package.json\` and this file to the web root (Netlify, Cloudflare Pages, GitHub Pages, any Apache/nginx hosting).
- \`assets/site.css\` already contains the compiled Tailwind CSS and theme tokens — no CDN, no build step required.
- Forms: set an endpoint in webstudio Baddyy (e.g. Formspree) or they open the visitor's mail app (mailto).
- Rebuild CSS after manual edits: \`npm i && npm run build:css\` (the theme variables stay at the top of site.css).
`),s.set(".htaccess",Mi),s}const Mi=`# webstudio Baddyy — Apache hardening for static sites
Options -Indexes
ErrorDocument 404 /404.html
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  <FilesMatch "\\.(css|js|svg|png|jpe?g|webp|avif|woff2)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
<FilesMatch "^(package\\.json|README\\.md)$">
  Require all denied
</FilesMatch>
RedirectMatch 404 ^/src/
`,Bi=`/**
 * Built-in offline illustrations (/assets/img/wb-<kind>-<n>.svg). They are generated from the
 * site's theme colours, so changing the theme recolours every placeholder image.
 */
import type { Theme } from './schema';
import { shade } from './tokens';

export const ART_RE = /^\\/assets\\/img\\/wb-(abstract|portrait|product|building|food|medical|industry|ui)-(\\d+)\\.svg$/;

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function isBuiltinArt(path: string): boolean {
  return ART_RE.test(path);
}

export function artSvg(path: string, theme: Theme): string | null {
  const m = ART_RE.exec(path);
  if (!m) return null;
  const kind = m[1]!;
  const n = Number(m[2]);
  const r = rng(n + kind.length * 31);
  const c = theme.colors;
  const pal = [c.primary, c.secondary, c.accent, shade(c.primary, 0.35), shade(c.secondary, -0.25)];
  const pick = () => pal[Math.floor(r() * pal.length)]!;
  const W = kind === 'portrait' ? 400 : 1600;
  const H = kind === 'portrait' ? 400 : 1000;
  let body = '';
  if (kind === 'ui') return uiSvg(n, theme, r);
  if (kind === 'portrait') {
    body = \`<rect width="400" height="400" fill="\${shade(pick(), 0.55)}"/><circle cx="200" cy="160" r="72" fill="\${shade(c.primary, -0.1)}"/><path d="M60 400c10-90 70-140 140-140s130 50 140 140z" fill="\${shade(c.secondary, -0.1)}"/>\`;
  } else {
    body = \`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${pick()}"/><stop offset="1" stop-color="\${shade(pick(), -0.3)}"/></linearGradient></defs><rect width="\${W}" height="\${H}" fill="url(#g)"/>\`;
    const shapes = 7 + Math.floor(r() * 6);
    for (let i = 0; i < shapes; i++) {
      const x = Math.round(r() * W), y = Math.round(r() * H), s = Math.round(80 + r() * 420), o = (0.12 + r() * 0.35).toFixed(2), col = pick();
      const k = Math.floor(r() * 3);
      body += k === 0
        ? \`<circle cx="\${x}" cy="\${y}" r="\${s / 2}" fill="\${col}" opacity="\${o}"/>\`
        : k === 1
          ? \`<rect x="\${x - s / 2}" y="\${y - s / 2}" width="\${s}" height="\${s}" rx="\${Math.round(s / 8)}" transform="rotate(\${Math.round(r() * 90)} \${x} \${y})" fill="\${col}" opacity="\${o}"/>\`
          : \`<path d="M\${x} \${y - s / 2}L\${x + s / 2} \${y + s / 2}H\${x - s / 2}z" fill="\${col}" opacity="\${o}"/>\`;
    }
    if (kind !== 'abstract') {
      const glyph: Record<string, string> = {
        product: '<path d="M640 360l160-90 160 90v200l-160 90-160-90z" fill="#fff" opacity=".85"/>',
        building: '<path d="M560 760V330l160-80v510M720 760V250l160 80v430M880 760V420l160 60v280" fill="none" stroke="#fff" stroke-width="18" opacity=".85"/>',
        food: '<circle cx="800" cy="500" r="190" fill="none" stroke="#fff" stroke-width="18" opacity=".85"/><circle cx="800" cy="500" r="120" fill="#fff" opacity=".25"/>',
        medical: '<path d="M760 330h80v130h130v80H840v130h-80V540H630v-80h130z" fill="#fff" opacity=".85"/>',
        industry: '<path d="M520 760V520l140 80v-80l140 80v-80l140 80V340h80v420z" fill="#fff" opacity=".8"/>',
      };
      body += glyph[kind] ?? '';
    }
  }
  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${W} \${H}" width="\${W}" height="\${H}" role="img" aria-hidden="true">\${body}</svg>\`;
}

/**
 * Product-interface illustration: an app window with a sidebar, a sprint header with progress and a
 * task board. Drawn from the theme colours only; no text, so it fits every language.
 */
function uiSvg(n: number, theme: Theme, r: () => number): string {
  const c = theme.colors;
  const line = shade(c.text, 0.86);
  const soft = shade(c.text, 0.7);
  const tags = [c.primary, c.secondary, c.accent, shade(c.primary, 0.3)];
  const bar = (x: number, y: number, w: number, h: number, fill: string, rx = h / 2) => \`<rect x="\${x}" y="\${y}" width="\${Math.round(w)}" height="\${h}" rx="\${rx}" fill="\${fill}"/>\`;
  let b = \`<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${shade(c.primary, 0.82)}"/><stop offset="1" stop-color="\${shade(c.secondary, 0.7)}"/></linearGradient>\`
    + \`<filter id="sh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="\${shade(c.text, -0.2)}" flood-opacity=".22"/></filter></defs>\`
    + \`<rect width="1600" height="1000" fill="url(#bg)"/>\`
    + \`<g filter="url(#sh)"><rect x="90" y="80" width="1420" height="840" rx="26" fill="\${c.background}"/></g>\`
    // title bar
    + \`<path d="M90 106a26 26 0 0 1 26-26h1368a26 26 0 0 1 26 26v38H90z" fill="\${shade(c.text, 0.93)}"/>\`
    + ['#F87171', '#FBBF24', '#34D399'].map((f, i) => \`<circle cx="\${124 + i * 28}" cy="112" r="8" fill="\${f}"/>\`).join('')
    + bar(560, 102, 480, 20, c.background, 10)
    // sidebar
    + \`<rect x="90" y="144" width="270" height="776" fill="\${shade(c.primary, 0.92)}"/>\`
    + bar(122, 176, 36, 36, c.primary, 10) + bar(172, 186, 120, 16, soft);
  for (let i = 0; i < 7; i++) {
    const y = 250 + i * 54;
    if (i === 1) b += bar(110, y - 14, 230, 44, shade(c.primary, 0.75), 12);
    b += bar(130, y, 20, 16, i === 1 ? c.primary : soft, 5) + bar(164, y, 90 + Math.round(r() * 80), 16, i === 1 ? c.primary : soft);
  }
  // header: title, avatars, primary button, sprint progress
  b += bar(410, 180, 340, 30, shade(c.text, 0.25), 10) + bar(410, 226, 220, 16, soft);
  for (let i = 0; i < 4; i++) b += \`<circle cx="\${1170 + i * 34}" cy="198" r="20" fill="\${tags[i % tags.length]}" stroke="\${c.background}" stroke-width="5"/>\`;
  b += bar(1330, 176, 150, 46, c.primary, 12) + bar(1360, 193, 90, 12, c.background);
  const done = 0.45 + r() * 0.35;
  b += bar(410, 268, 1070, 12, line) + bar(410, 268, 1070 * done, 12, c.accent);
  // board: four columns of task cards
  const colW = 252, gap = 20;
  for (let col = 0; col < 4; col++) {
    const x = 410 + col * (colW + gap);
    b += bar(x, 312, colW, 576, shade(c.text, 0.95), 16) + bar(x + 18, 334, 90 + Math.round(r() * 50), 16, soft) + bar(x + colW - 52, 330, 34, 24, line, 12);
    const cards = 2 + Math.floor(r() * 2) + (col === 1 ? 1 : 0);
    let y = 374;
    for (let k = 0; k < cards && y < 800; k++) {
      const h = 108 + Math.round(r() * 28);
      b += \`<rect x="\${x + 14}" y="\${y}" width="\${colW - 28}" height="\${h}" rx="12" fill="\${c.background}" stroke="\${line}" stroke-width="2"/>\`;
      b += bar(x + 30, y + 18, 54 + Math.round(r() * 30), 14, tags[Math.floor(r() * tags.length)]!, 7);
      b += bar(x + 30, y + 44, colW - 90 - Math.round(r() * 50), 14, shade(c.text, 0.45)) + bar(x + 30, y + 68, colW - 120 - Math.round(r() * 40), 12, soft);
      b += \`<circle cx="\${x + colW - 44}" cy="\${y + h - 26}" r="13" fill="\${tags[(k + col) % tags.length]}"/>\`;
      if (col === 3) b += \`<path d="M\${x + colW - 92} \${y + h - 26}l8 8 16-16" fill="none" stroke="\${c.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>\`;
      y += h + 16;
    }
  }
  void n;
  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000" role="img" aria-hidden="true">\${b}</svg>\`;
}

export function svgDataUri(svg: string): string {
  return \`data:image/svg+xml;charset=utf-8,\${encodeURIComponent(svg)}\`;
}
`,Ui=`/**
 * Demo data: sections whose figures, reviews or client names are invented examples (catalogue
 * templates and fresh sections). They carry \`attrs.data['wb-demo']\`, are labelled on the canvas and in
 * the template demo, and QA warns until the user replaces them or confirms they are their own.
 * Exports never show the label.
 */
import type { Section, SectionType, Site } from './schema';

export const DEMO_KEY = 'wb-demo';
/** Section types whose example content is figures, testimonials or client names. */
export const DEMO_TYPES: ReadonlySet<SectionType> = new Set(['stats', 'testimonials', 'logos']);

export const isDemo = (s: Section): boolean => s.attrs?.data?.[DEMO_KEY] === 'true';

export function withDemo<T extends Section>(s: T): T {
  return DEMO_TYPES.has(s.type) ? { ...s, attrs: { ...s.attrs, data: { ...s.attrs.data, [DEMO_KEY]: 'true' } } } : s;
}

export interface DemoPlace { pageId: string; slug: string; sectionId: string; type: SectionType }

export function demoSections(site: Site): DemoPlace[] {
  return site.pages.flatMap((p) => p.sections.filter((s) => !s.hidden && isDemo(s)).map((s) => ({ pageId: p.id, slug: p.slug, sectionId: s.id, type: s.type })));
}

/** "These are my real figures / reviews": drop the demo mark from one section. */
export function confirmDemo(site: Site, sectionId: string): Site {
  return {
    ...site,
    pages: site.pages.map((p) => (p.sections.some((s) => s.id === sectionId) ? {
      ...p,
      sections: p.sections.map((s) => {
        if (s.id !== sectionId || !isDemo(s)) return s;
        const data = { ...s.attrs.data };
        delete data[DEMO_KEY];
        return { ...s, attrs: { ...s.attrs, data } };
      }),
    } : p)),
  };
}

export const DEMO_LABEL = {
  en: { stats: 'Demo figures — replace with your own', testimonials: 'Demo reviews — fictional, replace with real ones', logos: 'Demo client names — fictional, replace with real ones' },
  ru: { stats: 'Демо-цифры — замените своими', testimonials: 'Демо-отзывы — вымышленные, замените настоящими', logos: 'Демо-клиенты — вымышленные, замените настоящими' },
} as const;
`,Hi=`const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';

/** Short, collision-resistant id with a readable prefix: \`sec_k3j9x2ab\`. */
export function uid(prefix: string, len = 8): string {
  const bytes = new Uint8Array(len);
  globalThis.crypto.getRandomValues(bytes);
  let out = '';
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return \`\${prefix}_\${out}\`;
}

const TRANSLIT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

/** URL-safe slug, transliterates Cyrillic, strips diacritics. */
export function slugify(input: string, max = 60): string {
  const s = input
    .toLowerCase()
    .split('')
    .map((c) => TRANSLIT[c] ?? c)
    .join('')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return s.slice(0, max).replace(/-+$/g, '');
}

/** Make \`base\` unique among \`taken\` by appending -2, -3 … */
export function uniqueSlug(base: string, taken: Iterable<string>): string {
  const set = new Set(taken);
  if (!set.has(base)) return base;
  for (let i = 2; ; i++) if (!set.has(\`\${base}-\${i}\`)) return \`\${base}-\${i}\`;
}
`,qi=`import type { LText, Page, Section, Site } from '../schema';
import { t } from '../schema';
import { raw, type AttrValue, type VNode } from './vnode';

/**
 * Where the markup goes:
 * - preview: in-app canvas (editable attributes, data: URIs for assets)
 * - html:    static export
 * - php:     PHP export (editable texts go through wb_t(), collections through PHP loops)
 * - next:    Next.js export (React adapter, links without trailing slash)
 */
export type RenderTarget = 'preview' | 'html' | 'php' | 'next';

export interface RenderOptions {
  target: RenderTarget;
  locale?: string;
  editable?: boolean;
  /** Resolve an asset path to a URL (preview uses data: URIs). */
  assetUrl?: (path: string) => string;
}

export interface RenderCtx {
  site: Site;
  page: Page;
  locale: string;
  target: RenderTarget;
  editable: boolean;
  /** Format an internal href for this target and locale. */
  href(path: string): string;
  asset(path: string): string;
  /** Localised text for a section prop path, as a child node. */
  text(section: Section, path: string, value: LText | string | undefined): VNode;
  /** Same, for use inside an attribute (alt, aria-label …). */
  attr(section: Section, path: string, value: LText | string | undefined): AttrValue;
  /** data-wb-field attribute for inline editing in the preview. */
  field(section: Section, path: string): Record<string, string>;
  /** Plain resolved string (for logic, never for PHP-overridable output). */
  str(value: LText | string | undefined): string;
  /** Heading level guard: exactly one H1 per page. */
  h1Used: boolean;
}

export const phpString = (s: string) => \`'\${s.replace(/\\\\/g, '\\\\\\\\').replace(/'/g, "\\\\'")}'\`;

export function trailing(target: RenderTarget): boolean {
  return target !== 'next';
}

/** URL path of a page/slug for a locale. Default locale lives at the root. */
export function pagePath(site: Site, slug: string, locale: string, target: RenderTarget): string {
  const prefix = locale === site.meta.defaultLocale ? '' : \`/\${locale}\`;
  if (!slug) return prefix ? (trailing(target) ? \`\${prefix}/\` : prefix) : '/';
  return \`\${prefix}/\${slug}\${trailing(target) ? '/' : ''}\`;
}

/** Output file of a page for file-based exports: '' → index.html, 'about' → about/index.html. */
export function pageFile(site: Site, slug: string, locale: string, ext: 'html' | 'php'): string {
  const prefix = locale === site.meta.defaultLocale ? '' : \`\${locale}/\`;
  return \`\${prefix}\${slug ? \`\${slug}/\` : ''}index.\${ext}\`;
}

export function absoluteUrl(site: Site, path: string): string {
  return (site.meta.baseUrl || '') + path;
}

export function createCtx(site: Site, page: Page, opts: RenderOptions): RenderCtx {
  const locale = opts.locale ?? site.meta.defaultLocale;
  const def = site.meta.defaultLocale;
  const str = (v: LText | string | undefined) => (typeof v === 'string' ? v : t(v, locale, def));
  const layoutIds = new Set([site.layout.header?.id, site.layout.footer?.id].filter(Boolean));
  // Shared layout sections use one key for all pages, so an admin edit of the header applies site-wide.
  const key = (s: Section, path: string) => \`\${layoutIds.has(s.id) ? 'layout' : page.id}.\${s.id}.\${path}.\${locale}\`;
  const ctx: RenderCtx = {
    site,
    page,
    locale,
    target: opts.target,
    editable: !!opts.editable,
    h1Used: false,
    str,
    href(path) {
      if (!path) return '#';
      if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
      if (!path.startsWith('/')) return path;
      const [beforeHash, hash = ''] = path.split('#') as [string, string?];
      // A query (e.g. /contact?product=…) pre-fills form fields; it is kept after the formatted path.
      const [p, query = ''] = beforeHash.split('?') as [string, string?];
      const clean = p.replace(/\\/+$/, '');
      const segs = clean.split('/').filter(Boolean);
      const slug = segs.join('/');
      const isPageOrDir = !/\\.[a-z0-9]+$/i.test(clean);
      let out = isPageOrDir ? pagePath(site, slug, locale, opts.target) : clean;
      if (query) out += \`?\${query}\`;
      if (hash) out += \`#\${hash}\`;
      return out;
    },
    asset(path) {
      return opts.assetUrl ? opts.assetUrl(path) : path;
    },
    text(s, path, value) {
      const v = str(value);
      if (opts.target === 'php' && typeof value !== 'string') return raw(\`<?= wb_t(\${phpString(key(s, path))}, \${phpString(v)}) ?>\`);
      return v;
    },
    attr(s, path, value) {
      const v = str(value);
      if (opts.target === 'php' && typeof value !== 'string') return raw(\`<?= wb_t(\${phpString(key(s, path))}, \${phpString(v)}) ?>\`);
      return v;
    },
    field(s, path) {
      const out: Record<string, string> = {};
      if (ctx.editable) out['data-wb-field'] = \`\${s.id}|\${path}\`;
      return out;
    },
  };
  return ctx;
}
`,Wi=`/** Full-page rendering: <head> metadata, JSON-LD, body layout and collection detail pages. */
import { artSvg, isBuiltinArt, svgDataUri } from '../art';
import type { Collection, CollectionItem, LText, Page, Section, Site } from '../schema';
import { t } from '../schema';
import { slugify } from '../ids';
import { asImg, asL, asLink, CONTAINER } from '../sections/kit';
import { jsonLd, renderSection } from '../sections/library';
import { absoluteUrl, createCtx, pagePath, type RenderCtx, type RenderOptions } from './context';
import { h, raw, toHtml, type VNode } from './vnode';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  canonical: string;
  noindex: boolean;
  alternates: { locale: string; href: string }[];
  ogImage: string;
  lcpImage?: { src: string; width: number; height: number };
}

/** A collection item rendered as a page (/news/<slug>/). */
export interface DetailPage { kind: 'detail'; collection: Collection; item: CollectionItem; page: Page }

export function detailPages(site: Site): DetailPage[] {
  return site.collections
    .filter((c) => c.kind !== 'generic')
    .flatMap((c) => c.items.filter((i) => !i.draft).map((item) => {
      const title = asL(item.data.title) ?? { [site.meta.defaultLocale]: item.slug };
      // Meta description: the summary, extended with the start of the body when it is too short for Google.
      const summary = asL(item.data.summary) ?? {};
      const body = asL(item.data.body) ?? {};
      const description: LText = {};
      for (const l of site.meta.locales) {
        const sum = t(summary, l, site.meta.defaultLocale);
        const extra = t(body, l, site.meta.defaultLocale).replace(/##\\s*/g, '').replace(/\\s+/g, ' ').trim();
        let d = sum;
        if (d.length < 110 && extra && !extra.startsWith(sum)) d = \`\${sum.replace(/[.\\s]+$/, '')}. \${extra}\`;
        const ctxLabel = \`\${t(c.label, l, site.meta.defaultLocale)} — \${site.meta.name}\`;
        if (d.length < 70 && !d.includes(site.meta.name)) d = \`\${t(title, l, site.meta.defaultLocale)}: \${d.replace(/[.\\s]+$/, '')}. \${ctxLabel}.\`;
        description[l] = d.length > 158 ? \`\${d.slice(0, 155).replace(/\\s+\\S*$/, '')}…\` : d;
      }
      const page: Page = { id: \`\${c.id}-\${item.slug}\`, slug: \`\${c.id}/\${item.slug}\`, title, description, noindex: false, sections: [] };
      return { kind: 'detail' as const, collection: c, item, page };
    }));
}

const loc = (v: LText | undefined, site: Site, locale: string) => t(v, locale, site.meta.defaultLocale);

/** Short titles get the brand appended (Google shows 50–60 characters; very short titles are rewritten). */
export function seoTitle(site: Site, raw: string): string {
  const title = raw.trim() || site.meta.name;
  if (title.length >= 30 || title.includes(site.meta.name)) return title;
  const branded = \`\${title} — \${site.meta.name}\`;
  return branded.length <= 60 ? branded : title;
}

export function pageMeta(site: Site, page: Page, locale: string, target: RenderOptions['target']): PageMeta {
  const path = pagePath(site, page.slug, locale, target);
  const title = seoTitle(site, loc(page.title, site, locale));
  const description = loc(page.description, site, locale);
  const hero = page.sections.find((s) => s.type === 'hero' && !s.hidden);
  const heroImg = hero ? asImg(hero.props.image) : undefined;
  return {
    title,
    description,
    path,
    // noindex pages (e.g. 404) get no canonical / hreflang — they must not point search engines at themselves.
    canonical: site.meta.baseUrl && !page.noindex ? absoluteUrl(site, pagePath(site, page.slug, locale, target)) : '',
    noindex: page.noindex,
    alternates: site.meta.locales.length > 1 && site.meta.baseUrl && !page.noindex ? site.meta.locales.map((l) => ({ locale: l, href: absoluteUrl(site, pagePath(site, page.slug, l, target)) })) : [],
    ogImage: site.seo.ogImage ? (site.seo.ogImage.startsWith('http') ? site.seo.ogImage : absoluteUrl(site, site.seo.ogImage)) : '',
    lcpImage: heroImg && (hero!.props.image as { priority?: unknown }).priority !== false ? { src: heroImg.src, width: heroImg.width, height: heroImg.height } : undefined,
  };
}

export function structuredData(site: Site, page: Page, locale: string, target: RenderOptions['target'], detail?: DetailPage): Record<string, unknown>[] {
  const org = site.seo.organization;
  const base = site.meta.baseUrl;
  const out: Record<string, unknown>[] = [];
  const orgLd: Record<string, unknown> = { '@context': 'https://schema.org', '@type': org.type, name: org.name || site.meta.name };
  if (base) orgLd.url = base + '/';
  if (org.logo) orgLd.logo = org.logo.startsWith('http') ? org.logo : base + org.logo;
  if (org.email) orgLd.email = org.email;
  if (org.phone) orgLd.telephone = org.phone;
  if (org.address) orgLd.address = { '@type': 'PostalAddress', streetAddress: org.address };
  if (org.sameAs.length) orgLd.sameAs = org.sameAs;
  if (!page.slug) {
    out.push(orgLd);
    const ws: Record<string, unknown> = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.meta.name, inLanguage: locale };
    if (base) ws.url = base + '/';
    out.push(ws);
  } else if (base) {
    const crumbs = [{ name: loc(site.pages.find((p) => !p.slug)?.title, site, locale) || site.meta.name, path: pagePath(site, '', locale, target) }];
    if (detail) {
      const listing = site.pages.find((p) => p.slug === detail.collection.id);
      crumbs.push({ name: loc(listing?.title ?? detail.collection.label, site, locale), path: pagePath(site, detail.collection.id, locale, target) });
    }
    crumbs.push({ name: loc(page.title, site, locale), path: pagePath(site, page.slug, locale, target) });
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: base + c.path })) });
  }
  if (detail) {
    const d = detail.item.data;
    const img = asImg(d.image);
    if (detail.collection.kind === 'posts') {
      out.push({ '@context': 'https://schema.org', '@type': 'Article', headline: loc(page.title, site, locale), datePublished: detail.item.publishedAt, ...(img && base ? { image: base + img.src } : {}), author: { '@type': 'Organization', name: org.name || site.meta.name } });
    } else {
      const price = typeof d.priceValue === 'number' ? d.priceValue : undefined;
      out.push({ '@context': 'https://schema.org', '@type': 'Product', name: loc(page.title, site, locale), description: loc(asL(d.summary), site, locale), ...(img && base ? { image: base + img.src } : {}), ...(price !== undefined ? { offers: { '@type': 'Offer', price, priceCurrency: typeof d.currency === 'string' ? d.currency : 'USD' } } : {}) });
    }
  }
  return out;
}

function detailBody(ctx: RenderCtx, d: DetailPage): VNode {
  const { site, locale } = ctx;
  const data = d.item.data;
  const img = asImg(data.image);
  const body = loc(asL(data.body), site, locale) || loc(asL(data.summary), site, locale);
  const listing = site.pages.find((p) => p.slug === d.collection.id);
  // Optional item action ("Request a price", "Order this set"): shown under the price and after the description.
  const cta = asLink(data.cta);
  ctx.h1Used = true;
  return h('article', { class: 'wb-section bg-background py-(--wb-space-lg) text-text' },
    h('div', { class: cx2(CONTAINER, 'max-w-3xl') },
      h('nav', { class: 'mb-6 text-sm text-muted', 'aria-label': 'Breadcrumb' },
        h('a', { class: 'hover:underline', href: pagePath(site, '', locale, ctx.target) }, loc(site.pages.find((p) => !p.slug)?.title, site, locale) || site.meta.name),
        ' / ',
        listing ? h('a', { class: 'hover:underline', href: pagePath(site, d.collection.id, locale, ctx.target) }, loc(listing.title, site, locale)) : loc(d.collection.label, site, locale)),
      d.collection.kind === 'posts' && d.item.publishedAt ? h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-muted' }, h('time', { datetime: d.item.publishedAt }, d.item.publishedAt.slice(0, 10))) : null,
      d.collection.kind === 'products' && typeof data.category === 'string' ? h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-accent' }, data.category) : null,
      h('h1', { class: 'mt-2 font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl' }, loc(d.page.title, site, locale)),
      img ? h('img', { class: 'mt-8 h-auto w-full rounded-(--wb-radius) object-cover', src: ctx.asset(img.src), alt: loc(img.alt, site, locale) || loc(d.page.title, site, locale), width: img.width, height: img.height, loading: 'eager', fetchpriority: 'high', decoding: 'sync' }) : null,
      d.collection.kind === 'products' && typeof data.price === 'string' ? h('p', { class: 'mt-6 text-2xl font-bold' }, data.price) : null,
      cta ? h('p', { class: 'mt-6' }, h('a', { class: 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110', href: ctx.href(cta.href) }, loc(cta.label, site, locale))) : null,
      articleBody(body, locale),
      cta ? h('p', { class: 'mt-8' }, h('a', { class: 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5', href: ctx.href(cta.href) }, loc(cta.label, site, locale))) : null,
      h('p', { class: 'mt-10' }, h('a', { class: 'inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: listing ? pagePath(site, d.collection.id, locale, ctx.target) : pagePath(site, '', locale, ctx.target) }, '← ', loc(listing?.title ?? d.collection.label, site, locale)))));
}

const cx2 = (...p: string[]) => p.join(' ');

/** Article body: blank line = paragraph, "## Title" = H2 with anchor; ≥ 2 headings add a table of contents. */
export function articleBody(body: string, locale: string): VNode {
  const blocks = body.split(/\\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const used = new Set<string>();
  const heads: { id: string; text: string }[] = [];
  const nodes = blocks.map((b) => {
    const m = /^##\\s+(.+)$/.exec(b);
    if (!m) return h('p', null, b);
    const text = m[1]!.trim();
    let id = slugify(text) || 'section';
    for (let i = 2; used.has(id); i++) id = \`\${slugify(text)}-\${i}\`;
    used.add(id);
    heads.push({ id, text });
    return h('h2', { id, class: 'mt-10 scroll-mt-24 font-heading text-2xl font-semibold' }, text);
  });
  const toc = heads.length >= 2
    ? h('nav', { class: 'mt-8 rounded-(--wb-radius) bg-surface p-5', 'aria-label': locale === 'ru' ? 'Содержание' : 'Contents' },
        h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-muted' }, locale === 'ru' ? 'Содержание' : 'Contents'),
        h('ol', { class: 'mt-3 list-decimal space-y-1 pl-5' }, heads.map((x) => h('li', null, h('a', { class: 'text-primary hover:underline', href: \`#\${x.id}\` }, x.text)))))
    : null;
  return [toc, h('div', { class: 'mt-8 space-y-5 text-lg leading-relaxed' }, nodes)];
}

export interface RenderedPage { meta: PageMeta; body: VNode; jsonLd: Record<string, unknown>[]; ctx: RenderCtx }

/** Render a page body (header, main, footer) and collect its metadata. */
export function renderPage(site: Site, page: Page, opts: RenderOptions, detail?: DetailPage): RenderedPage {
  const ctx = createCtx(site, page, { ...opts, assetUrl: opts.assetUrl ?? defaultAssetUrl(site, opts.target) });
  const layoutSection = (s: Section | null) => (s ? renderSection(s, ctx) : null);
  const main = detail ? detailBody(ctx, detail) : page.sections.filter((s) => s.type !== 'header' && s.type !== 'footer').map((s) => renderSection(s, ctx));
  const body = [
    h('a', { class: 'wb-skip', href: '#main' }, site.meta.locales.length && ctx.locale === 'ru' ? 'Перейти к содержанию' : 'Skip to content'),
    layoutSection(site.layout.header),
    h('main', { id: 'main' }, main),
    layoutSection(site.layout.footer),
  ];
  return { meta: pageMeta(site, page, ctx.locale, opts.target), body, jsonLd: structuredData(site, page, ctx.locale, opts.target, detail), ctx };
}

/** Preview resolves built-in art and uploaded assets to data: URIs; exports keep file paths. */
export function defaultAssetUrl(site: Site, target: RenderOptions['target']): (p: string) => string {
  if (target !== 'preview') return (p) => p;
  return (p) => {
    if (isBuiltinArt(p)) return svgDataUri(artSvg(p, site.theme)!);
    const a = site.assets.find((x) => x.path === p);
    return a ? \`data:\${a.mime};base64,\${a.data}\` : p;
  };
}

export interface DocumentOptions extends RenderOptions {
  cssHref?: string;
  inlineCss?: string;
  jsHref?: string;
  /** Extra raw head markup (generated code only). */
  headExtra?: string;
}

/** Complete HTML document for preview, static and PHP exports. */
export function renderDocument(site: Site, page: Page, opts: DocumentOptions, detail?: DetailPage): string {
  const r = renderPage(site, page, opts, detail);
  const m = r.meta;
  const head: VNode[] = [
    h('meta', { charset: 'utf-8' }),
    h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
    h('title', null, m.title),
    m.description ? h('meta', { name: 'description', content: m.description }) : null,
    m.noindex ? h('meta', { name: 'robots', content: 'noindex, nofollow' }) : null,
    m.canonical ? h('link', { rel: 'canonical', href: m.canonical }) : null,
    ...m.alternates.map((a) => h('link', { rel: 'alternate', hreflang: a.locale, href: a.href })),
    m.alternates.length ? h('link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(site, pagePath(site, page.slug, site.meta.defaultLocale, opts.target)) }) : null,
    h('meta', { property: 'og:type', content: detail?.collection.kind === 'posts' ? 'article' : 'website' }),
    h('meta', { property: 'og:title', content: m.title }),
    m.description ? h('meta', { property: 'og:description', content: m.description }) : null,
    m.canonical ? h('meta', { property: 'og:url', content: m.canonical }) : null,
    h('meta', { property: 'og:site_name', content: site.meta.name }),
    h('meta', { property: 'og:locale', content: r.ctx.locale }),
    m.ogImage ? h('meta', { property: 'og:image', content: m.ogImage }) : null,
    h('meta', { name: 'twitter:card', content: m.ogImage ? 'summary_large_image' : 'summary' }),
    site.seo.twitter ? h('meta', { name: 'twitter:site', content: site.seo.twitter }) : null,
    h('meta', { name: 'theme-color', content: site.theme.colors.primary }),
    opts.target !== 'preview' ? h('link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }) : null,
    opts.target !== 'preview' ? h('link', { rel: 'manifest', href: '/manifest.webmanifest' }) : null,
    m.lcpImage && !detail ? h('link', { rel: 'preload', as: 'image', href: r.ctx.asset(m.lcpImage.src), fetchpriority: 'high' }) : null,
    opts.cssHref ? h('link', { rel: 'stylesheet', href: opts.cssHref }) : null,
    opts.inlineCss ? h('style', null, raw(opts.inlineCss)) : null,
    opts.jsHref ? h('script', { src: opts.jsHref, defer: true }) : null,
    ...r.jsonLd.map((ld) => h('script', { type: 'application/ld+json' }, raw(jsonLd(ld)))),
    opts.headExtra ? raw(opts.headExtra) : null,
  ];
  return \`<!doctype html>\\n<html lang="\${r.ctx.locale}">\\n<head>\\n\${head.map(toHtml).filter(Boolean).join('\\n')}\\n</head>\\n<body class="bg-background font-body text-text antialiased">\\n\${toHtml(r.body)}\\n</body>\\n</html>\\n\`;
}

`,Vi=`/**
 * Minimal virtual DOM shared by every output: HTML preview/export, PHP export and the React
 * adapter shipped inside the Next.js export. Pure data — no DOM, no React.
 */
export interface VRaw { raw: string }
export type AttrValue = string | number | boolean | null | undefined | VRaw;
export interface VElement { t: string; a: Record<string, AttrValue>; c: VNode[] }
export type VNode = string | number | null | undefined | false | VElement | VRaw | VNode[];

export function h(t: string, a: Record<string, AttrValue> | null = null, ...c: VNode[]): VElement {
  return { t, a: a ?? {}, c };
}

/** Trusted raw markup — used only for generated code (PHP tags, JSON-LD), never for user content. */
export const raw = (s: string): VRaw => ({ raw: s });

export const isRaw = (v: unknown): v is VRaw => typeof v === 'object' && v !== null && 'raw' in v && !('t' in v);
export const isElement = (v: unknown): v is VElement => typeof v === 'object' && v !== null && 't' in v;

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function attrs(a: Record<string, AttrValue>): string {
  let out = '';
  for (const [k, v] of Object.entries(a)) {
    if (v === null || v === undefined || v === false) continue;
    if (!/^[A-Za-z_:@][\\w:.-]*$/.test(k)) continue; // drop unsafe attribute names
    if (/^on/i.test(k)) continue; // never emit inline event handlers
    if (v === true) { out += \` \${k}\`; continue; }
    const val = isRaw(v) ? v.raw : escapeHtml(String(v));
    out += \` \${k}="\${val}"\`;
  }
  return out;
}

export function toHtml(node: VNode): string {
  if (node === null || node === undefined || node === false) return '';
  if (typeof node === 'string') return escapeHtml(node);
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toHtml).join('');
  if (isRaw(node)) return node.raw;
  const open = \`<\${node.t}\${attrs(node.a)}>\`;
  if (VOID.has(node.t)) return open;
  return open + node.c.map(toHtml).join('') + \`</\${node.t}>\`;
}

/** Walk every element (used by tests and the section linter). */
export function walk(node: VNode, fn: (el: VElement) => void): void {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, fn));
  if (isElement(node)) { fn(node); node.c.forEach((n) => walk(n, fn)); }
}

/** Join class names, skipping falsy parts. */
export const cx = (...parts: (string | false | null | undefined)[]): string => parts.filter(Boolean).join(' ');
`,Gi=`/**
 * site.json v1 — the single source of truth of webstudio Baddyy.
 * Canvas, preview, exporters, admin panels and the QA auditor all consume this model.
 */
import { z } from 'zod';

export const SCHEMA_VERSION = 1 as const;
export const SCHEMA_URL = 'https://webstudiobaddyy.app/schema/site.v1.json';

const HEX = /^#[0-9a-fA-F]{6}$/;
const LOCALE = /^[a-z]{2,3}(-[A-Z]{2})?$/;

/** Localised text: \`{ en: "…", ru: "…" }\`. */
export const LText = z.record(z.string().regex(LOCALE), z.string());
export type LText = z.infer<typeof LText>;

export const Image = z.object({
  src: z.string(),
  alt: LText.default({}),
  width: z.number().int().positive().default(1600),
  height: z.number().int().positive().default(900),
  /** LCP candidate: loads eagerly with fetchpriority=high. */
  priority: z.boolean().optional(),
});
export type Image = z.infer<typeof Image>;

export const Link = z.object({
  label: LText,
  href: z.string(),
  external: z.boolean().optional(),
});
export type Link = z.infer<typeof Link>;

export const ColorTokens = z.object({
  primary: z.string().regex(HEX),
  secondary: z.string().regex(HEX),
  accent: z.string().regex(HEX),
  background: z.string().regex(HEX),
  surface: z.string().regex(HEX),
  text: z.string().regex(HEX),
  muted: z.string().regex(HEX),
});
export type ColorTokens = z.infer<typeof ColorTokens>;

export const FontId = z.enum(['system-sans', 'system-serif', 'humanist', 'geometric', 'mono']);
export type FontId = z.infer<typeof FontId>;

export const Theme = z.object({
  preset: z.string().default('custom'),
  colors: ColorTokens,
  fonts: z.object({ heading: FontId, body: FontId }),
  radius: z.enum(['none', 'sm', 'md', 'lg', 'full']).default('md'),
  buttonRadius: z.enum(['none', 'sm', 'md', 'lg', 'full']).optional(),
  spacing: z.enum(['compact', 'comfortable', 'spacious']).default('comfortable'),
  container: z.number().int().min(960).max(1440).default(1200),
});
export type Theme = z.infer<typeof Theme>;

export const SectionType = z.enum([
  'header', 'hero', 'logos', 'features', 'stats', 'about', 'services', 'gallery',
  'catalog', 'news', 'testimonials', 'pricing', 'team', 'faq', 'cta', 'contact', 'footer',
  'quiz', 'curriculum', 'schedule', 'links', 'search', 'process', 'columns', 'status', 'shop', 'selection',
]);
export type SectionType = z.infer<typeof SectionType>;

export const BgToken = z.enum(['background', 'surface', 'primary', 'secondary', 'dark']);
export const Space = z.enum(['none', 'sm', 'md', 'lg', 'xl']);

const ResponsiveSectionStyle = z.object({
  paddingY: Space.optional(),
  hidden: z.boolean().optional(),
});

export const SectionStyle = z.object({
  background: BgToken.default('background'),
  paddingY: Space.default('lg'),
  columns: z.number().int().min(1).max(6).default(3),
  align: z.enum(['left', 'center']).default('left'),
  responsive: z.object({
    phone: ResponsiveSectionStyle.optional(),
    tablet: ResponsiveSectionStyle.optional(),
  }).optional(),
  entrance: z.enum(['fade', 'rise']).optional(),
  /** Pro mode: semantic heading level of the section title (H1 is reserved for the page hero). */
  headingLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
});
export type SectionStyle = z.infer<typeof SectionStyle>;

export const SectionAttrs = z.object({
  id: z.string().regex(/^[A-Za-z][\\w-]*$/).optional(),
  className: z.string().default(''),
  data: z.record(z.string().regex(/^[a-z][a-z0-9-]*$/), z.string()).default({}),
});
export type SectionAttrs = z.infer<typeof SectionAttrs>;

export const Section = z.object({
  id: z.string().min(1),
  type: SectionType,
  variant: z.string().default('default'),
  props: z.record(z.string(), z.unknown()).default({}),
  style: SectionStyle.default({ background: 'background', paddingY: 'lg', columns: 3, align: 'left' }),
  attrs: SectionAttrs.default({ className: '', data: {} }),
  hidden: z.boolean().default(false),
});
export type Section = z.infer<typeof Section>;

export const Page = z.object({
  id: z.string().min(1),
  /** '' = home page, otherwise a path segment like 'about' or 'news'. */
  slug: z.string().regex(/^([a-z0-9]+(-[a-z0-9]+)*)?$/),
  title: LText,
  description: LText.default({}),
  noindex: z.boolean().default(false),
  sections: z.array(Section).default([]),
});
export type Page = z.infer<typeof Page>;

export const FieldType = z.enum(['text', 'richtext', 'number', 'image', 'date', 'url', 'boolean', 'select']);
export const CollectionField = z.object({
  key: z.string().regex(/^[a-z][a-zA-Z0-9_]*$/),
  label: LText.default({}),
  type: FieldType,
  required: z.boolean().default(false),
  localized: z.boolean().default(false),
  options: z.array(z.string()).optional(),
});
export type CollectionField = z.infer<typeof CollectionField>;

export const CollectionItem = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  data: z.record(z.string(), z.unknown()).default({}),
  publishedAt: z.string().optional(),
  draft: z.boolean().default(false),
});
export type CollectionItem = z.infer<typeof CollectionItem>;

export const Collection = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  label: LText,
  kind: z.enum(['posts', 'products', 'generic']).default('generic'),
  fields: z.array(CollectionField).min(1),
  items: z.array(CollectionItem).default([]),
});
export type Collection = z.infer<typeof Collection>;

export const FormField = z.object({
  name: z.string().regex(/^[a-z][a-z0-9_]*$/),
  type: z.enum(['text', 'email', 'tel', 'date', 'textarea', 'select', 'checkbox']),
  label: LText,
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
  maxLength: z.number().int().positive().max(10000).default(2000),
});
export type FormField = z.infer<typeof FormField>;

export const Form = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  fields: z.array(FormField).min(1),
  submitLabel: LText.default({}),
  successMessage: LText.default({}),
  /** Static HTML export: external endpoint (Formspree, own API). Empty → mailto fallback. */
  endpoint: z.string().default(''),
  /** Where leads are e-mailed (PHP/Next exports, optional). */
  notifyEmail: z.string().default(''),
});
export type Form = z.infer<typeof Form>;

export const Organization = z.object({
  type: z.enum(['Organization', 'LocalBusiness', 'Corporation', 'Restaurant', 'MedicalClinic', 'RealEstateAgent', 'Store', 'SoftwareApplication']).default('Organization'),
  name: z.string().default(''),
  logo: z.string().default(''),
  email: z.string().default(''),
  phone: z.string().default(''),
  address: z.string().default(''),
  sameAs: z.array(z.string()).default([]),
});

/** User-uploaded file embedded in the project (base64). Built-in art lives under /assets/img/wb-*. */
export const Asset = z.object({
  path: z.string().regex(/^\\/assets\\/[\\w./-]+$/),
  mime: z.string().regex(/^(image|font|application|video)\\/[\\w.+-]+$/),
  data: z.string(),
});
export type Asset = z.infer<typeof Asset>;

export const AdminSection = z.enum(['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log']);
/** Admin presets: which sections an editor sees first and how leads are treated. */
export const AdminPreset = z.enum(['landing', 'catalog', 'blog']);
export type AdminPreset = z.infer<typeof AdminPreset>;
export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;

export const Integrations = z.object({
  /** Google Analytics 4 measurement id (G-XXXXXXX). Empty = no analytics script at all. */
  gaId: z.string().regex(/^(G-[A-Z0-9]{4,})?$/).default(''),
  /** Google Tag Manager container id (GTM-XXXXXX). */
  gtmId: z.string().regex(/^(GTM-[A-Z0-9]{4,})?$/).default(''),
  /** Leads webhook (POST JSON). Telegram bot token/chat id are entered only in /admin, never exported. */
  webhookUrl: z.string().regex(/^(https:\\/\\/\\S+)?$/).default(''),
});
export type Integrations = z.infer<typeof Integrations>;
export type AdminSection = z.infer<typeof AdminSection>;

export const Site = z.object({
  $schema: z.string().optional(),
  version: z.literal(SCHEMA_VERSION),
  id: z.string().min(1),
  meta: z.object({
    name: z.string().min(1),
    baseUrl: z.string().default(''),
    defaultLocale: z.string().regex(LOCALE),
    locales: z.array(z.string().regex(LOCALE)).min(1),
    templateId: z.string().default('blank'),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
  theme: Theme,
  seo: z.object({
    organization: Organization.default({ type: 'Organization', name: '', logo: '', email: '', phone: '', address: '', sameAs: [] }),
    ogImage: z.string().default(''),
    twitter: z.string().default(''),
  }).default({ organization: { type: 'Organization', name: '', logo: '', email: '', phone: '', address: '', sameAs: [] }, ogImage: '', twitter: '' }),
  navigation: z.array(Link).default([]),
  /** Shared header/footer rendered on every page (including collection detail pages). */
  layout: z.object({
    header: Section.nullable().default(null),
    footer: Section.nullable().default(null),
  }).default({ header: null, footer: null }),
  pages: z.array(Page).min(1),
  collections: z.array(Collection).default([]),
  forms: z.array(Form).default([]),
  assets: z.array(Asset).default([]),
  admin: z.object({
    enabled: z.boolean().default(false),
    preset: AdminPreset.default('landing'),
    sections: z.array(AdminSection).default(['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log']),
    backupsKeep: z.number().int().min(1).max(200).default(20),
    /** White-label name shown in /admin instead of "webstudio Baddyy" (Studio / Lifetime). */
    brand: z.string().max(60).default(''),
  }).default({ enabled: false, preset: 'landing', sections: ['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log'], backupsKeep: 20, brand: '' }),
  integrations: Integrations.default({ gaId: '', gtmId: '', webhookUrl: '' }),
  settings: z.object({
    cookieBanner: z.boolean().default(false),
  }).default({ cookieBanner: false }),
});
export type Site = z.infer<typeof Site>;
export type SiteInput = z.input<typeof Site>;

export interface SchemaIssue { path: string; message: string }

/** Cross-field rules Zod cannot express structurally. */
function semanticIssues(site: Site): SchemaIssue[] {
  const out: SchemaIssue[] = [];
  if (!site.meta.locales.includes(site.meta.defaultLocale)) {
    out.push({ path: 'meta.defaultLocale', message: 'defaultLocale must be one of meta.locales' });
  }
  const slugs = new Set<string>();
  const ids = new Set<string>();
  site.pages.forEach((p, i) => {
    if (slugs.has(p.slug)) out.push({ path: \`pages.\${i}.slug\`, message: \`duplicate page slug "\${p.slug}"\` });
    slugs.add(p.slug);
    if (ids.has(p.id)) out.push({ path: \`pages.\${i}.id\`, message: \`duplicate id "\${p.id}"\` });
    ids.add(p.id);
    p.sections.forEach((s, j) => {
      if (ids.has(s.id)) out.push({ path: \`pages.\${i}.sections.\${j}.id\`, message: \`duplicate id "\${s.id}"\` });
      ids.add(s.id);
    });
  });
  if (!slugs.has('')) out.push({ path: 'pages', message: 'a home page (slug "") is required' });
  const colIds = new Set<string>();
  site.collections.forEach((c, i) => {
    if (colIds.has(c.id)) out.push({ path: \`collections.\${i}.id\`, message: \`duplicate collection "\${c.id}"\` });
    colIds.add(c.id);
    const itemSlugs = new Set<string>();
    c.items.forEach((it, j) => {
      if (itemSlugs.has(it.slug)) out.push({ path: \`collections.\${i}.items.\${j}.slug\`, message: \`duplicate item slug "\${it.slug}"\` });
      itemSlugs.add(it.slug);
    });
  });
  if (site.meta.baseUrl && !/^https?:\\/\\/[^/\\s]+$/.test(site.meta.baseUrl)) {
    out.push({ path: 'meta.baseUrl', message: 'baseUrl must look like https://www.example.com (no trailing slash)' });
  }
  return out;
}

export type ParseResult = { ok: true; site: Site; warnings: SchemaIssue[] } | { ok: false; issues: SchemaIssue[] };

/** Parse unknown JSON (file, AI output, import) into a validated Site. */
export function parseSite(input: unknown): ParseResult {
  const migrated = migrate(input);
  const r = Site.safeParse(migrated);
  if (!r.success) {
    return { ok: false, issues: r.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })) };
  }
  const issues = semanticIssues(r.data);
  if (issues.length) return { ok: false, issues };
  return { ok: true, site: r.data, warnings: [] };
}

/** Throwing variant for trusted inputs (templates, tests). */
export function assertSite(input: unknown): Site {
  const r = parseSite(input);
  if (!r.ok) throw new Error('Invalid site.json:\\n' + r.issues.map((i) => \`  \${i.path}: \${i.message}\`).join('\\n'));
  return r.site;
}

/** Forward migrations between schema versions (v0 → v1 accepted for older drafts). */
export function migrate(input: unknown): unknown {
  if (!input || typeof input !== 'object') return input;
  const o = { ...(input as Record<string, unknown>) };
  if (o.version === undefined || o.version === 0) o.version = 1;
  return o;
}

export function serializeSite(site: Site): string {
  const { $schema: _ignored, ...rest } = site;
  return JSON.stringify({ $schema: SCHEMA_URL, ...rest }, null, 2) + '\\n';
}

/** Resolve localised text with fallback to the default locale, then any value. */
export function t(text: LText | undefined, locale: string, fallback?: string): string {
  if (!text) return '';
  return text[locale] ?? (fallback ? text[fallback] : undefined) ?? Object.values(text)[0] ?? '';
}
`,Ji=`/**
 * "Columns & blocks" section: free composition inside a grid. Each column holds a stack of blocks
 * (heading, text, image, button, link, list); blocks move up/down inside a column and left/right
 * between columns — the columns are the positions the grid offers. Nothing is ever dropped: removing
 * a column moves its blocks into the neighbouring one.
 */
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, has, heading, image, isDarkBg, isObj, mutedCls, para, shell } from './kit';

export type BlockKind = 'heading' | 'text' | 'image' | 'button' | 'link' | 'list';
export const BLOCK_KINDS: BlockKind[] = ['heading', 'text', 'image', 'button', 'link', 'list'];
export interface GridPosition { column: number; row: number; width: number }
export interface Block { position?: GridPosition; kind: BlockKind; text?: Record<string, string>; image?: Record<string, unknown>; link?: { label: Record<string, string>; href: string } }
export interface Column { blocks: Block[] }

export const MAX_COLUMNS = 4;

export function readGridPosition(value: unknown): GridPosition | undefined {
  if (!isObj(value)) return undefined;
  const { column, row, width } = value;
  if (typeof column !== 'number' || !Number.isInteger(column) || column < 1 || column > 12
    || typeof row !== 'number' || !Number.isInteger(row) || row < 1 || row > 48
    || typeof width !== 'number' || !Number.isInteger(width) || width < 1 || width > 13 - column) return undefined;
  return { column, row, width };
}

/** Columns as stored in props (tolerates partial / old data). */
export function readColumns(props: Record<string, unknown>): Column[] {
  return asArr(props.cols).map((c) => ({ blocks: asArr(c.blocks).filter((b) => typeof b.kind === 'string') as unknown as Block[] }));
}

const clone = (cols: Column[]) => cols.map((c) => ({ blocks: [...c.blocks] }));

export function addBlock(cols: Column[], col: number, block: Block): Column[] {
  const next = clone(cols);
  next[col]?.blocks.push(block);
  return next;
}

export function removeBlock(cols: Column[], col: number, index: number): Column[] {
  const next = clone(cols);
  next[col]?.blocks.splice(index, 1);
  return next;
}

/** Move a block inside its column (delta ±1). */
export function moveBlockInColumn(cols: Column[], col: number, index: number, delta: number): Column[] {
  const list = cols[col]?.blocks;
  const j = index + delta;
  if (!list || j < 0 || j >= list.length) return cols;
  const next = clone(cols);
  const b = next[col]!.blocks;
  [b[index], b[j]] = [b[j]!, b[index]!];
  return next;
}

/** Move a block to another column (appended at the end of the target column). */
export function moveBlockToColumn(cols: Column[], col: number, index: number, target: number): Column[] {
  if (target < 0 || target >= cols.length || target === col || !cols[col]?.blocks[index]) return cols;
  const next = clone(cols);
  const [b] = next[col]!.blocks.splice(index, 1);
  next[target]!.blocks.push(b!);
  return next;
}

export function addColumn(cols: Column[]): Column[] {
  return cols.length >= MAX_COLUMNS ? cols : [...clone(cols), { blocks: [] }];
}

/** Remove a column; its blocks move to the previous column (or the next one for the first column). */
export function removeColumn(cols: Column[], col: number): Column[] {
  if (cols.length <= 1 || !cols[col]) return cols;
  const next = clone(cols);
  const [gone] = next.splice(col, 1);
  next[Math.max(0, col - 1)]!.blocks.push(...gone!.blocks);
  return next;
}

// ---------------------------------------------------------------- renderer

/** Desktop grids per variant and column count (literal classes for the CSS build). */
const GRID: Record<string, Record<number, string>> = {
  equal: { 1: 'grid grid-cols-1 gap-10', 2: 'grid grid-cols-1 gap-10 md:grid-cols-2', 3: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3', 4: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4' },
  wide: { 1: 'grid grid-cols-1 gap-10', 2: 'grid grid-cols-1 gap-10 md:grid-cols-3', 3: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4', 4: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5' },
};

function renderBlock(s: Section, ctx: RenderCtx, b: Record<string, unknown>, path: string, hLevel: 2 | 3): VNode {
  const text = asL(b.text);
  switch (b.kind) {
    case 'heading':
      return has(ctx, text) ? h(\`h\${hLevel}\`, { class: cx('font-heading font-semibold leading-snug text-balance', hLevel === 2 ? 'text-3xl' : 'text-2xl'), ...ctx.field(s, \`\${path}.text\`) }, ctx.text(s, \`\${path}.text\`, text!)) : null;
    case 'text':
      return has(ctx, text) ? h('p', { class: cx('whitespace-pre-line leading-relaxed', mutedCls(s)), ...ctx.field(s, \`\${path}.text\`) }, ctx.text(s, \`\${path}.text\`, text!)) : null;
    case 'list': {
      const lines = ctx.str(text).split('\\n').map((l) => l.trim()).filter(Boolean);
      return lines.length ? h('ul', { class: cx('list-disc space-y-1.5 pl-5 leading-relaxed', mutedCls(s)) }, lines.map((l) => h('li', null, l))) : null;
    }
    case 'image': {
      const img = asImg(b.image);
      return img ? image(ctx, s, img, \`\${path}.image\`, 'h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 40vw, 100vw') : null;
    }
    case 'button':
    case 'link': {
      const l = asLink(b.link);
      if (!l || !ctx.str(l.label)) return null;
      const cls = b.kind === 'button'
        ? isDarkBg(s)
          ? 'inline-flex min-h-11 items-center justify-center rounded-(--wb-button-radius) bg-background px-6 py-3 font-semibold text-text shadow-sm transition hover:opacity-90'
          : 'inline-flex min-h-11 items-center justify-center rounded-(--wb-button-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110'
        : 'inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline';
      return h('div', null, h('a', { class: cls, href: ctx.href(l.href), ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...ctx.field(s, \`\${path}.link.label\`) }, ctx.text(s, \`\${path}.link.label\`, l.label)));
    }
    default:
      return null;
  }
}

export function columnsSection(s: Section, ctx: RenderCtx): VNode {
  const cols = asArr(s.props.cols);
  const n = Math.min(Math.max(cols.length, 1), MAX_COLUMNS);
  const wide = s.variant === 'wide-left' || s.variant === 'wide-right';
  const grid = (wide ? GRID.wide : GRID.equal)![n]!;
  // Section heading is H2; block headings are H3 below it, or H2 when the section has no heading (no skipped levels).
  const head = heading(s, ctx);
  const hLevel: 2 | 3 = head ? 3 : 2;
  const spanAt = s.variant === 'wide-left' ? 0 : s.variant === 'wide-right' ? n - 1 : -1;
  const center = s.style.align === 'center';
  return shell(s, ctx, [
    head || has(ctx, s.props.intro) || has(ctx, s.props.eyebrow)
      ? h('div', { class: cx('mb-10 max-w-3xl', center && 'mx-auto text-center') }, para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'), head, para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))))
      : null,
    s.variant === 'freeform' ? h('div', { class: 'wb-freeform', 'data-wb-columns': '12' },
      cols.slice(0, n).flatMap((column, i) => asArr(column.blocks).map((block, j) => {
        const position = readGridPosition(block.position);
        const content = renderBlock(s, ctx, block, \`cols.\${i}.blocks.\${j}\`, hLevel);
        if (!content) return null;
        return h('div', { class: 'wb-freeform-block', 'data-wb-column': String(i + 1), style: position
          ? \`--wb-grid-column:\${position.column};--wb-grid-row:\${position.row};--wb-grid-width:\${position.width}\`
          : undefined }, content);
      }))) : h('div', { class: grid, 'data-wb-columns': String(n) },
      cols.slice(0, n).map((c, i) =>
        h('div', { class: cx('flex flex-col gap-5', i === spanAt && (n === 2 ? 'md:col-span-2' : 'lg:col-span-2')), 'data-wb-column': String(i + 1) },
          asArr(isObj(c) ? c.blocks : []).map((b, j) => renderBlock(s, ctx, b, \`cols.\${i}.blocks.\${j}\`, hLevel))))),
  ]);
}
`,Xi=`import type { RenderCtx } from '../render/context';

/** Where a form posts in each export target (all go through the secured lead pipeline). */
export function formAction(ctx: RenderCtx, endpoint: string): string {
  switch (ctx.target) {
    case 'php': return '/api/form.php';
    case 'next': return '/api/lead';
    case 'preview': return '#';
    default: return endpoint || '#';
  }
}
`,Yi=`/**
 * Shared building blocks for section renderers. Every Tailwind class here is a literal string so
 * the export CSS build (scripts/build-export-css.mjs) can find it by scanning this folder.
 */
import type { Collection, CollectionItem, Image, Link, LText, Section } from '../schema';
import { t } from '../schema';
import { pagePath, type RenderCtx } from '../render/context';
import { cx, h, raw, type AttrValue, type VElement, type VNode } from '../render/vnode';

// ---------- prop readers (props are untyped JSON; renderers must never throw) ----------

export const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function asL(v: unknown): LText | undefined {
  if (typeof v === 'string') return { und: v };
  if (!isObj(v)) return undefined;
  const out: LText = {};
  for (const [k, val] of Object.entries(v)) if (typeof val === 'string') out[k] = val;
  return out;
}

export function asArr(v: unknown): Record<string, unknown>[] {
  return Array.isArray(v) ? v.filter(isObj) : [];
}

export function asImg(v: unknown): Image | undefined {
  if (!isObj(v) || typeof v.src !== 'string' || !v.src) return undefined;
  return {
    src: v.src,
    alt: asL(v.alt) ?? {},
    width: typeof v.width === 'number' ? v.width : 1600,
    height: typeof v.height === 'number' ? v.height : 900,
    priority: v.priority === true,
  };
}

export function asLink(v: unknown): Link | undefined {
  if (!isObj(v) || typeof v.href !== 'string') return undefined;
  const label = asL(v.label);
  if (!label) return undefined;
  return { label, href: v.href, external: v.external === true };
}

export const has = (ctx: RenderCtx, v: unknown) => !!ctx.str(asL(v));

// ---------- token class maps ----------

export const BG: Record<Section['style']['background'], string> = {
  background: 'bg-background text-text',
  surface: 'bg-surface text-text',
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-secondary text-on-secondary',
  dark: 'bg-dark text-on-dark',
};

export const PY: Record<Section['style']['paddingY'], string> = {
  none: 'py-0',
  sm: 'py-(--wb-space-sm)',
  md: 'py-(--wb-space-md)',
  lg: 'py-(--wb-space-lg)',
  xl: 'py-(--wb-space-xl)',
};

/** Mobile-first grids: phones never get more than 2 columns (Design Guardrails). */
export const GRID: Record<number, string> = {
  1: 'grid grid-cols-1 gap-6',
  2: 'grid grid-cols-1 gap-6 md:grid-cols-2',
  3: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5',
  6: 'grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6',
};

export const isDarkBg = (s: Section) => s.style.background === 'primary' || s.style.background === 'secondary' || s.style.background === 'dark';
export const mutedCls = (s: Section) => (isDarkBg(s) ? 'opacity-90' : 'text-muted');
export const cardCls = (s: Section) =>
  isDarkBg(s)
    ? 'rounded-(--wb-radius) bg-white/10 p-6 ring-1 ring-white/15'
    : s.style.background === 'surface'
      ? 'rounded-(--wb-radius) bg-background p-6 shadow-sm ring-1 ring-black/5'
      : 'rounded-(--wb-radius) bg-surface p-6 ring-1 ring-black/5';

export const CONTAINER = 'mx-auto w-full max-w-(--wb-container) px-5 sm:px-8';

// ---------- structural helpers ----------

export function shell(s: Section, ctx: RenderCtx, children: VNode, opts: { tag?: string; className?: string; label?: AttrValue } = {}): VElement {
  const data = Object.fromEntries(Object.entries(s.attrs.data ?? {}).map(([k, v]) => [\`data-\${k}\`, v]));
  return h(
    opts.tag ?? 'section',
    {
      id: s.attrs.id || undefined,
      class: cx('wb-section', BG[s.style.background], PY[s.style.paddingY], opts.className, s.attrs.className),
      'aria-label': opts.label,
      'data-wb-section': ctx.editable ? s.id : undefined,
      ...data,
      'data-wb-pad-phone': s.style.responsive?.phone?.paddingY,
      'data-wb-pad-tablet': s.style.responsive?.tablet?.paddingY,
      'data-wb-hide-phone': s.style.responsive?.phone?.hidden || undefined,
      'data-wb-hide-tablet': s.style.responsive?.tablet?.hidden || undefined,
      'data-wb-entrance': !ctx.editable ? s.style.entrance : undefined,
    },
    h('div', { class: CONTAINER }, children),
  );
}

export function headingLevel(s: Section, ctx: RenderCtx, preferH1 = false): 1 | 2 | 3 {
  let lvl = s.style.headingLevel ?? (preferH1 ? 1 : 2);
  if (lvl === 1 && ctx.h1Used) lvl = 2;
  if (lvl === 1) ctx.h1Used = true;
  return lvl;
}

const HEADING_CLS: Record<1 | 2 | 3, string> = {
  1: 'font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl',
  2: 'font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl',
  3: 'font-heading text-2xl font-semibold leading-snug text-balance',
};

export function heading(s: Section, ctx: RenderCtx, path = 'heading', opts: { preferH1?: boolean; className?: string } = {}): VNode {
  const v = asL(s.props[path]);
  if (!ctx.str(v)) return null;
  const lvl = headingLevel(s, ctx, opts.preferH1);
  return h(\`h\${lvl}\`, { class: cx(HEADING_CLS[lvl], opts.className), ...ctx.field(s, path) }, ctx.text(s, path, v));
}

export function para(s: Section, ctx: RenderCtx, path: string, className: string): VNode {
  const v = asL(s.props[path]);
  if (!ctx.str(v)) return null;
  return h('p', { class: className, ...ctx.field(s, path) }, ctx.text(s, path, v));
}

/** Plain text with blank-line paragraphs — user content is never injected as HTML. */
export function paragraphs(s: Section, ctx: RenderCtx, path: string, className: string): VNode {
  const v = asL(s.props[path]);
  const text = ctx.str(v);
  if (!text) return null;
  if (ctx.target === 'php') return h('div', { class: className, ...ctx.field(s, path) }, raw(\`<?= wb_paras(wb_t_raw(\${phpQuote(\`\${ctx.page.id}.\${s.id}.\${path}.\${ctx.locale}\`)}, \${phpQuote(text)})) ?>\`));
  return h('div', { class: className, ...ctx.field(s, path) }, text.split(/\\n{2,}/).map((p) => h('p', null, p)));
}

const phpQuote = (s: string) => \`'\${s.replace(/\\\\/g, '\\\\\\\\').replace(/'/g, "\\\\'")}'\`;

export function sectionIntro(s: Section, ctx: RenderCtx, extra: { eyebrow?: boolean } = {}): VNode {
  const center = s.style.align === 'center';
  const head = heading(s, ctx);
  const intro = para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s)));
  const eyebrow = extra.eyebrow ? para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent') : null;
  if (!head && !intro && !eyebrow) return null;
  return h('div', { class: cx('mb-10 max-w-3xl', center && 'mx-auto text-center') }, eyebrow, head, intro);
}

export function button(s: Section, ctx: RenderCtx, path: string, variant: 'primary' | 'secondary' = 'primary'): VNode {
  const link = asLink(s.props[path]);
  if (!link || !ctx.str(link.label)) return null;
  const onDark = isDarkBg(s);
  const cls =
    variant === 'primary'
      ? onDark
        ? 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) bg-background px-6 py-3 font-semibold text-text shadow-sm transition hover:opacity-90'
        : 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110'
      : onDark
        ? 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) px-6 py-3 font-semibold ring-1 ring-current transition hover:bg-white/10'
        : 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5';
  return h(
    'a',
    { class: cls, href: ctx.href(link.href), ...downloadAttrs(link.href), ...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...ctx.field(s, \`\${path}.label\`) },
    ctx.text(s, \`\${path}.label\`, link.label),
  );
}

export function image(ctx: RenderCtx, s: Section, img: Image | undefined, path: string, className: string, sizes = '(min-width: 1024px) 50vw, 100vw'): VNode {
  if (!img) return null;
  return h('img', {
    class: className,
    src: ctx.asset(img.src),
    alt: ctx.attr(s, \`\${path}.alt\`, img.alt),
    width: img.width,
    height: img.height,
    loading: img.priority ? 'eager' : 'lazy',
    decoding: img.priority ? 'sync' : 'async',
    fetchpriority: img.priority ? 'high' : undefined,
    sizes,
    ...ctx.field(s, \`\${path}.alt\`),
  });
}

// ---------- icons (inline SVG, stroke = currentColor) ----------

export const ICONS: Record<string, string> = {
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z',
  truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  leaf: 'M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l7-7',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  users: 'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8zM22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3z',
  check: 'M20 6L9 17l-5-5',
  heart: 'M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  cpu: 'M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3',
  box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12zM12 11a2 2 0 100-4 2 2 0 000 4z',
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
  ship: 'M3 17l2 4h14l2-4M5 17V9h14v8M9 9V5h6v4M12 5V2',
  factory: 'M2 21V9l6 4V9l6 4V5h8v16zM6 17h2M11 17h2M16 17h2',
  medical: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
  utensils: 'M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10',
  key: 'M14 10a4 4 0 11-8 0 4 4 0 018 0zM13 12l8 8M18 17l2-2',
  cart: 'M3 4h2l2.4 11h11L21 7H6M10 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z',
};

export function icon(name: unknown, className = 'h-6 w-6'): VNode {
  const d = ICONS[typeof name === 'string' ? name : ''] ?? ICONS.spark!;
  return h(
    'svg',
    { class: className, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d }),
  );
}

// ---------- collections (static loop or PHP loop) ----------

export interface ItemAccess {
  text(field: string): VNode;
  attr(field: string): AttrValue;
  href: AttrValue;
  image(field: string, className: string): VNode;
  has(field: string): boolean;
}

export function collectionItemPath(ctx: RenderCtx, col: Collection, item: CollectionItem): string {
  return pagePath(ctx.site, \`\${col.id}/\${item.slug}\`, ctx.locale, ctx.target);
}

export function collectionLoop(ctx: RenderCtx, col: Collection | undefined, limit: number, card: (it: ItemAccess) => VNode): VNode {
  if (!col) return null;
  if (ctx.target === 'php') {
    const e = (f: string) => \`wb_e($it['\${f}'] ?? '')\`;
    const acc: ItemAccess = {
      text: (f) => raw(\`<?= \${e(f)} ?>\`),
      attr: (f) => raw(\`<?= \${e(f)} ?>\`),
      href: raw(\`<?= wb_e($it['_url']) ?>\`),
      image: (f, className) =>
        raw(\`<?php if (!empty($it['\${f}'])): ?><img class="\${className}" src="<?= wb_e($it['\${f}']['src'] ?? '') ?>" alt="<?= wb_e($it['\${f}']['alt'] ?? ($it['title'] ?? '')) ?>" width="<?= (int)($it['\${f}']['width'] ?? 1200) ?>" height="<?= (int)($it['\${f}']['height'] ?? 800) ?>" loading="lazy" decoding="async"><?php endif; ?>\`),
      has: () => true,
    };
    return [raw(\`<?php foreach (wb_items('\${col.id}', \${Math.max(0, Math.floor(limit))}) as $it): ?>\`), card(acc), raw('<?php endforeach; ?>')];
  }
  const items = col.items
    .filter((i) => !i.draft)
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .slice(0, limit > 0 ? limit : undefined);
  return items.map((item) => {
    const val = (f: string): string => {
      const v = item.data[f];
      if (typeof v === 'string' || typeof v === 'number') return String(v);
      if (isObj(v) && !('src' in v)) return t(asL(v), ctx.locale, ctx.site.meta.defaultLocale);
      return '';
    };
    const acc: ItemAccess = {
      text: (f) => (f === 'publishedAt' ? (item.publishedAt ?? '').slice(0, 10) : val(f)),
      attr: (f) => val(f),
      href: collectionItemPath(ctx, col, item), // already locale-prefixed — do not pass through ctx.href again
      image: (f, className) => {
        const img = asImg(item.data[f]);
        if (!img) return null;
        return h('img', { class: className, src: ctx.asset(img.src), alt: t(img.alt, ctx.locale, ctx.site.meta.defaultLocale) || val('title'), width: img.width, height: img.height, loading: 'lazy', decoding: 'async' });
      },
      has: (f) => (f === 'publishedAt' ? !!item.publishedAt : !!val(f) || !!asImg(item.data[f])),
    };
    return card(acc);
  });
}

export function downloadAttrs(href: string): { download?: string } {
  return /^\\/assets\\/[\\w./-]+\\.(?:csv|vcf)$/i.test(href) ? { download: href.slice(href.lastIndexOf('/') + 1) } : {};
}
`,Ki=`/**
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
    ? h('a', { class: 'wb-header-phone inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-(--wb-radius) px-2 text-sm font-semibold hover:bg-black/5', href: \`tel:\${phoneText.replace(/[^\\d+]/g, '')}\`, 'aria-label': phoneText },
        icon('phone', 'h-4 w-4 shrink-0'), h('span', { class: 'hidden lg:inline', ...ctx.field(s, 'phone') }, ctx.text(s, 'phone', asL(s.props.phone))))
    : null;
  // With a phone in the bar, the CTA waits for desktop widths (the menu already links to the page); no phone = unchanged.
  const barCta = phoneText && cta ? h('span', { class: 'hidden lg:inline-flex' }, cta) : cta;
  const menuPhone = phoneText
    ? h('a', { class: 'inline-flex min-h-11 items-center gap-2 rounded-(--wb-radius) px-3 py-2 text-sm font-semibold hover:bg-black/5', href: \`tel:\${phoneText.replace(/[^\\d+]/g, '')}\` }, icon('phone', 'h-4 w-4 shrink-0'), phoneText)
    : null;
  const brandLink = h('a', { class: 'flex items-center gap-2 font-heading text-lg font-bold', href: pagePath(site, '', ctx.locale, ctx.target) },
    logo ? image(ctx, s, { ...logo, priority: false }, 'logo', 'h-8 w-auto', '160px') : null,
    h('span', ctx.field(s, 'logoText'), ctx.text(s, 'logoText', brand)));
  const menu = h('details', { class: 'wb-menu relative md:hidden' },
    h('summary', { class: 'flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-(--wb-radius) ring-1 ring-black/10', 'aria-label': 'Menu' },
      h('svg', { class: 'h-5 w-5', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'aria-hidden': 'true' }, h('path', { d: 'M4 7h16M4 12h16M4 17h16' }))),
    h('div', { class: 'absolute right-0 mt-2 flex w-64 flex-col gap-1 rounded-(--wb-radius) bg-background p-3 text-text shadow-xl ring-1 ring-black/10' }, links, menuPhone, langs, cta));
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
  const copyright = h('p', null, \`© \${year} \${ctx.site.meta.name}\`);
  if (s.variant === 'minimal') {
    // One quiet row: brand, every link inline, legal line.
    return h('footer', { class: cx('wb-footer', BG[s.style.background], 'py-(--wb-space-sm)', s.attrs.className), ...attrs },
      h('div', { class: cx(CONTAINER, 'flex flex-col gap-6 py-4 md:flex-row md:items-center md:justify-between') },
        h('p', { class: 'font-heading text-lg font-bold' }, ctx.site.meta.name),
        // Link groups stay labelled (the column titles), each group inline.
        h('nav', { class: 'flex flex-wrap gap-x-8 gap-y-2', 'aria-label': 'Footer' },
          columns.map((c, ci) => h('div', { class: 'flex flex-wrap items-center gap-x-4' },
            ctx.str(asL(c.title)) ? h('p', { class: 'text-xs font-semibold uppercase tracking-wider opacity-70' }, ctx.text(s, \`columns.\${ci}.title\`, asL(c.title))) : null,
            h('ul', { class: cx('flex flex-wrap gap-x-4 text-sm', mutedCls(s)) },
              asArr(c.links).map((l, li) => h('li', null, footerLink(s, ctx, l, \`columns.\${ci}.links.\${li}.label\`, 'inline-flex min-h-11 items-center hover:underline'))))))),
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
                  org.phone ? h('p', null, h('a', { href: \`tel:\${org.phone.replace(/[^\\d+]/g, '')}\`, class: 'hover:underline' }, org.phone)) : null,
                  org.email ? h('p', null, h('a', { href: \`mailto:\${org.email}\`, class: 'hover:underline' }, org.email)) : null)
              : null),
          columns.map((c, ci) =>
            h('div', null,
              h('p', { class: 'text-sm font-semibold uppercase tracking-wider', ...ctx.field(s, \`columns.\${ci}.title\`) }, ctx.text(s, \`columns.\${ci}.title\`, asL(c.title))),
              h('ul', { class: cx('mt-3 space-y-2 text-sm', mutedCls(s)) },
                asArr(c.links).map((l, li) => h('li', null, footerLink(s, ctx, l, \`columns.\${ci}.links.\${li}.label\`, 'hover:underline'))))))),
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
                org.phone ? h('p', null, h('a', { href: \`tel:\${org.phone.replace(/[^\\d+]/g, '')}\`, class: 'hover:underline' }, org.phone)) : null,
                org.email ? h('p', null, h('a', { href: \`mailto:\${org.email}\`, class: 'hover:underline' }, org.email)) : null)
            : null),
        columns.map((c, ci) =>
          h('div', null,
            h('p', { class: 'text-sm font-semibold uppercase tracking-wider', ...ctx.field(s, \`columns.\${ci}.title\`) }, ctx.text(s, \`columns.\${ci}.title\`, asL(c.title))),
            h('ul', { class: cx('mt-3 space-y-2 text-sm', mutedCls(s)) },
              asArr(c.links).map((l, li) => {
                const link = asLink(l);
                if (!link) return null;
                return h('li', null, h('a', { class: 'hover:underline', href: ctx.href(link.href), ...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, ctx.text(s, \`columns.\${ci}.links.\${li}.label\`, link.label)));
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
  const name = \`wbt-\${s.id}\`;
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
        img ? image(ctx, s, { ...img, priority: i === 0 }, \`tabs.\${i}.image\`, 'aspect-[16/10] h-auto w-full object-cover ring-1 ring-current/15', '(min-width: 1024px) 58vw, 100vw') : null,
        notes.length ? h('ul', { class: 'hidden sm:block', 'aria-label': ctx.str(asL(t.label)) || undefined },
          notes.map((n, k) => h('li', { class: cx('absolute max-w-[45%] bg-background/85 px-3 py-2 ring-1 ring-accent/40 backdrop-blur-sm', TAB_NOTE_POS[k]) },
            h('span', { class: cx('block text-accent', mono), ...ctx.field(s, \`tabs.\${i}.notes.\${k}.label\`) }, ctx.text(s, \`tabs.\${i}.notes.\${k}.label\`, asL(n.label))),
            h('span', { class: 'mt-1 block font-mono text-sm', ...ctx.field(s, \`tabs.\${i}.notes.\${k}.value\`) }, ctx.text(s, \`tabs.\${i}.notes.\${k}.value\`, asL(n.value)))))) : null);
    }));
  const panel = h('div', { class: 'lg:col-start-1 lg:row-start-2 lg:self-start' },
    h('div', { class: 'flex flex-wrap gap-2' },
      tabs.map((t, i) => h('label', { for: \`\${name}-\${i}\`, 'data-tab': String(i), class: cx('wb-tab-label inline-flex min-h-11 cursor-pointer items-center px-4 py-2 ring-1 ring-current/30 transition', mono), ...ctx.field(s, \`tabs.\${i}.label\`) }, ctx.text(s, \`tabs.\${i}.label\`, asL(t.label))))),
    tabs.map((t, i) => {
      const link = asLink(t.link);
      return h('div', { class: 'wb-tab-text mt-6', 'data-tab': String(i) },
        h('p', { class: 'font-heading text-xl font-medium', ...ctx.field(s, \`tabs.\${i}.title\`) }, ctx.text(s, \`tabs.\${i}.title\`, asL(t.title))),
        h('p', { class: cx('mt-3 leading-relaxed', mutedCls(s)), ...ctx.field(s, \`tabs.\${i}.text\`) }, ctx.text(s, \`tabs.\${i}.text\`, asL(t.text))),
        link && ctx.str(link.label) ? h('a', { class: 'mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline', href: ctx.href(link.href), ...ctx.field(s, \`tabs.\${i}.link.label\`) }, ctx.text(s, \`tabs.\${i}.link.label\`, link.label), ' →') : null);
    }));
  return shell(s, ctx, h('div', { class: 'wb-tabs' },
    tabs.map((_, i) => h('input', { type: 'radio', name, id: \`\${name}-\${i}\`, class: 'wb-tab-input', checked: i === 0 ? true : undefined })),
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
    para(s, ctx, 'eyebrow', 'mb-4 text-sm font-semibold uppercase tracking-widest text-accent'),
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
          img ? image(ctx, s, img, \`items.\${i}.image\`, 'h-8 w-auto opacity-80 grayscale', '160px') : h('span', ctx.field(s, \`items.\${i}.name\`), ctx.text(s, \`items.\${i}.name\`, asL(it.name))));
      })),
  ]);

const features: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cardCls(s) },
          h('div', { class: cx('mb-4 inline-flex h-11 w-11 items-center justify-center rounded-(--wb-radius)', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, icon(it.icon)),
          h('h3', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, \`items.\${i}.title\`) }, ctx.text(s, \`items.\${i}.title\`, asL(it.title))),
          has(ctx, it.text) ? h('p', { class: cx('mt-2 leading-relaxed', mutedCls(s)), ...ctx.field(s, \`items.\${i}.text\`) }, ctx.text(s, \`items.\${i}.text\`, asL(it.text))) : null))),
  ]);

const stats: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('dl', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: cx('flex flex-col-reverse gap-1 border-l-2 pl-5', isDarkBg(s) ? 'border-white/40' : 'border-primary') },
          h('dt', { class: cx('text-sm leading-snug', mutedCls(s)), ...ctx.field(s, \`items.\${i}.label\`) }, ctx.text(s, \`items.\${i}.label\`, asL(it.label))),
          h('dd', { class: 'font-heading text-4xl font-bold tracking-tight', ...ctx.field(s, \`items.\${i}.value\`) }, ctx.text(s, \`items.\${i}.value\`, asL(it.value)))))),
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
          image(ctx, s, asImg(it.image), \`items.\${i}.image\`, 'aspect-[3/2] h-auto w-full object-cover', '(min-width: 1024px) 33vw, 100vw'),
          h('div', { class: 'flex flex-1 flex-col p-6' },
            has(ctx, it.icon) || !asImg(it.image) ? h('div', { class: 'mb-3 text-primary' }, icon(it.icon)) : null,
            h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, \`items.\${i}.title\`) }, ctx.text(s, \`items.\${i}.title\`, asL(it.title))),
            has(ctx, it.text) ? h('p', { class: cx('mt-2 flex-1 leading-relaxed', mutedCls(s)), ...ctx.field(s, \`items.\${i}.text\`) }, ctx.text(s, \`items.\${i}.text\`, asL(it.text))) : null,
            link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, \`items.\${i}.link.label\`, link.label), ' →') : null));
      })),
  ]);

const gallery: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', null,
          h('figure', null,
            image(ctx, s, asImg(it.image), \`items.\${i}.image\`, 'aspect-[4/3] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 33vw, 50vw'),
            has(ctx, it.caption) ? h('figcaption', { class: cx('mt-2 text-sm', mutedCls(s)), ...ctx.field(s, \`items.\${i}.caption\`) }, ctx.text(s, \`items.\${i}.caption\`, asL(it.caption))) : null)))),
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
    col ? h('ul', { class: cols(s, 4) }, cards) : h('p', { class: mutedCls(s) }, \`Collection "\${colId}" not found\`),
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
            h('blockquote', { class: 'text-lg leading-relaxed', ...ctx.field(s, \`items.\${i}.quote\`) }, '“', ctx.text(s, \`items.\${i}.quote\`, asL(it.quote)), '”'),
            h('figcaption', { class: 'mt-4 text-sm' },
              h('span', { class: 'font-semibold', ...ctx.field(s, \`items.\${i}.author\`) }, ctx.text(s, \`items.\${i}.author\`, asL(it.author))),
              has(ctx, it.role) ? h('span', { class: cx('block', mutedCls(s)), ...ctx.field(s, \`items.\${i}.role\`) }, ctx.text(s, \`items.\${i}.role\`, asL(it.role))) : null))))),
  ]);

const pricing: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) => {
        const featured = it.featured === true;
        const link = asLink(it.cta);
        const lines = ctx.str(asL(it.features)).split('\\n').map((l) => l.trim()).filter(Boolean);
        return h('li', { class: cx(cardCls(s), 'flex flex-col', featured && 'ring-2 ring-primary') },
          h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, \`items.\${i}.name\`) }, ctx.text(s, \`items.\${i}.name\`, asL(it.name))),
          h('p', { class: 'mt-4 flex items-baseline gap-1' },
            h('span', { class: 'font-heading text-4xl font-bold', ...ctx.field(s, \`items.\${i}.price\`) }, ctx.text(s, \`items.\${i}.price\`, asL(it.price))),
            has(ctx, it.period) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`items.\${i}.period\`, asL(it.period))) : null),
          h('ul', { class: 'mt-6 flex-1 space-y-2 text-sm' },
            lines.map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-5 w-5 shrink-0')), l))),
          link && ctx.str(link.label)
            ? h('a', { class: cx('mt-8 inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) px-5 py-3 font-semibold', featured ? 'bg-primary text-on-primary' : 'ring-1 ring-primary text-primary'), href: ctx.href(link.href) }, ctx.text(s, \`items.\${i}.cta.label\`, link.label))
            : null);
      })),
  ]);

const team: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: cols(s, 4) },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: 'text-center' },
          image(ctx, s, asImg(it.photo), \`items.\${i}.photo\`, 'mx-auto aspect-square h-auto w-40 rounded-full object-cover', '160px'),
          h('h3', { class: 'mt-4 font-heading text-lg font-semibold', ...ctx.field(s, \`items.\${i}.name\`) }, ctx.text(s, \`items.\${i}.name\`, asL(it.name))),
          h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, \`items.\${i}.role\`) }, ctx.text(s, \`items.\${i}.role\`, asL(it.role)))))),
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
            h('span', ctx.field(s, \`items.\${i}.q\`), ctx.text(s, \`items.\${i}.q\`, asL(it.q))),
            h('span', { class: 'transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
          h('p', { class: cx('mt-3 leading-relaxed', mutedCls(s)), ...ctx.field(s, \`items.\${i}.a\`) }, ctx.text(s, \`items.\${i}.a\`, asL(it.a)))))),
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
  const field = (name: string, label: string, el: VNode, span = false) => h('div', { class: cx('flex flex-col gap-1.5', span && 'sm:col-span-2') }, h('label', { class: 'text-sm font-medium', for: \`\${formId}-\${name}\` }, label), el);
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
        h('div', { class: 'wb-hp', 'aria-hidden': 'true' }, h('label', { for: \`\${formId}-website\` }, 'Website'), h('input', { id: \`\${formId}-website\`, type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' })),
        form.fields.map((f) => {
          const id = \`\${formId}-\${f.name}\`;
          const label = ctx.str(f.label) + (f.required ? ' *' : '');
          const common = { id, name: f.name, required: f.required || undefined, maxlength: f.maxLength, class: input };
          if (f.type === 'textarea') return field(f.name, label, h('textarea', { ...common, rows: 5 }), wide);
          if (f.type === 'select') return field(f.name, label, h('select', common, (f.options ?? []).map((o) => h('option', { value: o }, o))));
          if (f.type === 'checkbox')
            return h('div', { class: cx('flex items-start gap-3', wide && 'sm:col-span-2') }, h('input', { id, name: f.name, type: 'checkbox', required: f.required || undefined, class: 'mt-1 h-5 w-5 accent-primary' }), h('label', { for: id, class: 'text-sm' }, label));
          return field(f.name, label, h('input', { ...common, type: f.type, autocomplete: f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : f.name === 'name' ? 'name' : undefined }));
        }),
        h('button', { type: 'submit', class: cx('inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary transition hover:brightness-110', wide && 'sm:col-span-2 sm:justify-self-start') }, ctx.str(form.submitLabel) || 'Send'),
        h('p', { class: cx('wb-form-status text-sm', wide && 'sm:col-span-2'), role: 'status', 'aria-live': 'polite' }))
    : h('p', { class: mutedCls(s) }, \`Form "\${formId}" not found\`);
  const formEl = buildForm(false);
  const info = (ic: string, label: string, href?: string) => h('li', { class: 'flex items-start gap-3' }, h('span', { class: 'text-primary' }, icon(ic, 'h-5 w-5')), href ? h('a', { class: 'hover:underline', href }, label) : h('span', null, label));
  const infos = [
    org.email ? ['mail', org.email, \`mailto:\${org.email}\`] as const : null,
    org.phone ? ['phone', org.phone, \`tel:\${org.phone.replace(/[^\\d+]/g, '')}\`] as const : null,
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
      return [h('div', { class: 'wb-demo-label', style: 'display:flex;justify-content:center;background:#FEF3C7;color:#78350F;padding:4px 12px;font:600 12px/1.4 system-ui,sans-serif', 'data-wb-demo-label': s.id }, \`⚑ \${label}\`), out];
    }
    return out;
  } catch (e) {
    return h('div', { class: 'p-4 text-sm text-red-700', role: 'alert' }, \`Section \${s.type} failed to render: \${(e as Error).message}\`);
  }
}

/** JSON for <script type="application/ld+json">, safe against <\/script> injection. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\\\u003c').replace(/>/g, '\\\\u003e').replace(/&/g, '\\\\u0026');
}

`,Zi=`/**
 * Sections added for the extended niches: quiz calculator (landing), curriculum (online school),
 * schedule (events), links (link-in-bio) and search (media / knowledge base).
 * All work without JavaScript (progressive enhancement); site.js adds steps, filtering and search.
 */
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, raw, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, button, cardCls, downloadAttrs, has, heading, headingLevel, icon, image, isDarkBg, mutedCls, para, sectionIntro, shell } from './kit';
import { formAction } from './form-action';

type Renderer = (s: Section, ctx: RenderCtx) => VNode;

const INPUT = 'min-h-11 w-full rounded-(--wb-radius) border border-black/15 bg-background px-3 py-2 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';

/** Multi-step quiz with live estimate. Submits to the same secured form pipeline as \`contact\`. */
export const quiz: Renderer = (s, ctx) => {
  const formId = typeof s.props.form === 'string' ? s.props.form : 'quiz';
  const form = ctx.site.forms.find((f) => f.id === formId);
  const steps = asArr(s.props.steps);
  const currency = ctx.str(asL(s.props.currency)) || '$';
  const base = typeof s.props.basePrice === 'number' ? s.props.basePrice : 0;
  const stepFields = new Set(steps.map((st) => String(st.field ?? '')));
  const total = steps.length + 1;
  const progress = (i: number) => h('p', { class: cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s)) }, \`\${i + 1} / \${total}\`);
  const nav = (i: number) => h('div', { class: 'mt-6 flex flex-wrap gap-3' },
    i > 0 ? h('button', { type: 'button', class: 'wb-quiz-prev inline-flex min-h-11 items-center rounded-(--wb-radius) px-5 py-2 font-semibold ring-1 ring-current' }, ctx.str(asL(s.props.backLabel)) || '←') : null,
    i < total - 1 ? h('button', { type: 'button', class: 'wb-quiz-next inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-5 py-2 font-semibold text-on-primary' }, ctx.str(asL(s.props.nextLabel)) || '→') : null);
  if (!form) return shell(s, ctx, h('p', { class: mutedCls(s) }, \`Form "\${formId}" not found\`));
  const contactFields = form.fields.filter((f) => !stepFields.has(f.name));
  const wide = s.variant === 'wide';
  const split = s.variant === 'split';
  const optionGrid = wide ? 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4' : 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2';
  const formEl =
    h('form', {
      class: cx(cardCls(s), 'wb-form wb-quiz', split ? 'w-full' : wide ? 'w-full sm:p-10' : 'mx-auto max-w-3xl'),
      method: 'post', action: formAction(ctx, form.endpoint), novalidate: true,
      'data-wb-form': form.id, 'data-wb-quiz': 'true', 'data-wb-base': base, 'data-wb-currency': currency,
      'data-wb-csrf': ctx.target === 'next' ? 'fetch' : undefined,
      'data-wb-mailto': ctx.target === 'html' && !form.endpoint ? ctx.site.seo.organization.email || form.notifyEmail : undefined,
      'data-wb-success': ctx.str(form.successMessage) || 'Thank you!',
    },
      ctx.target === 'php' ? raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>">') : null,
      h('input', { type: 'hidden', name: '_form', value: form.id }),
      h('input', { type: 'hidden', name: '_ts', value: ctx.target === 'php' ? raw('<?= time() ?>') : '0' }),
      h('input', { type: 'hidden', name: 'estimate', value: '' }),
      h('div', { class: 'wb-hp', 'aria-hidden': 'true' }, h('label', { for: \`\${formId}-website\` }, 'Website'), h('input', { id: \`\${formId}-website\`, type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' })),
      steps.map((st, i) =>
        h('fieldset', { class: 'wb-quiz-step', 'data-step': i },
          progress(i),
          h('legend', { class: 'mt-2 font-heading text-xl font-semibold', ...ctx.field(s, \`steps.\${i}.question\`) }, ctx.text(s, \`steps.\${i}.question\`, asL(st.question))),
          h('div', { class: optionGrid },
            asArr(st.options).map((o, j) => {
              const label = ctx.str(asL(o.label));
              const id = \`\${formId}-\${String(st.field)}-\${j}\`;
              return h('label', { class: 'flex min-h-11 cursor-pointer items-center gap-3 rounded-(--wb-radius) p-3 ring-1 ring-black/10 has-[:checked]:ring-2 has-[:checked]:ring-primary', for: id },
                h('input', { id, type: 'radio', name: String(st.field), value: label, required: j === 0 ? true : undefined, 'data-price': typeof o.price === 'number' ? o.price : 0, class: 'h-5 w-5 accent-primary' }),
                h('span', null, label));
            })),
          nav(i))),
      h('fieldset', { class: 'wb-quiz-step', 'data-step': steps.length },
        progress(steps.length),
        h('legend', { class: 'mt-2 font-heading text-xl font-semibold' }, ctx.str(asL(s.props.finalTitle)) || 'Contacts'),
        h('p', { class: 'wb-quiz-estimate mt-3 text-2xl font-bold', 'aria-live': 'polite' }, ''),
        h('div', { class: 'mt-4 grid gap-4' },
          contactFields.map((f) => {
            const id = \`\${formId}-\${f.name}\`;
            const label = ctx.str(f.label) + (f.required ? ' *' : '');
            if (f.type === 'checkbox') return h('div', { class: 'flex items-start gap-3' }, h('input', { id, name: f.name, type: 'checkbox', required: f.required || undefined, class: 'mt-1 h-5 w-5 accent-primary' }), h('label', { for: id, class: 'text-sm' }, label));
            const el = f.type === 'textarea'
              ? h('textarea', { id, name: f.name, rows: 4, required: f.required || undefined, maxlength: f.maxLength, class: INPUT })
              : h('input', { id, name: f.name, type: f.type === 'select' ? 'text' : f.type, required: f.required || undefined, maxlength: f.maxLength, autocomplete: f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : f.name === 'name' ? 'name' : undefined, class: INPUT });
            return h('div', { class: 'flex flex-col gap-1.5' }, h('label', { for: id, class: 'text-sm font-medium' }, label), el);
          })),
        h('div', { class: 'mt-6 flex flex-wrap gap-3' },
          h('button', { type: 'button', class: 'wb-quiz-prev inline-flex min-h-11 items-center rounded-(--wb-radius) px-5 py-2 font-semibold ring-1 ring-current' }, ctx.str(asL(s.props.backLabel)) || '←'),
          h('button', { type: 'submit', class: 'inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-2 font-semibold text-on-primary' }, ctx.str(form.submitLabel) || 'Send')),
        h('p', { class: 'wb-form-status mt-3 text-sm', role: 'status', 'aria-live': 'polite' })));
  if (split) {
    // Intro and the list of questions on the left, the live form on the right.
    return shell(s, ctx,
      h('div', { class: 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start' },
        h('div', { class: 'lg:sticky lg:top-24' },
          sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx, { eyebrow: true }),
          h('ol', { class: cx('space-y-3 text-sm', mutedCls(s)) },
            steps.map((st, i) => h('li', { class: 'flex items-start gap-3' },
              h('span', { class: cx('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
              h('span', { class: 'pt-1' }, ctx.str(asL(st.question))))))),
        formEl));
  }
  return shell(s, ctx, [sectionIntro(s, ctx, { eyebrow: true }), formEl]);
};

const lessonsOf = (ctx: RenderCtx, m: Record<string, unknown>) => ctx.str(asL(m.lessons)).split('\\n').map((l) => l.trim()).filter(Boolean);
const moduleTitle = (s: Section, ctx: RenderCtx, m: Record<string, unknown>, i: number, cls: string) =>
  h('h3', { class: cls, ...ctx.field(s, \`modules.\${i}.title\`) }, ctx.text(s, \`modules.\${i}.title\`, asL(m.title)));
const moduleDuration = (s: Section, ctx: RenderCtx, m: Record<string, unknown>, i: number, cls: string) =>
  has(ctx, m.duration) ? h('p', { class: cls, ...ctx.field(s, \`modules.\${i}.duration\`) }, ctx.text(s, \`modules.\${i}.duration\`, asL(m.duration))) : null;

/** Course programme: numbered modules with duration and lessons (native <details>). */
export const curriculum: Renderer = (s, ctx) => {
  if (s.variant === 'timeline') {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('ol', { class: cx('relative mx-auto max-w-3xl space-y-10 border-l-2 pl-10', isDarkBg(s) ? 'border-white/30' : 'border-primary/30') },
        asArr(s.props.modules).map((m, i) =>
          h('li', { class: 'relative' },
            h('span', { class: cx('absolute -left-[3.6rem] flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
            moduleDuration(s, ctx, m, i, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
            moduleTitle(s, ctx, m, i, 'mt-1 font-heading text-xl font-semibold'),
            h('ul', { class: cx('mt-3 grid gap-1.5 text-sm sm:grid-cols-2', mutedCls(s)) }, lessonsOf(ctx, m).map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4 shrink-0 mt-0.5')), l)))))),
    ]);
  }
  if (s.variant === 'grid') {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('ol', { class: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3' },
        asArr(s.props.modules).map((m, i) => {
          const lessons = lessonsOf(ctx, m);
          return h('li', { class: cx(cardCls(s), 'flex flex-col') },
            h('div', { class: 'flex items-baseline justify-between gap-3' },
              h('span', { class: 'font-heading text-4xl font-bold text-primary tabular-nums', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
              moduleDuration(s, ctx, m, i, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s)))),
            moduleTitle(s, ctx, m, i, 'mt-4 font-heading text-lg font-semibold'),
            h('ul', { class: cx('mt-3 flex-1 space-y-1.5 border-t pt-3 text-sm', isDarkBg(s) ? 'border-white/20' : 'border-black/10', mutedCls(s)) }, lessons.map((l) => h('li', null, l))));
        })),
    ]);
  }
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: 'mx-auto grid max-w-4xl gap-4' },
      asArr(s.props.modules).map((m, i) => {
        const lessons = ctx.str(asL(m.lessons)).split('\\n').map((l) => l.trim()).filter(Boolean);
        return h('li', { class: cardCls(s) },
          h('details', { class: 'group', open: i === 0 ? true : undefined },
            h('summary', { class: 'flex min-h-11 cursor-pointer list-none items-start justify-between gap-4' },
              h('span', { class: 'flex items-start gap-4' },
                h('span', { class: cx('flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
                h('span', null,
                  h('h3', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, \`modules.\${i}.title\`) }, ctx.text(s, \`modules.\${i}.title\`, asL(m.title))),
                  has(ctx, m.duration) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`modules.\${i}.duration\`, asL(m.duration))) : null)),
              h('span', { class: 'mt-2 transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
            lessons.length ? h('ul', { class: cx('mt-4 space-y-2 pl-14 text-sm', mutedCls(s)) }, lessons.map((l) => h('li', { class: 'flex gap-2' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4 shrink-0 mt-0.5')), l))) : null));
      })),
  ]);
};

/** Event schedule by day and hall; hall chips filter rows (site.js), every row stays readable without JS. */
export const schedule: Renderer = (s, ctx) => {
  const days = asArr(s.props.days);
  const rooms = [...new Set(days.flatMap((d) => asArr(d.sessions).map((x) => ctx.str(asL(x.room)))).filter(Boolean))];
  return shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    asLink(s.props.booking)?.href ? h('div', { class: 'mb-8' }, button(s, ctx, 'booking')) : null,
    rooms.length > 1
      ? h('div', { class: 'wb-filter mb-8 flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.filterLabel)) || 'Hall' },
          h('button', { type: 'button', class: 'wb-chip min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', 'data-filter': '', 'aria-pressed': 'true' }, ctx.str(asL(s.props.allLabel)) || 'All'),
          rooms.map((r) => h('button', { type: 'button', class: 'wb-chip min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', 'data-filter': r, 'aria-pressed': 'false' }, r)))
      : null,
    h('div', { class: 'grid gap-10' },
      days.map((d, di) =>
        h('div', null,
          h('h3', { class: 'font-heading text-2xl font-semibold', ...ctx.field(s, \`days.\${di}.label\`) }, ctx.text(s, \`days.\${di}.label\`, asL(d.label))),
          s.variant === 'cards'
            ? h('ul', { class: 'mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' },
                asArr(d.sessions).map((x, si) =>
                  h('li', { class: cx(cardCls(s), 'wb-filter-item flex flex-col gap-2'), 'data-filter-value': ctx.str(asL(x.room)) },
                    h('div', { class: 'flex items-center justify-between gap-3 text-sm' },
                      h('span', { class: cx('rounded-full px-3 py-1 font-semibold tabular-nums', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary') }, ctx.text(s, \`days.\${di}.sessions.\${si}.time\`, asL(x.time))),
                      h('span', { class: mutedCls(s) }, ctx.text(s, \`days.\${di}.sessions.\${si}.room\`, asL(x.room)))),
                    h('p', { class: 'mt-2 font-heading text-lg font-semibold leading-snug', ...ctx.field(s, \`days.\${di}.sessions.\${si}.title\`) }, ctx.text(s, \`days.\${di}.sessions.\${si}.title\`, asL(x.title))),
                    has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`days.\${di}.sessions.\${si}.speaker\`, asL(x.speaker))) : null)))
            : s.variant === 'timeline'
              ? h('ol', { class: cx('mt-6 space-y-8 border-l-2 pl-8', isDarkBg(s) ? 'border-white/30' : 'border-primary/30') },
                  asArr(d.sessions).map((x, si) =>
                    h('li', { class: 'wb-filter-item relative', 'data-filter-value': ctx.str(asL(x.room)) },
                      h('span', { class: cx('absolute -left-[2.45rem] top-1 h-3.5 w-3.5 rounded-full ring-4', isDarkBg(s) ? 'bg-background ring-white/20' : 'bg-primary ring-primary/20'), 'aria-hidden': 'true' }),
                      h('p', { class: 'font-heading text-sm font-semibold tabular-nums text-primary' }, ctx.text(s, \`days.\${di}.sessions.\${si}.time\`, asL(x.time)), h('span', { class: cx('ml-3 font-body font-normal', mutedCls(s)) }, ctx.text(s, \`days.\${di}.sessions.\${si}.room\`, asL(x.room)))),
                      h('p', { class: 'mt-1 text-lg font-semibold', ...ctx.field(s, \`days.\${di}.sessions.\${si}.title\`) }, ctx.text(s, \`days.\${di}.sessions.\${si}.title\`, asL(x.title))),
                      has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`days.\${di}.sessions.\${si}.speaker\`, asL(x.speaker))) : null)))
              : h('ul', { class: 'mt-4 divide-y divide-current/10' },
                  asArr(d.sessions).map((x, si) =>
                    h('li', { class: 'wb-filter-item grid grid-cols-1 gap-1 py-4 sm:grid-cols-[8rem_1fr_12rem] sm:gap-6', 'data-filter-value': ctx.str(asL(x.room)) },
                      h('p', { class: 'font-semibold tabular-nums' }, ctx.text(s, \`days.\${di}.sessions.\${si}.time\`, asL(x.time))),
                      h('div', null,
                        h('p', { class: 'font-semibold', ...ctx.field(s, \`days.\${di}.sessions.\${si}.title\`) }, ctx.text(s, \`days.\${di}.sessions.\${si}.title\`, asL(x.title))),
                        has(ctx, x.speaker) ? h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`days.\${di}.sessions.\${si}.speaker\`, asL(x.speaker))) : null),
                      h('p', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`days.\${di}.sessions.\${si}.room\`, asL(x.room))))))))),
  ]);
};

/** Link-in-Bio: avatar, bio and large tap targets — mobile-first, one column. */
export const links: Renderer = (s, ctx) => {
  const avatar = asImg(s.props.avatar);
  const items = asArr(s.props.items);
  const target = (l: NonNullable<ReturnType<typeof asLink>>) => ({ href: ctx.href(l.href), ...downloadAttrs(l.href), ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) });
  if (s.variant === 'grid') {
    // Two-column tiles with the icon on top: fits 6–8 destinations on one phone screen.
    return shell(s, ctx,
      h('div', { class: 'mx-auto flex max-w-xl flex-col items-center text-center' },
        avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-auto w-24 rounded-(--wb-radius) object-cover ring-4 ring-white/40', '96px') : null,
        heading(s, ctx, 'heading', { preferH1: true, className: 'mt-5' }),
        para(s, ctx, 'bio', cx('mt-3 leading-relaxed', mutedCls(s))),
        h('ul', { class: 'mt-8 grid w-full grid-cols-2 gap-3' },
          items.map((it, i) => {
            const l = asLink(it);
            if (!l) return null;
            return h('li', { class: cx(i === 0 && 'col-span-2') }, h('a', {
              class: cx('flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-(--wb-radius) p-4 font-semibold shadow-sm transition hover:-translate-y-0.5', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'),
              ...target(l), ...ctx.field(s, \`items.\${i}.label\`),
            }, icon(it.icon, 'h-6 w-6'), h('span', null, ctx.text(s, \`items.\${i}.label\`, l.label))));
          }))));
  }
  if (s.variant === 'card') {
    // A light card floating on the coloured background, profile in a row, outlined links.
    return shell(s, ctx,
      h('div', { class: 'mx-auto max-w-md rounded-(--wb-radius) bg-background p-6 text-text shadow-2xl sm:p-8' },
        h('div', { class: 'flex items-center gap-4' },
          avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-16 w-16 shrink-0 rounded-full object-cover', '64px') : null,
          h('div', { class: 'text-left' },
            heading({ ...s, style: { ...s.style, background: 'background' } }, ctx, 'heading', { preferH1: true, className: 'text-2xl sm:text-3xl lg:text-3xl' }),
            para({ ...s, style: { ...s.style, background: 'background' } }, ctx, 'bio', 'mt-1 text-sm leading-relaxed text-muted'))),
        h('ul', { class: 'mt-6 grid gap-2' },
          items.map((it, i) => {
            const l = asLink(it);
            if (!l) return null;
            return h('li', null, h('a', {
              class: 'flex min-h-12 w-full items-center gap-3 rounded-(--wb-radius) px-4 py-2 text-left font-semibold ring-1 ring-black/10 transition hover:bg-primary hover:text-on-primary hover:ring-primary',
              ...target(l), ...ctx.field(s, \`items.\${i}.label\`),
            }, h('span', { class: 'text-primary' }, icon(it.icon, 'h-5 w-5 shrink-0')), h('span', { class: 'flex-1' }, ctx.text(s, \`items.\${i}.label\`, l.label)), h('span', { 'aria-hidden': 'true' }, '↗')));
          }))));
  }
  return shell(s, ctx,
    h('div', { class: 'mx-auto flex max-w-md flex-col items-center text-center' },
      avatar ? image(ctx, s, { ...avatar, priority: true }, 'avatar', 'aspect-square h-auto w-28 rounded-full object-cover ring-4 ring-white/40', '112px') : null,
      heading(s, ctx, 'heading', { preferH1: true, className: 'mt-5' }),
      para(s, ctx, 'bio', cx('mt-3 leading-relaxed', mutedCls(s))),
      h('ul', { class: 'mt-8 grid w-full gap-3' },
        items.map((it, i) => {
          const l = asLink(it);
          if (!l) return null;
          return h('li', null, h('a', {
            class: cx('flex min-h-14 w-full items-center gap-3 rounded-(--wb-radius) px-5 py-3 text-left font-semibold shadow-sm transition hover:-translate-y-0.5', isDarkBg(s) ? 'bg-background text-text' : 'bg-primary text-on-primary'),
            ...target(l),
            ...ctx.field(s, \`items.\${i}.label\`),
          }, icon(it.icon, 'h-5 w-5 shrink-0'), h('span', { class: 'flex-1' }, ctx.text(s, \`items.\${i}.label\`, l.label)), h('span', { 'aria-hidden': 'true' }, '→')));
        }))));
};

/** Knowledge-base search + category chips over a collection (client-side index, no server needed). */
export const search: Renderer = (s, ctx) => {
  const colId = typeof s.props.collection === 'string' ? s.props.collection : 'news';
  const col = ctx.site.collections.find((c) => c.id === colId);
  const label = ctx.str(asL(s.props.placeholder)) || 'Search';
  const id = \`\${s.id}-q\`;
  let index: VNode = null;
  let cats: string[] = [];
  if (col && ctx.target === 'php') {
    index = raw(\`<script type="application/json" data-wb-search-index><?= str_replace(['<', '>', '&'], ['\\\\u003c', '\\\\u003e', '\\\\u0026'], json_encode(array_map(fn($i) => ['t' => $i['title'] ?? '', 's' => $i['summary'] ?? '', 'c' => $i['category'] ?? '', 'u' => $i['_url']], wb_items('\${col.id}')), JSON_UNESCAPED_UNICODE)) ?><\/script>\`);
  } else if (col) {
    const items = col.items.filter((i) => !i.draft).map((i) => {
      const L = (k: string) => { const v = i.data[k]; return typeof v === 'string' ? v : ctx.str(asL(v)); };
      return { t: L('title'), s: L('summary'), c: L('category'), u: ctx.href(\`/\${col.id}/\${i.slug}\`) };
    });
    cats = [...new Set(items.map((i) => i.c).filter(Boolean))];
    index = h('script', { type: 'application/json', 'data-wb-search-index': true }, raw(JSON.stringify(items).replace(/</g, '\\\\u003c').replace(/>/g, '\\\\u003e').replace(/&/g, '\\\\u0026')));
  }
  const big = s.variant === 'hero';
  const side = s.variant === 'sidebar';
  const inputBox = h('div', { class: 'relative' },
    h('span', { class: 'pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-60' }, h('svg', { class: big ? 'h-6 w-6' : 'h-5 w-5', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'aria-hidden': 'true' }, h('path', { d: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3' }))),
    h('input', { id, type: 'search', class: cx(INPUT, big ? 'min-h-14 pl-12 text-lg shadow-lg' : 'pl-10'), placeholder: label, autocomplete: 'off', 'data-wb-search-input': true }));
  const chip = (c: string) => h('button', { type: 'button', class: cx('wb-search-cat min-h-11 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-current', side && 'w-full rounded-(--wb-radius) text-left'), 'data-cat': c, 'aria-pressed': 'false' }, c);
  const results = [
    h('ul', { class: 'wb-search-results mt-6 grid gap-3', 'aria-live': 'polite' }),
    h('p', { class: cx('wb-search-empty mt-4 hidden text-sm', mutedCls(s)) }, ctx.str(asL(s.props.emptyText)) || 'Nothing found'),
  ];
  if (side) {
    return shell(s, ctx, [
      sectionIntro(s, ctx, { eyebrow: true }),
      h('div', { class: 'wb-search grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]', role: 'search' },
        h('div', { class: 'order-2 lg:order-1' }, cats.length ? h('div', { class: 'flex flex-wrap gap-2 lg:flex-col' }, cats.map(chip)) : null),
        h('div', { class: 'order-1 lg:order-2' }, h('label', { class: 'sr-only', for: id }, label), inputBox, results),
        index),
    ]);
  }
  return shell(s, ctx, [
    big
      ? h('div', { class: 'mx-auto mb-10 max-w-3xl text-center' },
          para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'),
          // As a page-leading search (help centre), this heading is the page H1 unless a hero already took it.
          heading(s, ctx, 'heading', { preferH1: true, className: 'sm:text-5xl' }),
          para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))))
      : sectionIntro(s, ctx, { eyebrow: true }),
    h('div', { class: 'wb-search mx-auto max-w-3xl', role: 'search' },
      h('label', { class: 'sr-only', for: id }, label),
      inputBox,
      cats.length ? h('div', { class: cx('mt-4 flex flex-wrap gap-2', big && 'justify-center') }, cats.map(chip)) : null,
      results,
      index),
  ]);
};

// ---------------------------------------------------------------- status board (uptime / incidents)

/**
 * Status board (section "status"): overall state, uptime history as bars for two periods (e.g. 7 / 30 days)
 * and an incident timeline filtered by service. Period switch and service filter are native radio inputs +
 * CSS (tailwind.input.css, .wb-status): they work without JavaScript (demo, editor canvas, every export), by
 * touch and keyboard. All figures are text in the page (summary per period, each bar has a text value, each
 * incident is a list item); bars are drawn from the editable comma-separated values.
 * Variant "hero": centred two-line H1, text and buttons above the board on a perspective grid; "panel": board with
 * history and timeline side by side; "stacked": board with history above the timeline at every width.
 */
/** Bar heights in 5 % steps — literal classes so the CSS build includes them (no inline styles: React needs objects). */
const BAR_H = ['h-[5%]', 'h-[10%]', 'h-[15%]', 'h-[20%]', 'h-[25%]', 'h-[30%]', 'h-[35%]', 'h-[40%]', 'h-[45%]', 'h-[50%]', 'h-[55%]', 'h-[60%]', 'h-[65%]', 'h-[70%]', 'h-[75%]', 'h-[80%]', 'h-[85%]', 'h-[90%]', 'h-[95%]', 'h-full'];
const STATE_CLS: Record<string, string> = { operational: 'text-emerald-300', degraded: 'text-amber-300', outage: 'text-rose-300' };
const STATE_ICON: Record<string, string> = { operational: 'check', degraded: 'clock', outage: 'bolt' };
export const statusBoard: Renderer = (s, ctx) => {
  const name = \`wbs-\${s.id}\`;
  const mono = 'font-mono text-xs uppercase tracking-[0.14em]';
  const services = asArr(s.props.services).slice(0, 4);
  const periods = asArr(s.props.periods).slice(0, 2);
  const incidents = asArr(s.props.incidents).slice(0, 12);
  const svcIndex = (v: unknown) => services.findIndex((x) => ctx.str(asL(x.name)).trim().toLowerCase() === ctx.str(asL(v)).trim().toLowerCase());
  const state = String(s.props.state ?? 'operational');
  const chip = 'inline-flex min-h-11 cursor-pointer items-center rounded-(--wb-radius) px-3 py-2 text-sm font-semibold ring-1 ring-current/25 transition';

  const periodInputs = periods.map((_, i) => h('input', { type: 'radio', name: \`\${name}-p\`, id: \`\${name}-p\${i}\`, class: \`wb-st-input wb-per-\${i}\`, checked: i === periods.length - 1 ? true : undefined }));
  const svcInputs = [h('input', { type: 'radio', name: \`\${name}-s\`, id: \`\${name}-sall\`, class: 'wb-st-input wb-svc-all', checked: true }),
    ...services.map((_, i) => h('input', { type: 'radio', name: \`\${name}-s\`, id: \`\${name}-s\${i}\`, class: \`wb-st-input wb-svc-\${i}\` }))];

  const top = h('div', { class: 'flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-4' },
    h('p', { class: cx('font-semibold', mono), ...ctx.field(s, 'boardTitle') }, ctx.text(s, 'boardTitle', asL(s.props.boardTitle) ?? {})),
    h('div', { class: 'flex flex-wrap items-center gap-2' },
      para(s, ctx, 'demoLabel', cx('rounded-full px-3 py-1 text-accent ring-1 ring-accent/40', mono)),
      periods.length > 1 ? h('div', { class: 'flex items-center gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.periodLabel)) || 'Period' },
        para(s, ctx, 'periodLabel', cx('hidden sm:block', mutedCls(s), mono)),
        periods.map((p, i) => h('label', { for: \`\${name}-p\${i}\`, 'data-per-label': String(i), class: chip, ...ctx.field(s, \`periods.\${i}.label\`) }, ctx.text(s, \`periods.\${i}.label\`, asL(p.label))))) : null));

  const banner = h('div', { class: cx('mt-5 flex flex-col gap-2 rounded-(--wb-radius) px-4 py-4 ring-1 sm:flex-row sm:items-center sm:gap-4', state === 'operational' ? 'bg-emerald-400/10 ring-emerald-400/50' : state === 'degraded' ? 'bg-amber-400/10 ring-amber-400/50' : 'bg-rose-400/10 ring-rose-400/50') },
    h('p', { class: cx('flex items-center gap-3 text-lg font-semibold', STATE_CLS[state] ?? STATE_CLS.operational) },
      h('span', { class: 'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-current/15', 'aria-hidden': 'true' }, icon(STATE_ICON[state] ?? 'check', 'h-5 w-5')),
      h('span', ctx.field(s, 'stateLabel'), ctx.text(s, 'stateLabel', asL(s.props.stateLabel) ?? {}))),
    para(s, ctx, 'stateText', cx('sm:border-l sm:border-current/15 sm:pl-4', mutedCls(s))));

  const svcList = services.length ? h('ul', { class: 'mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3' },
    services.map((x, i) => {
      const st = String(x.state ?? 'operational');
      return h('li', { class: 'flex items-center justify-between gap-3 rounded-(--wb-radius) bg-current/5 px-3 py-2 text-sm' },
        h('span', { class: 'font-semibold', ...ctx.field(s, \`services.\${i}.name\`) }, ctx.text(s, \`services.\${i}.name\`, asL(x.name))),
        h('span', { class: cx('flex items-center gap-1.5 text-right', STATE_CLS[st] ?? STATE_CLS.operational) }, h('span', { 'aria-hidden': 'true' }, icon(STATE_ICON[st] ?? 'check', 'h-4 w-4')),
          h('span', ctx.field(s, \`services.\${i}.stateText\`), ctx.text(s, \`services.\${i}.stateText\`, asL(x.stateText))),
          h('span', { class: cx('font-mono', mutedCls(s)), ...ctx.field(s, \`services.\${i}.uptime\`) }, ' · ', ctx.text(s, \`services.\${i}.uptime\`, asL(x.uptime)))));
    })) : null;

  const history = h('div', { class: 'min-w-0' },
    periods.map((p, i) => {
      const vals = String(p.values ?? '').split(/[\\s,;]+/).map(Number).filter((v) => Number.isFinite(v)).slice(0, 90);
      const min = Math.min(99.6, ...vals);
      const threshold = Number(s.props.threshold ?? 99.9);
      return h('div', { class: 'wb-st-period', 'data-per': String(i) },
        h('div', { class: 'flex items-start justify-between gap-4' },
          h('div', null,
            h('p', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, 'historyTitle') }, ctx.text(s, 'historyTitle', asL(s.props.historyTitle) ?? {})),
            h('p', { class: cx('mt-1 text-sm', mutedCls(s)), ...ctx.field(s, \`periods.\${i}.caption\`) }, ctx.text(s, \`periods.\${i}.caption\`, asL(p.caption)))),
          h('p', { class: 'text-right' },
            h('span', { class: 'block font-heading text-3xl font-bold text-primary', ...ctx.field(s, \`periods.\${i}.uptime\`) }, ctx.text(s, \`periods.\${i}.uptime\`, asL(p.uptime))),
            h('span', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, \`periods.\${i}.uptimeLabel\`) }, ctx.text(s, \`periods.\${i}.uptimeLabel\`, asL(p.uptimeLabel))))),
        h('ol', { class: 'mt-5 flex h-36 items-end gap-[2px] sm:gap-1', 'aria-label': ctx.str(asL(p.caption)) || undefined },
          vals.map((v, k) => h('li', { class: cx('flex-1 rounded-t-sm', v < threshold ? 'bg-accent' : 'bg-primary', BAR_H[Math.min(19, Math.max(0, Math.round(((v - min) / (100 - min)) * 20) - 1))]) },
            h('span', { class: 'sr-only' }, \`\${k + 1}: \${v.toFixed(2)} %\`)))),
        h('div', { class: cx('mt-2 flex justify-between text-xs', mutedCls(s)) },
          h('span', ctx.field(s, \`periods.\${i}.from\`), ctx.text(s, \`periods.\${i}.from\`, asL(p.from))),
          h('span', ctx.field(s, \`periods.\${i}.to\`), ctx.text(s, \`periods.\${i}.to\`, asL(p.to)))),
        h('p', { class: cx('mt-3 text-sm', mutedCls(s)), ...ctx.field(s, \`periods.\${i}.summary\`) }, ctx.text(s, \`periods.\${i}.summary\`, asL(p.summary))));
    }));

  const timeline = h('div', { class: cx('min-w-0 border-current/10', s.variant === 'stacked' ? 'border-t pt-8' : 'lg:border-l lg:pl-8') },
    h('p', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, 'incidentsTitle') }, ctx.text(s, 'incidentsTitle', asL(s.props.incidentsTitle) ?? {})),
    para(s, ctx, 'incidentsText', cx('mt-1 text-sm', mutedCls(s))),
    services.length ? h('div', { class: 'mt-4 flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.filterLabel)) || 'Service' },
      h('label', { for: \`\${name}-sall\`, 'data-svc-label': 'all', class: chip, ...ctx.field(s, 'allLabel') }, ctx.text(s, 'allLabel', asL(s.props.allLabel) ?? {})),
      services.map((x, i) => h('label', { for: \`\${name}-s\${i}\`, 'data-svc-label': String(i), class: chip }, ctx.text(s, \`services.\${i}.name\`, asL(x.name))))) : null,
    h('ol', { class: 'mt-5 space-y-5' },
      incidents.map((x, i) => {
        const st = String(x.stage ?? 'resolved');
        const link = asLink(x.link);
        return h('li', { class: 'wb-st-inc relative pl-8', 'data-svc': String(svcIndex(x.service)) },
          h('span', { class: cx('absolute left-0 top-0.5 inline-flex h-5 w-5 items-center justify-center', st === 'resolved' ? 'text-emerald-300' : 'text-accent'), 'aria-hidden': 'true' }, icon(st === 'resolved' ? 'check' : 'clock', 'h-5 w-5')),
          h('p', { class: 'text-sm font-semibold' },
            h('span', ctx.field(s, \`incidents.\${i}.time\`), ctx.text(s, \`incidents.\${i}.time\`, asL(x.time))), ' — ',
            h('span', { class: st === 'resolved' ? 'text-emerald-300' : 'text-accent', ...ctx.field(s, \`incidents.\${i}.stageText\`) }, ctx.text(s, \`incidents.\${i}.stageText\`, asL(x.stageText))),
            h('span', { class: cx('ml-2 font-normal', mutedCls(s)) }, '· ', ctx.text(s, \`incidents.\${i}.service\`, asL(x.service)))),
          h('p', { class: cx('mt-1 text-sm leading-relaxed', mutedCls(s)), ...ctx.field(s, \`incidents.\${i}.text\`) }, ctx.text(s, \`incidents.\${i}.text\`, asL(x.text))),
          link && ctx.str(link.label) ? h('a', { class: 'mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline', href: ctx.href(link.href), ...ctx.field(s, \`incidents.\${i}.link.label\`) }, ctx.text(s, \`incidents.\${i}.link.label\`, link.label), ' →') : null);
      })),
    // Empty state per service (rendered only for services without incidents) and for the whole list.
    services.map((_, i) => (incidents.some((x) => svcIndex(x.service) === i) ? null : h('p', { class: cx('wb-st-empty mt-5 text-sm', mutedCls(s)), 'data-svc': String(i) }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})))),
    incidents.length ? null : h('p', { class: cx('mt-5 text-sm', mutedCls(s)), ...ctx.field(s, 'emptyText') }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})));

  const board = h('div', { class: 'wb-status relative rounded-[1.25rem] bg-surface/95 p-5 ring-1 ring-sky-400/40 shadow-[0_0_60px_-20px_rgb(56_189_248/0.45)] sm:p-7' },
    periodInputs, svcInputs,
    h('div', { class: 'wb-st-body' }, top, banner, svcList,
      h('div', { class: cx('mt-7 grid grid-cols-1 gap-8', s.variant === 'stacked' ? 'wb-st-stacked' : 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]') }, history, timeline)));

  const buttons = h('div', { class: cx('mt-8 flex flex-wrap gap-3', s.variant === 'hero' && 'justify-center') }, button(s, ctx, 'primaryCta'), button(s, ctx, 'secondaryCta', 'secondary'));
  if (s.variant !== 'hero') {
    // Panel / stacked: the same texts as the hero (switching variants never loses content), as an H2 intro.
    const lv = headingLevel(s, ctx);
    const hasHead = ctx.str(asL(s.props.heading)) || ctx.str(asL(s.props.heading2));
    const hasBtns = asLink(s.props.primaryCta) || asLink(s.props.secondaryCta);
    return shell(s, ctx, [
      h('div', { class: 'mb-10 max-w-3xl' },
        para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'),
        hasHead ? h(\`h\${lv}\`, { class: 'font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl' },
          h('span', { class: 'block', ...ctx.field(s, 'heading') }, ctx.text(s, 'heading', asL(s.props.heading) ?? {})),
          ctx.str(asL(s.props.heading2)) ? h('span', { class: 'block text-accent', ...ctx.field(s, 'heading2') }, ctx.text(s, 'heading2', asL(s.props.heading2) ?? {})) : null) : null,
        para(s, ctx, 'subheading', cx('mt-4 text-lg leading-relaxed', mutedCls(s))),
        para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))),
        hasBtns ? buttons : null),
      board]);
  }
  const lvl = headingLevel(s, ctx, true);
  return shell(s, ctx, h('div', { class: 'wb-st-grid relative isolate' },
    h('div', { class: 'mx-auto max-w-4xl text-center' },
      para(s, ctx, 'eyebrow', cx('mb-5 text-accent', mono)),
      h(\`h\${lvl}\`, { class: 'font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl' },
        h('span', { class: 'block', ...ctx.field(s, 'heading') }, ctx.text(s, 'heading', asL(s.props.heading) ?? {})),
        h('span', { class: 'block text-accent', ...ctx.field(s, 'heading2') }, ctx.text(s, 'heading2', asL(s.props.heading2) ?? {}))),
      para(s, ctx, 'subheading', cx('mx-auto mt-6 max-w-2xl text-lg leading-relaxed', mutedCls(s))),
      para(s, ctx, 'intro', cx('mx-auto mt-4 max-w-2xl leading-relaxed', mutedCls(s))),
      buttons),
    h('div', { class: 'mt-12' }, board)), { className: 'wb-hero overflow-hidden' }); // the decorative grid must not widen the page
};

// ---------------------------------------------------------------- shop: catalogue filter, set builder, cart

/**
 * Shop section ("shop"): three variants for made-to-order sets.
 *  · catalog — product tiles filtered by two facets (fabric × item type) with radio inputs + CSS (no JavaScript),
 *    empty state per combination;
 *  · builder — 1) bed size, 2) fabric and colour, 3) set contents; site.js shows the running list with sizes in cm,
 *    a demo total, explains unavailable combinations before anything is added, keeps the choice across pages and
 *    reloads, and adds / updates the set in the cart (editing never duplicates it);
 *  · cart — sets with every item (fabric, colour, size, quantity), remove or edit; restored after reload.
 * Configuration lives in the section props (all editable) and is embedded as JSON for site.js.
 */
const SHOP_ITEMS = ['sheet', 'duvet', 'pillow'] as const;
export const shop: Renderer = (s, ctx) => {
  // The chosen variant leads; parts of the others that have data follow, so switching never hides content.
  const has = { catalog: asArr(s.props.products).length > 0, builder: asArr(s.props.sizes).length > 0, cart: !!asLink(s.props.orderLink) };
  const order = [s.variant, ...(['builder', 'catalog', 'cart'] as const).filter((v) => v !== s.variant && has[v])];
  return shell(s, ctx, [sectionIntro(s, ctx, { eyebrow: true }), order.map((v, i) => h('div', { class: i ? 'mt-16' : undefined }, shopPart(v, s, ctx)))]);
};
function shopPart(variant: string, s: Section, ctx: RenderCtx): VNode {
  const chip = 'inline-flex min-h-11 cursor-pointer items-center rounded-(--wb-radius) px-4 py-2 text-sm ring-1 ring-current/25 transition';
  const fabrics = asArr(s.props.fabrics).slice(0, 4);
  if (variant === 'catalog') {
    const name = \`wbc-\${s.id}\`;
    const types = asArr(s.props.types).slice(0, 4);
    const products = asArr(s.props.products).slice(0, 16);
    const fi = (p: Record<string, unknown>) => fabrics.findIndex((f) => String(f.key) === String(p.fabric));
    const ti = (p: Record<string, unknown>) => types.findIndex((t) => String(t.key) === String(p.type));
    const inputs = [
      h('input', { type: 'radio', name: \`\${name}-f\`, id: \`\${name}-fa\`, class: 'wb-st-input wb-cf-all', checked: true }),
      ...fabrics.map((_, i) => h('input', { type: 'radio', name: \`\${name}-f\`, id: \`\${name}-f\${i}\`, class: \`wb-st-input wb-cf-\${i}\` })),
      h('input', { type: 'radio', name: \`\${name}-t\`, id: \`\${name}-ta\`, class: 'wb-st-input wb-ct-all', checked: true }),
      ...types.map((_, i) => h('input', { type: 'radio', name: \`\${name}-t\`, id: \`\${name}-t\${i}\`, class: \`wb-st-input wb-ct-\${i}\` })),
    ];
    const group = (label: string, key: 'f' | 't', list: Record<string, unknown>[], path: string) => h('div', { class: 'flex flex-wrap items-center gap-2', role: 'group', 'aria-label': label },
      h('span', { class: cx('mr-1 text-sm', mutedCls(s)) }, label),
      h('label', { for: \`\${name}-\${key}a\`, 'data-c': \`\${key}-all\`, class: chip }, ctx.text(s, 'allLabel', asL(s.props.allLabel) ?? {})),
      list.map((x, i) => h('label', { for: \`\${name}-\${key}\${i}\`, 'data-c': \`\${key}-\${i}\`, class: chip, ...ctx.field(s, \`\${path}.\${i}.label\`) }, ctx.text(s, \`\${path}.\${i}.label\`, asL(x.label)))));
    const combos: [string, string][] = [];
    for (const f of ['all', ...fabrics.map((_, i) => String(i))]) for (const t of ['all', ...types.map((_, i) => String(i))]) {
      const any = products.some((p) => (f === 'all' || String(fi(p)) === f) && (t === 'all' || String(ti(p)) === t));
      if (!any) combos.push([f, t]);
    }
    return h('div', { class: 'wb-cat' }, inputs,
      h('div', { class: 'wb-cat-body' },
        h('div', { class: 'flex flex-col gap-3' }, group(ctx.str(asL(s.props.fabricLabel)) || 'Fabric', 'f', fabrics, 'fabrics'), group(ctx.str(asL(s.props.typeLabel)) || 'Type', 't', types, 'types')),
        h('ul', { class: 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3' },
          products.map((p, i) => {
            const img = asImg(p.image);
            const link = asLink(p.link);
            return h('li', { class: cx(cardCls(s), 'wb-cat-item flex flex-col overflow-hidden !p-0'), 'data-f': String(fi(p)), 'data-t': String(ti(p)) },
              img ? image(ctx, s, img, \`products.\${i}.image\`, 'aspect-[4/3] h-auto w-full object-cover', '(min-width: 1024px) 33vw, 100vw') : null,
              h('div', { class: 'flex flex-1 flex-col p-5' },
                h('h3', { class: 'font-heading text-xl', ...ctx.field(s, \`products.\${i}.name\`) }, ctx.text(s, \`products.\${i}.name\`, asL(p.name))),
                h('p', { class: cx('mt-1 text-sm', mutedCls(s)), ...ctx.field(s, \`products.\${i}.price\`) }, ctx.text(s, \`products.\${i}.price\`, asL(p.price))),
                link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href), ...ctx.field(s, \`products.\${i}.link.label\`) }, ctx.text(s, \`products.\${i}.link.label\`, link.label), ' →') : null));
          })),
        combos.map(([f, t]) => h('p', { class: cx('wb-cat-empty mt-6', mutedCls(s)), 'data-ef': f, 'data-et': t }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})))));
  }
  if (variant === 'cart') {
    const order = asLink(s.props.orderLink);
    const back = asLink(s.props.backLink);
    const cfg = { edit: ctx.str(asL(s.props.editLabel)), remove: ctx.str(asL(s.props.removeLabel)), total: ctx.str(asL(s.props.totalLabel)), note: ctx.str(asL(s.props.demoNote)), currency: ctx.str(asL(s.props.currency)) || '€', builder: ctx.href(String(s.props.builderHref ?? '/build-set')), qty: ctx.str(asL(s.props.qtyLabel)) || 'qty' };
    return h('div', { 'data-wb-shop': 'cart', class: 'wb-shop-cart' },
      h('script', { type: 'application/json', 'data-wb-shop-config': true }, raw(JSON.stringify(cfg).replace(/</g, '\\\\u003c'))),
      h('ul', { class: 'wb-shop-sets space-y-6', 'aria-live': 'polite' }),
      h('p', { class: cx('wb-shop-empty', mutedCls(s)), ...ctx.field(s, 'emptyText') }, ctx.text(s, 'emptyText', asL(s.props.emptyText) ?? {})),
      h('div', { class: 'mt-8 flex flex-wrap gap-3' },
        order && ctx.str(order.label) ? h('a', { class: 'wb-shop-order inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary', href: ctx.href(order.href), ...ctx.field(s, 'orderLink.label') }, ctx.text(s, 'orderLink.label', order.label)) : null,
        back && ctx.str(back.label) ? h('a', { class: 'inline-flex min-h-11 items-center rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary', href: ctx.href(back.href), ...ctx.field(s, 'backLink.label') }, ctx.text(s, 'backLink.label', back.label)) : null));
  }
  // builder
  const sizes = asArr(s.props.sizes).slice(0, 6);
  const items = asArr(s.props.items).filter((it) => (SHOP_ITEMS as readonly string[]).includes(String(it.key))).slice(0, 3);
  const rules = asArr(s.props.rules).slice(0, 12);
  const cfg = {
    sizes: sizes.map((z) => ({ key: String(z.key), label: ctx.str(asL(z.label)), sheet: ctx.str(asL(z.sheet)), duvet: ctx.str(asL(z.duvet)), pillow: ctx.str(asL(z.pillow)), factor: Number(z.factor ?? 1) || 1 })),
    fabrics: fabrics.map((f) => ({ key: String(f.key), label: ctx.str(asL(f.label)), colors: ctx.str(asL(f.colors)).split(',').map((c) => c.trim()).filter(Boolean), price: { sheet: Number(f.sheetPrice ?? 0), duvet: Number(f.duvetPrice ?? 0), pillow: Number(f.pillowPrice ?? 0) } })),
    items: items.map((it) => ({ key: String(it.key), label: ctx.str(asL(it.label)), max: Number(it.max ?? 4) || 4 })),
    rules: rules.map((r) => ({ fabric: String(r.fabric ?? ''), size: String(r.size ?? ''), item: String(r.item ?? ''), reason: ctx.str(asL(r.reason)) })),
    currency: ctx.str(asL(s.props.currency)) || '€', add: ctx.str(asL(s.props.addLabel)), update: ctx.str(asL(s.props.updateLabel)), added: ctx.str(asL(s.props.addedText)), pick: ctx.str(asL(s.props.pickText)), total: ctx.str(asL(s.props.totalLabel)), note: ctx.str(asL(s.props.demoNote)), cart: ctx.href(String(s.props.cartHref ?? '/cart')), none: ctx.str(asL(s.props.noItemsText)),
  };
  const legend = (path: string, n: number) => h('legend', { class: 'font-heading text-xl', ...ctx.field(s, path) }, h('span', { class: 'mr-2 font-body text-sm text-accent' }, \`\${n}.\`), ctx.text(s, path, asL(s.props[path]) ?? {}));
  const radio = (group: string, value: string, label: VNode, extra: Record<string, string> = {}) => h('label', { class: cx(chip, 'wb-shop-opt gap-2'), ...extra }, h('input', { type: 'radio', name: \`\${s.id}-\${group}\`, value, class: 'accent-(--wb-primary)' }), label);
  return h('form', { 'data-wb-shop': 'builder', class: 'wb-shop-builder grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]', novalidate: true },
    h('script', { type: 'application/json', 'data-wb-shop-config': true }, raw(JSON.stringify(cfg).replace(/</g, '\\\\u003c'))),
    h('div', { class: 'space-y-8' },
      h('fieldset', { class: 'space-y-3' }, legend('step1Label', 1),
        h('div', { class: 'flex flex-wrap gap-2' }, sizes.map((z, i) => radio('size', String(z.key), h('span', null, h('span', { class: 'font-semibold', ...ctx.field(s, \`sizes.\${i}.label\`) }, ctx.text(s, \`sizes.\${i}.label\`, asL(z.label))), h('span', { class: cx('ml-2 text-xs', mutedCls(s)) }, ctx.text(s, \`sizes.\${i}.mattress\`, asL(z.mattress))))))),
        para(s, ctx, 'guideText', cx('text-sm', mutedCls(s))),
        (() => { const g = asLink(s.props.guideLink); return g && ctx.str(g.label) ? h('a', { class: 'inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline', href: ctx.href(g.href), ...ctx.field(s, 'guideLink.label') }, ctx.text(s, 'guideLink.label', g.label), ' →') : null; })()),
      h('fieldset', { class: 'space-y-3' }, legend('step2Label', 2),
        h('div', { class: 'flex flex-wrap gap-2' }, fabrics.map((f, i) => radio('fabric', String(f.key), h('span', { ...ctx.field(s, \`fabrics.\${i}.label\`) }, ctx.text(s, \`fabrics.\${i}.label\`, asL(f.label)))))),
        h('div', { class: 'wb-shop-colors flex flex-wrap gap-2', role: 'group', 'aria-label': ctx.str(asL(s.props.colorLabel)) || 'Colour' },
          fabrics.flatMap((f) => ctx.str(asL(f.colors)).split(',').map((c) => c.trim()).filter(Boolean).map((c) => radio('color', c, h('span', null, c), { 'data-fabric': String(f.key) }))))),
      h('fieldset', { class: 'space-y-3' }, legend('step3Label', 3),
        h('div', { class: 'grid grid-cols-1 gap-3 sm:grid-cols-3' }, items.map((it, i) => h('label', { class: cx(cardCls(s), 'flex flex-col gap-2') },
          h('span', { class: 'font-semibold', ...ctx.field(s, \`items.\${i}.label\`) }, ctx.text(s, \`items.\${i}.label\`, asL(it.label))),
          h('input', { type: 'number', name: \`qty-\${String(it.key)}\`, min: '0', max: String(Number(it.max ?? 4) || 4), value: String(Number(it.qty ?? 0)), inputmode: 'numeric', class: 'wb-shop-qty min-h-11 w-24 rounded-(--wb-radius) border border-current/25 bg-background px-3' })))))),
    h('aside', { class: cx(cardCls(s), 'self-start lg:sticky lg:top-24') },
      h('p', { class: 'font-heading text-xl', ...ctx.field(s, 'summaryTitle') }, ctx.text(s, 'summaryTitle', asL(s.props.summaryTitle) ?? {})),
      h('div', { class: 'wb-shop-summary mt-4 space-y-2 text-sm', 'aria-live': 'polite' }, h('p', { class: mutedCls(s) }, ctx.text(s, 'pickText', asL(s.props.pickText) ?? {}))),
      h('p', { class: 'wb-shop-msg mt-4 hidden rounded-(--wb-radius) bg-accent/10 px-3 py-2 text-sm', role: 'status' }),
      h('button', { type: 'submit', class: 'wb-shop-add mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary disabled:cursor-not-allowed disabled:opacity-50' }, ctx.text(s, 'addLabel', asL(s.props.addLabel) ?? {})),
      para(s, ctx, 'demoNote', cx('mt-3 text-xs', mutedCls(s)))));
}
`,Qi=`/**
 * Section registry: inspector field descriptors, variants, defaults and Design Guardrails limits.
 * Templates and the UI only create sections through \`createSection()\`, so every section is
 * compatible with every template.
 */
import { uid } from '../ids';
import { withDemo } from '../demo';
import type { LText, Section, SectionType } from '../schema';

export type FieldKind = 'text' | 'textarea' | 'image' | 'link' | 'list' | 'select' | 'number' | 'boolean' | 'icon' | 'collection' | 'form' | 'blocks';

export interface FieldDef {
  key: string;
  label: { ru: string; en: string };
  kind: FieldKind;
  /** Max characters (Guardrails) for text fields. */
  max?: number;
  options?: string[];
  item?: FieldDef[];
  maxItems?: number;
  /** Shown only in Pro mode. */
  pro?: boolean;
  variants?: readonly string[];
}

export interface SectionMeta {
  type: SectionType;
  label: { ru: string; en: string };
  category: 'structure' | 'intro' | 'content' | 'data' | 'conversion';
  variants: string[];
  fields: FieldDef[];
  /** Allowed column counts (desktop). */
  columns: [number, number];
  /** At most one per page (header, hero, footer). */
  single?: boolean;
  position?: 'first' | 'last';
  defaults: (L: (en: string, ru?: string) => LText) => Pick<Section, 'props'> & Partial<Pick<Section, 'variant' | 'style'>>;
}

const f = (key: string, ru: string, en: string, kind: FieldKind, extra: Partial<FieldDef> = {}): FieldDef => ({ key, label: { ru, en }, kind, ...extra });
const linkF = (key: string, ru: string, en: string) => f(key, ru, en, 'link');
const HEAD = f('heading', 'Заголовок', 'Heading', 'text', { max: 90 });
const INTRO = f('intro', 'Вступление', 'Intro', 'textarea', { max: 280 });
const EYEBROW = f('eyebrow', 'Надзаголовок', 'Eyebrow', 'text', { max: 40 });
const ICON_NAMES = ['spark', 'shield', 'globe', 'truck', 'chart', 'bolt', 'leaf', 'clock', 'users', 'star', 'check', 'heart', 'home', 'cpu', 'box', 'phone', 'mail', 'pin', 'code', 'lock', 'ship', 'factory', 'medical', 'utensils', 'key', 'cart'];
/** Built-in art is always 1600×1000 (portraits 400×400) so declared and intrinsic ratios match (CLS). */
const IMG = (n: number, alt?: LText) => ({ src: \`/assets/img/wb-abstract-\${n}.svg\`, alt: alt ?? {}, width: 1600, height: 1000 });

export const SECTIONS: Record<SectionType, SectionMeta> = {
  header: {
    type: 'header', label: { ru: 'Шапка', en: 'Header' }, category: 'structure', variants: ['default', 'centered', 'floating'], columns: [1, 1], single: true, position: 'first',
    fields: [f('logoText', 'Название', 'Brand name', 'text', { max: 40 }), f('logo', 'Логотип', 'Logo', 'image', { pro: true }), f('phone', 'Телефон в шапке (пусто — скрыт)', 'Phone in header (empty = hidden)', 'text', { max: 30 }), linkF('cta', 'Кнопка', 'Button'), f('ctaStyle', 'Стиль кнопки', 'Button style', 'select', { options: ['solid', 'outline'] })],
    defaults: (L) => ({ props: { logoText: L('Brand', 'Бренд'), cta: { label: L('Contact us', 'Связаться'), href: '/contact' } }, style: { background: 'background', paddingY: 'none', columns: 1, align: 'left' } }),
  },
  hero: {
    type: 'hero', label: { ru: 'Первый экран', en: 'Hero' }, category: 'intro', variants: ['split', 'centered', 'image-bg', 'editorial', 'tabs', 'photo-panel'], columns: [1, 1], single: true,
    fields: [EYEBROW, f('heading', 'Главный заголовок (H1)', 'Main heading (H1)', 'text', { max: 80 }), f('subheading', 'Подзаголовок', 'Subheading', 'textarea', { max: 220 }), linkF('primaryCta', 'Основная кнопка', 'Primary button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button'), f('image', 'Изображение', 'Image', 'image'),
      // Variant "tabs": up to four tabs, each switching the photo, description, link and photo annotations.
      f('tabs', 'Вкладки (вариант «tabs»)', 'Tabs (variant “tabs”)', 'list', { variants: ['tabs'], maxItems: 4, item: [f('label', 'Вкладка', 'Tab', 'text', { max: 30 }), f('title', 'Заголовок', 'Title', 'text', { max: 80 }), f('text', 'Описание', 'Description', 'textarea', { max: 280 }), f('image', 'Фото', 'Photo', 'image'), linkF('link', 'Ссылка', 'Link'), f('notes', 'Аннотации на фото', 'Photo annotations', 'list', { maxItems: 4, item: [f('label', 'Подпись', 'Label', 'text', { max: 30 }), f('value', 'Значение', 'Value', 'text', { max: 40 })] })] })],
    defaults: (L) => ({
      variant: 'split',
      props: {
        eyebrow: L('Welcome', 'Добро пожаловать'),
        heading: L('A clear promise in one strong sentence', 'Чёткое обещание в одном сильном предложении'),
        subheading: L('Explain who you help and what changes for them — in two short lines.', 'Объясните, кому вы помогаете и что для них изменится, — в двух коротких строках.'),
        primaryCta: { label: L('Get started', 'Начать'), href: '#contact' },
        secondaryCta: { label: L('Learn more', 'Подробнее'), href: '/about' },
        image: { ...IMG(1, L('Abstract illustration', 'Абстрактная иллюстрация')), priority: true },
      },
    }),
  },
  logos: {
    type: 'logos', label: { ru: 'Логотипы клиентов', en: 'Logo cloud' }, category: 'content', variants: ['default', 'grid', 'inline'], columns: [1, 1],
    fields: [f('heading', 'Подпись', 'Caption', 'text', { max: 60 }), f('items', 'Логотипы', 'Logos', 'list', { maxItems: 12, item: [f('name', 'Название', 'Name', 'text', { max: 30 }), f('image', 'Логотип', 'Logo', 'image')] })],
    defaults: (L) => ({ props: { heading: L('Trusted by', 'Нам доверяют'), items: ['Aurelsen', 'Quillon Freight', 'Tessaly Bank', 'Orvane Labs', 'Brisk & Lowe'].map((n) => ({ name: L(n, n) })) }, style: { background: 'background', paddingY: 'sm', columns: 1, align: 'center' } }),
  },
  features: {
    type: 'features', label: { ru: 'Преимущества', en: 'Features' }, category: 'content', variants: ['cards', 'list', 'bento'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Пункты', 'Items', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('title', 'Заголовок', 'Title', 'text', { max: 60 }), f('text', 'Текст', 'Text', 'textarea', { max: 220 })] })],
    defaults: (L) => ({
      props: {
        heading: L('Why choose us', 'Почему мы'),
        intro: L('Three reasons customers stay with us.', 'Три причины, по которым клиенты остаются с нами.'),
        items: [
          { icon: 'shield', title: L('Reliable', 'Надёжно'), text: L('Proven processes and clear responsibility at every step.', 'Отлаженные процессы и понятная ответственность на каждом шаге.') },
          { icon: 'bolt', title: L('Fast', 'Быстро'), text: L('Quick answers and short lead times.', 'Быстрые ответы и короткие сроки.') },
          { icon: 'users', title: L('Personal', 'Лично'), text: L('A dedicated manager who knows your business.', 'Персональный менеджер, который знает ваш бизнес.') },
        ],
      },
    }),
  },
  stats: {
    type: 'stats', label: { ru: 'Цифры', en: 'Stats' }, category: 'content', variants: ['default', 'cards', 'band'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Показатели', 'Figures', 'list', { maxItems: 8, item: [f('value', 'Значение', 'Value', 'text', { max: 12 }), f('label', 'Подпись', 'Label', 'text', { max: 60 })] })],
    defaults: (L) => ({ props: { items: [{ value: L('10+', '10+'), label: L('years of experience', 'лет опыта') }, { value: L('500', '500'), label: L('projects delivered', 'реализованных проектов') }, { value: L('24/7', '24/7'), label: L('support', 'поддержка') }, { value: L('98%', '98%'), label: L('repeat clients', 'повторных клиентов') }] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }),
  },
  about: {
    type: 'about', label: { ru: 'О компании', en: 'About' }, category: 'content', variants: ['image-right', 'image-left', 'editorial'], columns: [1, 1],
    fields: [EYEBROW, HEAD, f('body', 'Текст (абзацы через пустую строку)', 'Body (blank line = new paragraph)', 'textarea', { max: 2400 }), f('image', 'Изображение', 'Image', 'image'), f('video', 'Видео WebM (путь к ресурсу)', 'WebM video asset path', 'text'), linkF('cta', 'Кнопка', 'Button')],
    defaults: (L) => ({ variant: 'image-right', props: { eyebrow: L('About us', 'О нас'), heading: L('Our story', 'Наша история'), body: L('Tell your story in two or three short paragraphs.\\n\\nFocus on facts: who you are, where you work and what you are proud of.', 'Расскажите свою историю в двух-трёх коротких абзацах.\\n\\nОпирайтесь на факты: кто вы, где работаете и чем гордитесь.'), image: IMG(2, L('Team at work', 'Команда за работой')) } }),
  },
  services: {
    type: 'services', label: { ru: 'Услуги / направления', en: 'Services' }, category: 'content', variants: ['cards', 'list', 'bento'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Карточки', 'Cards', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('title', 'Название', 'Title', 'text', { max: 60 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('image', 'Изображение', 'Image', 'image'), linkF('link', 'Ссылка', 'Link')] })],
    defaults: (L) => ({ props: { heading: L('What we do', 'Что мы делаем'), items: [1, 2, 3].map((n) => ({ icon: 'check', title: L(\`Service \${n}\`, \`Услуга \${n}\`), text: L('A short, concrete description of the service and its result.', 'Короткое конкретное описание услуги и её результата.') })) } }),
  },
  gallery: {
    type: 'gallery', label: { ru: 'Галерея', en: 'Gallery' }, category: 'content', variants: ['grid', 'masonry', 'feature'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Изображения', 'Images', 'list', { maxItems: 24, item: [f('image', 'Изображение', 'Image', 'image'), f('caption', 'Подпись', 'Caption', 'text', { max: 100 })] })],
    defaults: (L) => ({ props: { heading: L('Gallery', 'Галерея'), items: [3, 4, 5, 6, 7, 8].map((n) => ({ image: IMG(n, L(\`Project photo \${n - 2}\`, \`Фото проекта \${n - 2}\`)), caption: L('', '') })) } }),
  },
  catalog: {
    type: 'catalog', label: { ru: 'Каталог', en: 'Catalogue' }, category: 'data', variants: ['cards', 'list', 'feature'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('limit', 'Сколько показывать (0 = все)', 'How many (0 = all)', 'number'), f('showPrice', 'Показывать цену', 'Show price', 'boolean'), linkF('allLink', 'Ссылка «Весь каталог»', '"All products" link')],
    defaults: (L) => ({ props: { heading: L('Catalogue', 'Каталог'), collection: 'products', limit: 6, showPrice: true } }),
  },
  news: {
    type: 'news', label: { ru: 'Новости', en: 'News' }, category: 'data', variants: ['cards', 'list', 'feature'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('limit', 'Сколько показывать (0 = все)', 'How many (0 = all)', 'number'), linkF('allLink', 'Ссылка «Все новости»', '"All news" link')],
    defaults: (L) => ({ props: { heading: L('Latest news', 'Последние новости'), collection: 'news', limit: 3 } }),
  },
  testimonials: {
    type: 'testimonials', label: { ru: 'Отзывы', en: 'Testimonials' }, category: 'content', variants: ['cards', 'spotlight', 'wall'], columns: [1, 3],
    fields: [HEAD, INTRO, f('items', 'Отзывы', 'Quotes', 'list', { maxItems: 9, item: [f('quote', 'Цитата', 'Quote', 'textarea', { max: 320 }), f('author', 'Автор', 'Author', 'text', { max: 60 }), f('role', 'Должность', 'Role', 'text', { max: 80 })] })],
    defaults: (L) => ({ props: { heading: L('What clients say', 'Что говорят клиенты'), items: [{ quote: L('Clear communication and the result we expected.', 'Понятная коммуникация и тот результат, который мы ждали.'), author: L('Alex P.', 'Алексей П.'), role: L('Operations director', 'Операционный директор') }, { quote: L('Fast, careful and honest. We will work together again.', 'Быстро, аккуратно и честно. Будем работать снова.'), author: L('Maria K.', 'Мария К.'), role: L('Founder', 'Основатель') }] }, style: { background: 'surface', paddingY: 'lg', columns: 2, align: 'left' } }),
  },
  pricing: {
    type: 'pricing', label: { ru: 'Тарифы', en: 'Pricing' }, category: 'conversion', variants: ['cards', 'table', 'compact'], columns: [1, 4],
    fields: [HEAD, INTRO, f('items', 'Тарифы', 'Plans', 'list', { maxItems: 4, item: [f('name', 'Название', 'Name', 'text', { max: 30 }), f('price', 'Цена', 'Price', 'text', { max: 16 }), f('period', 'Период', 'Period', 'text', { max: 20 }), f('features', 'Возможности (по строке)', 'Features (one per line)', 'textarea', { max: 600 }), linkF('cta', 'Кнопка', 'Button'), f('featured', 'Выделить', 'Highlight', 'boolean')] })],
    defaults: (L) => ({ props: { heading: L('Simple pricing', 'Простые тарифы'), items: [{ name: L('Start', 'Старт'), price: L('$0', '0 ₽'), period: L('/month', '/мес'), features: L('1 project\\nCommunity support', '1 проект\\nПоддержка сообщества'), cta: { label: L('Start free', 'Начать бесплатно'), href: '#contact' } }, { name: L('Pro', 'Про'), price: L('$29', '2 900 ₽'), period: L('/month', '/мес'), features: L('Unlimited projects\\nPriority support\\nCustom domain', 'Без ограничений\\nПриоритетная поддержка\\nСвой домен'), cta: { label: L('Choose Pro', 'Выбрать Про'), href: '#contact' }, featured: true }] }, style: { background: 'background', paddingY: 'lg', columns: 2, align: 'center' } }),
  },
  team: {
    type: 'team', label: { ru: 'Команда', en: 'Team' }, category: 'content', variants: ['grid', 'cards', 'list'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Люди', 'People', 'list', { maxItems: 16, item: [f('name', 'Имя', 'Name', 'text', { max: 50 }), f('role', 'Роль', 'Role', 'text', { max: 60 }), f('photo', 'Фото', 'Photo', 'image')] })],
    defaults: (L) => ({ props: { heading: L('Our team', 'Наша команда'), items: [1, 2, 3, 4].map((n) => ({ name: L(\`Team member \${n}\`, \`Сотрудник \${n}\`), role: L('Role', 'Роль'), photo: { src: \`/assets/img/wb-portrait-\${n}.svg\`, alt: L(\`Portrait of team member \${n}\`, \`Портрет сотрудника \${n}\`), width: 400, height: 400 } })) }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'center' } }),
  },
  faq: {
    type: 'faq', label: { ru: 'Вопросы и ответы', en: 'FAQ' }, category: 'content', variants: ['accordion', 'two-column', 'grid'], columns: [1, 1],
    fields: [HEAD, INTRO, f('items', 'Вопросы', 'Questions', 'list', { maxItems: 20, item: [f('q', 'Вопрос', 'Question', 'text', { max: 140 }), f('a', 'Ответ', 'Answer', 'textarea', { max: 800 })] })],
    defaults: (L) => ({ props: { heading: L('Frequently asked questions', 'Частые вопросы'), items: [{ q: L('How do we start?', 'Как начать работу?'), a: L('Send a request — we reply within one business day.', 'Оставьте заявку — мы ответим в течение одного рабочего дня.') }, { q: L('Do you work internationally?', 'Работаете ли вы с другими странами?'), a: L('Yes, we work with clients worldwide.', 'Да, мы работаем с клиентами по всему миру.') }] }, style: { background: 'background', paddingY: 'lg', columns: 1, align: 'center' } }),
  },
  cta: {
    type: 'cta', label: { ru: 'Призыв к действию', en: 'Call to action' }, category: 'conversion', variants: ['banner', 'centered', 'card'], columns: [1, 1],
    fields: [HEAD, f('text', 'Текст', 'Text', 'textarea', { max: 220 }), linkF('cta', 'Кнопка', 'Button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button')],
    defaults: (L) => ({ props: { heading: L('Ready to talk?', 'Готовы обсудить?'), text: L('Tell us about your task — we will propose a solution.', 'Расскажите о задаче — мы предложим решение.'), cta: { label: L('Contact us', 'Связаться'), href: '/contact' } }, style: { background: 'primary', paddingY: 'lg', columns: 1, align: 'left' } }),
  },
  contact: {
    type: 'contact', label: { ru: 'Контакты и форма', en: 'Contact & form' }, category: 'conversion', variants: ['split', 'centered', 'cards'], columns: [1, 1],
    fields: [HEAD, INTRO, f('form', 'Форма', 'Form', 'form')],
    defaults: (L) => ({ props: { heading: L('Contact us', 'Свяжитесь с нами'), intro: L('Leave a request and we will get back to you within one business day.', 'Оставьте заявку, и мы ответим в течение одного рабочего дня.'), form: 'contact' }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }),
  },
  footer: {
    type: 'footer', label: { ru: 'Подвал', en: 'Footer' }, category: 'structure', variants: ['columns', 'minimal', 'statement'], columns: [1, 1], single: true, position: 'last',
    fields: [f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('columns', 'Колонки ссылок', 'Link columns', 'list', { maxItems: 3, item: [f('title', 'Заголовок', 'Title', 'text', { max: 30 }), f('links', 'Ссылки', 'Links', 'list', { maxItems: 8, item: [f('label', 'Текст', 'Label', 'text'), f('href', 'Адрес', 'URL', 'text')] })] }), f('legal', 'Юридическая строка', 'Legal line', 'text', { max: 140 })],
    defaults: (L) => ({ props: { text: L('Short description of the company.', 'Краткое описание компании.'), columns: [{ title: L('Company', 'Компания'), links: [{ label: L('About', 'О нас'), href: '/about' }, { label: L('Contact', 'Контакты'), href: '/contact' }] }] }, style: { background: 'dark', paddingY: 'md', columns: 1, align: 'left' } }),
  },
  quiz: {
    type: 'quiz', label: { ru: 'Квиз-калькулятор', en: 'Quiz calculator' }, category: 'conversion', variants: ['steps', 'split', 'wide'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('form', 'Форма заявки', 'Lead form', 'form'), f('basePrice', 'Базовая цена', 'Base price', 'number'), f('currency', 'Валюта', 'Currency', 'text', { max: 6 }),
      f('steps', 'Шаги', 'Steps', 'list', { maxItems: 8, item: [f('field', 'Поле формы', 'Form field', 'text', { pro: true }), f('question', 'Вопрос', 'Question', 'text', { max: 120 }), f('options', 'Варианты', 'Options', 'list', { maxItems: 8, item: [f('label', 'Вариант', 'Option', 'text', { max: 60 }), f('price', 'Надбавка к цене', 'Price add-on', 'number')] })] }),
      f('finalTitle', 'Заголовок последнего шага', 'Final step title', 'text', { max: 80 }), f('nextLabel', 'Кнопка «Далее»', '"Next" button', 'text', { max: 20 }), f('backLabel', 'Кнопка «Назад»', '"Back" button', 'text', { max: 20 })],
    defaults: (L) => ({ props: { heading: L('Get an estimate in 1 minute', 'Узнайте стоимость за 1 минуту'), form: 'quiz', basePrice: 0, currency: L('$', '₽'), finalTitle: L('Where should we send the estimate?', 'Куда отправить расчёт?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад'), steps: [] }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }),
  },
  curriculum: {
    type: 'curriculum', label: { ru: 'Программа курса', en: 'Curriculum' }, category: 'content', variants: ['accordion', 'timeline', 'grid'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('modules', 'Модули', 'Modules', 'list', { maxItems: 24, item: [f('title', 'Название модуля', 'Module title', 'text', { max: 90 }), f('duration', 'Длительность', 'Duration', 'text', { max: 40 }), f('lessons', 'Уроки (по строке)', 'Lessons (one per line)', 'textarea', { max: 1200 })] })],
    defaults: (L) => ({ props: { heading: L('Programme', 'Программа'), modules: [1, 2, 3].map((n) => ({ title: L(\`Module \${n}\`, \`Модуль \${n}\`), duration: L('2 weeks', '2 недели'), lessons: L('Lesson 1\\nLesson 2\\nPractice', 'Урок 1\\nУрок 2\\nПрактика') })) } }),
  },
  schedule: {
    type: 'schedule', label: { ru: 'Расписание', en: 'Schedule' }, category: 'data', variants: ['list', 'cards', 'timeline'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, linkF('booking', 'Ссылка на бронирование или заявку', 'Booking or request link'), f('allLabel', 'Кнопка «Все залы»', '"All halls" chip', 'text', { max: 20 }), f('days', 'Дни', 'Days', 'list', { maxItems: 10, item: [f('label', 'День', 'Day', 'text', { max: 60 }), f('sessions', 'Сессии', 'Sessions', 'list', { maxItems: 30, item: [f('time', 'Время', 'Time', 'text', { max: 20 }), f('title', 'Тема', 'Title', 'text', { max: 120 }), f('speaker', 'Спикер', 'Speaker', 'text', { max: 80 }), f('room', 'Зал', 'Hall', 'text', { max: 40 })] })] })],
    defaults: (L) => ({ props: { heading: L('Schedule', 'Расписание'), allLabel: L('All halls', 'Все залы'), days: [{ label: L('Day 1', 'День 1'), sessions: [{ time: L('10:00'), title: L('Opening keynote', 'Открытие'), speaker: L('Host', 'Ведущий'), room: L('Main hall', 'Главный зал') }] }] } }),
  },
  links: {
    type: 'links', label: { ru: 'Мультиссылка (Link-in-Bio)', en: 'Link in bio' }, category: 'intro', variants: ['stack', 'grid', 'card'], columns: [1, 1], single: true,
    fields: [f('avatar', 'Аватар', 'Avatar', 'image'), f('heading', 'Имя (H1)', 'Name (H1)', 'text', { max: 60 }), f('bio', 'О себе', 'Bio', 'textarea', { max: 200 }), f('items', 'Ссылки', 'Links', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('label', 'Текст', 'Label', 'text', { max: 40 }), f('href', 'Адрес', 'URL', 'text')] })],
    defaults: (L) => ({ props: { heading: L('Your name', 'Ваше имя'), bio: L('One line about what you do.', 'Одна строка о том, чем вы занимаетесь.'), avatar: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait', 'Портрет'), width: 400, height: 400 }, items: [] }, style: { background: 'primary', paddingY: 'xl', columns: 1, align: 'center' } }),
  },
  search: {
    type: 'search', label: { ru: 'Поиск и рубрики', en: 'Search & categories' }, category: 'data', variants: ['default', 'hero', 'sidebar'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('placeholder', 'Подсказка в поле', 'Placeholder', 'text', { max: 60 }), f('emptyText', 'Текст «Ничего не найдено»', '"Nothing found" text', 'text', { max: 80 })],
    defaults: (L) => ({ props: { heading: L('Search the knowledge base', 'Поиск по базе знаний'), collection: 'news', placeholder: L('Search articles…', 'Поиск статей…'), emptyText: L('Nothing found. Try another word.', 'Ничего не найдено. Попробуйте другое слово.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'center' } }),
  },
  process: {
    type: 'process', label: { ru: 'Этапы работы', en: 'Process / steps' }, category: 'content', variants: ['numbered', 'timeline', 'cards'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Этапы', 'Steps', 'list', { maxItems: 8, item: [f('title', 'Название этапа', 'Step title', 'text', { max: 60 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('duration', 'Срок', 'Duration', 'text', { max: 30 })] }), linkF('cta', 'Кнопка', 'Button')],
    defaults: (L) => ({ props: { eyebrow: L('How it works', 'Как мы работаем'), heading: L('From first call to result in four steps', 'От первого звонка до результата — четыре шага'), items: [
      { title: L('Brief', 'Бриф'), text: L('A short call to understand the task, constraints and deadline.', 'Короткий созвон: задача, ограничения и сроки.'), duration: L('Day 1', 'День 1') },
      { title: L('Proposal', 'Предложение'), text: L('A fixed scope, price and plan you can approve in writing.', 'Фиксированный объём, цена и план, которые вы согласуете письменно.'), duration: L('Days 2–3', 'Дни 2–3') },
      { title: L('Delivery', 'Работа'), text: L('Weekly check-ins and visible progress at every stage.', 'Еженедельные встречи и видимый прогресс на каждом этапе.'), duration: L('Weeks 1–4', 'Недели 1–4') },
      { title: L('Handover', 'Сдача'), text: L('Final review, documentation and support after launch.', 'Финальная проверка, документация и поддержка после запуска.'), duration: L('Week 5', 'Неделя 5') },
    ] }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'left' } }),
  },
  status: {
    type: 'status', label: { ru: 'Панель статуса (доступность и инциденты)', en: 'Status board (uptime & incidents)' }, category: 'data', variants: ['hero', 'panel', 'stacked'], columns: [1, 1], single: true,
    fields: [EYEBROW, f('heading', 'Заголовок (строка 1)', 'Heading (line 1)', 'text', { max: 80 }), f('heading2', 'Заголовок (строка 2, акцент; вариант «hero»)', 'Heading line 2 (accent; “hero”)', 'text', { max: 80 }), f('subheading', 'Подзаголовок', 'Subheading', 'textarea', { max: 240 }), INTRO,
      linkF('primaryCta', 'Основная кнопка', 'Primary button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button'),
      f('boardTitle', 'Название панели', 'Board title', 'text', { max: 40 }), f('demoLabel', 'Пометка данных', 'Data label', 'text', { max: 40 }),
      f('state', 'Общее состояние', 'Overall state', 'select', { options: ['operational', 'degraded', 'outage'] }), f('stateLabel', 'Подпись состояния', 'State label', 'text', { max: 60 }), f('stateText', 'Пояснение', 'State note', 'text', { max: 120 }),
      f('periodLabel', 'Подпись переключателя периода', 'Period switch label', 'text', { max: 30 }), f('threshold', 'Порог выделения столбца, %', 'Bar highlight threshold, %', 'number'), f('historyTitle', 'Заголовок истории', 'History title', 'text', { max: 40 }),
      f('periods', 'Периоды (2)', 'Periods (2)', 'list', { maxItems: 2, item: [f('label', 'Кнопка', 'Button', 'text', { max: 20 }), f('caption', 'Подпись', 'Caption', 'text', { max: 60 }), f('uptime', 'Доступность', 'Uptime', 'text', { max: 12 }), f('uptimeLabel', 'Подпись доступности', 'Uptime label', 'text', { max: 20 }), f('values', 'Значения по дням, % (через запятую)', 'Daily values, % (comma-separated)', 'textarea', { max: 800 }), f('from', 'Начало оси', 'Axis start', 'text', { max: 20 }), f('to', 'Конец оси', 'Axis end', 'text', { max: 20 }), f('summary', 'Сводка текстом', 'Text summary', 'text', { max: 200 })] }),
      f('services', 'Сервисы', 'Services', 'list', { maxItems: 4, item: [f('name', 'Сервис', 'Service', 'text', { max: 30 }), f('state', 'Состояние', 'State', 'select', { options: ['operational', 'degraded', 'outage'] }), f('stateText', 'Подпись состояния', 'State label', 'text', { max: 30 }), f('uptime', 'Доступность', 'Uptime', 'text', { max: 12 })] }),
      f('incidentsTitle', 'Заголовок хронологии', 'Timeline title', 'text', { max: 40 }), f('incidentsText', 'Подзаголовок хронологии', 'Timeline subtitle', 'text', { max: 80 }), f('filterLabel', 'Подпись фильтра', 'Filter label', 'text', { max: 30 }), f('allLabel', 'Кнопка «Все»', '“All” chip', 'text', { max: 20 }), f('emptyText', 'Пустое состояние', 'Empty state', 'text', { max: 120 }),
      f('incidents', 'Инциденты', 'Incidents', 'list', { maxItems: 12, item: [f('service', 'Сервис', 'Service', 'text', { max: 30 }), f('time', 'Дата и время UTC', 'Date and time UTC', 'text', { max: 30 }), f('stage', 'Этап', 'Stage', 'select', { options: ['detected', 'fixing', 'resolved'] }), f('stageText', 'Подпись этапа', 'Stage label', 'text', { max: 20 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), linkF('link', 'Ссылка', 'Link')] })],
    defaults: (L) => ({
      variant: 'panel',
      props: {
        heading: L('System status', 'Статус систем'), boardTitle: L('Status', 'Статус'), demoLabel: L('Demo data', 'Демо-данные'), state: 'operational', stateLabel: L('All systems operational', 'Все системы работают'), stateText: L('All monitored services are healthy.', 'Все сервисы в норме.'),
        historyTitle: L('Status history', 'История доступности'), threshold: 99.9,
        periods: [
          { label: L('7 days', '7 дней'), caption: L('Uptime over the last 7 days', 'Доступность за 7 дней'), uptime: L('100%'), uptimeLabel: L('Uptime', 'Доступность'), values: '100,100,100,100,100,100,100', from: L('Day 1', 'День 1'), to: L('Today', 'Сегодня'), summary: L('100% uptime over 7 days.', '100% доступности за 7 дней.') },
          { label: L('30 days', '30 дней'), caption: L('Uptime over the last 30 days', 'Доступность за 30 дней'), uptime: L('99.98%'), uptimeLabel: L('Uptime', 'Доступность'), values: Array.from({ length: 30 }, (_, i) => (i === 21 ? '99.72' : '100')).join(','), from: L('Day 1', 'День 1'), to: L('Today', 'Сегодня'), summary: L('99.98% uptime over 30 days; one day below 99.9%.', '99,98% доступности за 30 дней; один день ниже 99,9%.') },
        ],
        services: [{ name: L('API'), state: 'operational', stateText: L('Operational', 'Работает'), uptime: L('99.97%') }, { name: L('App', 'Приложение'), state: 'operational', stateText: L('Operational', 'Работает'), uptime: L('100%') }],
        incidentsTitle: L('Incident timeline', 'Хронология инцидентов'), allLabel: L('All', 'Все'), emptyText: L('No incidents for this service in the period.', 'Для этого сервиса инцидентов нет.'),
        incidents: [{ service: L('API'), time: L('Jan 1, 10:24 UTC'), stage: 'resolved', stageText: L('Resolved', 'Устранён'), text: L('Latency returned to normal.', 'Задержка вернулась к норме.') }],
      },
      style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left' },
    }),
  },
  selection: {
    type: 'selection', label: { ru: 'Карточки с выбором', en: 'Selectable cards' }, category: 'conversion',
    variants: ['single', 'multiple', 'compact'], columns: [1, 1],
    fields: [HEAD, INTRO, f('groupLabel', 'Первый фильтр', 'First filter', 'text'), f('attributeLabel', 'Второй фильтр', 'Second filter', 'text'),
      f('selectionKey', 'Общий ключ выбора', 'Shared selection key', 'text', { pro: true }), f('pickLabel', 'Кнопка выбора', 'Select button', 'text'), f('selectionTitle', 'Заголовок выбора', 'Selection heading', 'text'), linkF('action', 'Продолжить', 'Continue'),
      f('items', 'Карточки', 'Cards', 'list', { maxItems: 12, item: [
        f('key', 'Идентификатор (уникальный)', 'Unique identifier', 'text'), f('title', 'Название', 'Title', 'text'), f('spec', 'Характеристики', 'Specification', 'textarea'),
        f('group', 'Первая группа', 'First filter value', 'text'), f('attribute', 'Вторая группа', 'Second filter value', 'text'), f('image', 'Фотография', 'Photo', 'image'), linkF('detail', 'Подробнее', 'Details'),
      ] })],
    defaults: (L) => ({ variant: 'multiple', props: { heading: L('Explore options', 'Посмотрите варианты'), groupLabel: L('Type', 'Тип'), attributeLabel: L('Size', 'Размер'), pickLabel: L('Select', 'Выбрать'), selectionTitle: L('Your selection', 'Ваш выбор'), items: [] } }),
  },
  shop: {
    type: 'shop', label: { ru: 'Магазин: каталог, сборка комплекта, корзина', en: 'Shop: catalogue, set builder, cart' }, category: 'conversion', variants: ['builder', 'catalog', 'cart'], columns: [1, 1], single: true,
    fields: [EYEBROW, HEAD, INTRO,
      f('fabrics', 'Ткани', 'Fabrics', 'list', { maxItems: 4, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('colors', 'Цвета (через запятую)', 'Colours (comma-separated)', 'text', { max: 160 }), f('sheetPrice', 'Цена простыни', 'Sheet price', 'number'), f('duvetPrice', 'Цена пододеяльника', 'Duvet cover price', 'number'), f('pillowPrice', 'Цена наволочки', 'Pillowcase price', 'number')] }),
      f('sizes', 'Размеры кровати', 'Bed sizes', 'list', { maxItems: 6, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('mattress', 'Матрас, см', 'Mattress, cm', 'text', { max: 30 }), f('sheet', 'Простыня, см', 'Sheet, cm', 'text', { max: 30 }), f('duvet', 'Пододеяльник, см', 'Duvet cover, cm', 'text', { max: 30 }), f('pillow', 'Наволочка, см', 'Pillowcase, cm', 'text', { max: 30 }), f('factor', 'Коэффициент цены', 'Price factor', 'number')] }),
      f('items', 'Изделия комплекта', 'Set items', 'list', { maxItems: 3, item: [f('key', 'Ключ (sheet / duvet / pillow)', 'Key (sheet / duvet / pillow)', 'select', { options: ['sheet', 'duvet', 'pillow'] }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('qty', 'Кол-во по умолчанию', 'Default quantity', 'number'), f('max', 'Максимум', 'Maximum', 'number')] }),
      f('rules', 'Недоступные сочетания', 'Unavailable combinations', 'list', { maxItems: 12, item: [f('fabric', 'Ткань (ключ)', 'Fabric (key)', 'text', { max: 20 }), f('size', 'Размер (ключ)', 'Size (key)', 'text', { max: 20 }), f('item', 'Изделие (ключ, пусто — любое)', 'Item (key, empty = any)', 'text', { max: 20 }), f('reason', 'Пояснение', 'Explanation', 'text', { max: 160 })] }),
      f('step1Label', 'Шаг 1', 'Step 1', 'text', { max: 40 }), f('step2Label', 'Шаг 2', 'Step 2', 'text', { max: 40 }), f('step3Label', 'Шаг 3', 'Step 3', 'text', { max: 40 }), f('colorLabel', 'Подпись цветов', 'Colour label', 'text', { max: 30 }),
      f('guideText', 'Подсказка о размерах', 'Size hint', 'text', { max: 160 }), linkF('guideLink', 'Ссылка на гид', 'Guide link'), f('summaryTitle', 'Заголовок итога', 'Summary title', 'text', { max: 40 }), f('pickText', 'Текст до выбора', 'Text before choice', 'text', { max: 160 }), f('noItemsText', 'Нет изделий', 'No items', 'text', { max: 120 }),
      f('addLabel', 'Кнопка «В корзину»', 'Add button', 'text', { max: 40 }), f('updateLabel', 'Кнопка «Обновить»', 'Update button', 'text', { max: 40 }), f('addedText', 'Сообщение о добавлении', 'Added message', 'text', { max: 120 }), f('totalLabel', 'Подпись суммы', 'Total label', 'text', { max: 40 }), f('currency', 'Валюта', 'Currency', 'text', { max: 6 }), f('demoNote', 'Пометка о демо-ценах', 'Demo price note', 'text', { max: 200 }), f('cartHref', 'Адрес корзины', 'Cart URL', 'text', { max: 60 }),
      f('fabricLabel', 'Фильтр: ткань', 'Filter: fabric', 'text', { max: 30 }), f('typeLabel', 'Фильтр: тип', 'Filter: type', 'text', { max: 30 }), f('allLabel', 'Кнопка «Все»', '“All” chip', 'text', { max: 20 }), f('emptyText', 'Пустое состояние', 'Empty state', 'text', { max: 160 }),
      f('types', 'Типы изделий (каталог)', 'Item types (catalogue)', 'list', { maxItems: 4, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 })] }),
      f('products', 'Товары (каталог)', 'Products (catalogue)', 'list', { maxItems: 16, item: [f('name', 'Название', 'Name', 'text', { max: 60 }), f('fabric', 'Ткань (ключ)', 'Fabric (key)', 'text', { max: 20 }), f('type', 'Тип (ключ)', 'Type (key)', 'text', { max: 20 }), f('price', 'Цена', 'Price', 'text', { max: 40 }), f('image', 'Фото', 'Photo', 'image'), linkF('link', 'Ссылка', 'Link')] }),
      f('editLabel', 'Корзина: «Изменить»', 'Cart: “Edit”', 'text', { max: 30 }), f('removeLabel', 'Корзина: «Удалить»', 'Cart: “Remove”', 'text', { max: 30 }), f('qtyLabel', 'Корзина: «шт.»', 'Cart: “pcs”', 'text', { max: 10 }), linkF('orderLink', 'Корзина: кнопка заявки', 'Cart: order button'), linkF('backLink', 'Корзина: вторая кнопка', 'Cart: second button'), f('builderHref', 'Адрес сборки', 'Builder URL', 'text', { max: 60 })],
    defaults: (L) => ({
      variant: 'builder',
      props: {
        heading: L('Build your set', 'Соберите комплект'), step1Label: L('Bed size', 'Размер кровати'), step2Label: L('Fabric and colour', 'Ткань и цвет'), step3Label: L('What goes in the set', 'Состав комплекта'),
        fabrics: [{ key: 'cotton', label: L('Cotton', 'Хлопок'), colors: L('White, Grey', 'Белый, Серый'), sheetPrice: 40, duvetPrice: 80, pillowPrice: 15 }],
        sizes: [{ key: 'double', label: L('Double', 'Двуспальный'), mattress: L('160 × 200 cm', '160 × 200 см'), sheet: L('160 × 200 × 30 cm', '160 × 200 × 30 см'), duvet: L('200 × 220 cm', '200 × 220 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 1 }],
        items: [{ key: 'sheet', label: L('Fitted sheet', 'Простыня на резинке'), qty: 1, max: 2 }, { key: 'duvet', label: L('Duvet cover', 'Пододеяльник'), qty: 1, max: 2 }, { key: 'pillow', label: L('Pillowcases', 'Наволочки'), qty: 2, max: 4 }],
        rules: [], summaryTitle: L('Your set', 'Ваш комплект'), pickText: L('Choose a size, fabric and colour — the list and total update here.', 'Выберите размер, ткань и цвет — перечень и сумма обновятся здесь.'), noItemsText: L('Add at least one item.', 'Добавьте хотя бы одно изделие.'),
        addLabel: L('Add set to cart', 'Добавить комплект в корзину'), updateLabel: L('Update set in cart', 'Обновить комплект в корзине'), addedText: L('Set saved in the cart.', 'Комплект сохранён в корзине.'), totalLabel: L('Demo total', 'Демо-сумма'), currency: L('€'), demoNote: L('Demo prices; delivery is quoted separately.', 'Демо-цены; доставка рассчитывается отдельно.'), cartHref: '/cart',
        emptyText: L('Nothing here yet.', 'Пока пусто.'), allLabel: L('All', 'Все'), editLabel: L('Edit', 'Изменить'), removeLabel: L('Remove', 'Удалить'),
      },
      style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left' },
    }),
  },
  columns: {
    type: 'columns', label: { ru: 'Колонки с блоками', en: 'Columns & blocks' }, category: 'content', variants: ['equal', 'wide-left', 'wide-right', 'freeform'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('cols', 'Колонки и блоки', 'Columns & blocks', 'blocks')],
    defaults: (L) => ({ variant: 'equal', props: { cols: [
      { blocks: [
        { kind: 'heading', text: L('A heading for this column', 'Заголовок колонки') },
        { kind: 'text', text: L('Write a short paragraph. Add, move or remove blocks in the inspector.', 'Короткий абзац. Добавляйте, переносите и удаляйте блоки в панели свойств.') },
        { kind: 'button', link: { label: L('Get in touch', 'Связаться'), href: '#contact' } },
      ] },
      { blocks: [
        { kind: 'image', image: IMG(4, L('Illustration', 'Иллюстрация')) },
        { kind: 'list', text: L('First point\\nSecond point\\nThird point', 'Первый пункт\\nВторой пункт\\nТретий пункт') },
      ] },
    ] }, style: { background: 'background', paddingY: 'lg', columns: 2, align: 'left' } }),
  },
};

export const SECTION_TYPES = Object.keys(SECTIONS) as SectionType[];

/** Build an LText factory for a site's locales from en/ru seeds (other locales get the English text). */
export function lFactory(locales: string[]) {
  return (en: string, ru?: string): LText => Object.fromEntries(locales.map((l) => [l, l === 'ru' ? (ru ?? en) : en]));
}

export function createSection(type: SectionType, locales: string[], overrides: Partial<Section> = {}): Section {
  const meta = SECTIONS[type];
  const d = meta.defaults(lFactory(locales));
  const base: Section = {
    id: uid('sec'),
    type,
    variant: d.variant ?? meta.variants[0] ?? 'default',
    props: d.props,
    style: d.style ?? { background: 'background', paddingY: 'lg', columns: Math.min(3, meta.columns[1]), align: 'left' },
    attrs: { className: '', data: {} },
    hidden: false,
  };
  const props: Record<string, unknown> = { ...base.props, ...(overrides.props ?? {}) };
  for (const k of Object.keys(props)) if (props[k] === undefined) delete props[k];
  return withDemo({ ...base, ...overrides, props, style: { ...base.style, ...(overrides.style ?? {}) } });
}
`,er=`import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, cardCls, icon, image, mutedCls, sectionIntro, shell } from './kit';

export function selection(section: Section, ctx: RenderCtx): VNode {
  const { props } = section;
  const rows = asArr(props.items);
  const action = asLink(props.action);
  const locale = ctx.locale === 'ru';
  const describe = (row: Record<string, unknown>, key: string) => ctx.str(asL(row[key]));
  const options = (key: string) => [...new Set(rows.map((row) => describe(row, key)).filter(Boolean))];
  const filter = (key: string, labelKey: string) => {
    const values = options(key);
    if (values.length < 2) return null;
    return h('label', { class: 'flex min-w-0 flex-col gap-2 text-sm font-semibold' },
      ctx.text(section, labelKey, asL(props[labelKey])),
      h('select', { 'data-wb-selection-filter': key, class: 'min-h-11 rounded-(--wb-radius) border border-current/25 bg-background px-3 text-text' },
        h('option', { value: '' }, locale ? 'Все' : 'All'),
        values.map((value) => h('option', { value }, value))));
  };
  const compact = section.variant === 'compact';
  const limit = section.variant === 'multiple' ? 3 : 1;
  const storageId = typeof props.selectionKey === 'string' && props.selectionKey ? props.selectionKey : section.id;
  return shell(section, ctx, [
    sectionIntro(section, ctx, { eyebrow: true }),
    h('div', { 'data-wb-selection': \`\${ctx.site.id}:\${storageId}\`, 'data-limit': limit, 'data-empty': locale ? 'Пока ничего не выбрано.' : 'Nothing selected yet.', 'data-max': locale ? 'Можно выбрать до трёх позиций.' : 'Choose up to three items.' },
      h('div', { class: 'mb-6 grid gap-3 sm:grid-cols-2' }, filter('group', 'groupLabel'), filter('attribute', 'attributeLabel')),
      h('p', { 'data-wb-selection-no-results': true, hidden: true, class: mutedCls(section) }, locale ? 'Ничего не найдено.' : 'No matching items.'),
      h('ul', { class: compact ? 'grid max-w-3xl gap-3' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' }, rows.map((row, i) => {
        const title = describe(row, 'title');
        const spec = describe(row, 'spec');
        const label = ctx.str(asL(props.pickLabel));
        const detail = asLink(row.detail);
        return h('li', { class: 'min-w-0', 'data-wb-selection-item': true, 'data-group': describe(row, 'group'), 'data-attribute': describe(row, 'attribute') },
          h('div', { class: cx(cardCls(section), 'h-full overflow-hidden !p-0') },
            image(ctx, section, asImg(row.image), \`items.\${i}.image\`, 'aspect-[4/3] w-full object-cover', '(min-width: 1024px) 33vw, 100vw'),
            h('div', { class: 'space-y-2 p-5' },
              h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(section, \`items.\${i}.title\`) }, title),
              h('p', { class: mutedCls(section), ...ctx.field(section, \`items.\${i}.spec\`) }, spec),
              h('button', { type: 'button', class: 'inline-flex min-h-11 items-center gap-2 rounded-(--wb-radius) bg-primary px-4 text-sm font-semibold text-on-primary aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2', 'aria-label': \`\${label}: \${title}\`, 'aria-pressed': 'false', 'data-wb-selection-pick': String(row.key || i), 'data-title': title, 'data-spec': spec }, icon('check', 'h-4 w-4'), label),
              detail ? h('a', { href: ctx.href(detail.href), class: 'ml-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline' }, ctx.str(detail.label)) : null)));
      })),
      h('div', { class: 'mt-8 rounded-(--wb-radius) bg-background p-5 text-text ring-1 ring-black/10' },
        h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(section, 'selectionTitle') }, ctx.text(section, 'selectionTitle', asL(props.selectionTitle))),
        h('ul', { class: 'mt-2 grid gap-3 sm:grid-cols-3', 'data-wb-selection-summary': true }),
        h('p', { class: 'mt-2 text-sm text-muted', role: 'status', 'data-wb-selection-status': true }, locale ? 'Пока ничего не выбрано.' : 'Nothing selected yet.'),
        action ? h('a', { href: ctx.href(action.href), class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline', 'data-wb-selection-action': true, ...ctx.field(section, 'action.label') }, ctx.str(action.label)) : null)),
  ]);
}
`,tr=`/**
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
  return JSON.stringify(data).replace(/</g, '\\\\u003c').replace(/>/g, '\\\\u003e').replace(/&/g, '\\\\u0026');
}

const itemTitle = (s: Section, ctx: RenderCtx, path: string, v: unknown, cls: string, tag = 'h3') =>
  h(tag, { class: cls, ...ctx.field(s, path) }, ctx.text(s, path, asL(v)));
const itemText = (s: Section, ctx: RenderCtx, path: string, v: unknown, cls: string) =>
  has(ctx, v) ? h('p', { class: cls, ...ctx.field(s, path) }, ctx.text(s, path, asL(v))) : null;

// ---------------------------------------------------------------- logos

const logoItem = (s: Section, ctx: RenderCtx, it: Record<string, unknown>, i: number, imgCls: string) => {
  const img = asImg(it.image);
  return img
    ? image(ctx, s, img, \`items.\${i}.image\`, imgCls, '160px')
    : h('span', ctx.field(s, \`items.\${i}.name\`), ctx.text(s, \`items.\${i}.name\`, asL(it.name)));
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
            itemTitle(s, ctx, \`items.\${i}.title\`, it.title, 'font-heading text-lg font-semibold'),
            itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-2 leading-relaxed', mutedCls(s))))))));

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
            itemTitle(s, ctx, \`items.\${i}.title\`, it.title, cx('font-heading font-semibold', lead ? 'text-2xl sm:text-3xl' : 'text-lg')),
            itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-2 leading-relaxed', lead ? 'opacity-80' : mutedCls(s)))));
      })),
  ]);

// ---------------------------------------------------------------- stats

const statsCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('dl', { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: cx(cardCls(s), 'flex flex-col-reverse justify-between gap-6 p-8') },
          h('dt', { class: cx('text-sm leading-snug', mutedCls(s)), ...ctx.field(s, \`items.\${i}.label\`) }, ctx.text(s, \`items.\${i}.label\`, asL(it.label))),
          h('dd', { class: 'font-heading text-5xl font-bold tracking-tight text-primary', ...ctx.field(s, \`items.\${i}.value\`) }, ctx.text(s, \`items.\${i}.value\`, asL(it.value)))))),
  ]);

const statsBand: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro({ ...s, style: { ...s.style, align: 'center' } }, ctx),
    h('dl', { class: cx('grid grid-cols-2 gap-y-10 text-center lg:flex lg:justify-between lg:divide-x', isDarkBg(s) ? 'lg:divide-white/20' : 'lg:divide-black/10') },
      asArr(s.props.items).map((it, i) =>
        h('div', { class: 'flex flex-1 flex-col-reverse gap-2 px-4' },
          h('dt', { class: cx('text-sm font-medium uppercase tracking-wider', mutedCls(s)), ...ctx.field(s, \`items.\${i}.label\`) }, ctx.text(s, \`items.\${i}.label\`, asL(it.label))),
          h('dd', { class: 'font-heading text-5xl font-bold tracking-tight sm:text-6xl', ...ctx.field(s, \`items.\${i}.value\`) }, ctx.text(s, \`items.\${i}.value\`, asL(it.value)))))),
  ]);

// ---------------------------------------------------------------- about

const aboutEditorial: Renderer = (s, ctx) => {
  const img = asImg(s.props.image);
  const video = ctx.str(asL(s.props.video));
  const playable = /^\\/assets\\/[\\w/-]+\\.webm$/i.test(video);
  return shell(s, ctx, [
    h('div', { class: 'mx-auto max-w-4xl text-center' },
      para(s, ctx, 'eyebrow', EYEBROW_CLS),
      heading(s, ctx, 'heading', { className: 'sm:text-5xl' })),
    playable ? h('video', {
      class: 'mx-auto mt-10 w-full max-w-3xl rounded-(--wb-radius)', src: ctx.asset(video),
      poster: img ? ctx.asset(img.src) : undefined, controls: true, playsinline: true, preload: 'metadata',
      'aria-label': ctx.str(asL(s.props.heading)),
    }) : img ? h('div', { class: 'mt-12' }, image(ctx, s, img, 'image', 'aspect-[21/9] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1280px) 1200px, 100vw')) : null,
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
          itemTitle(s, ctx, \`items.\${i}.title\`, it.title, 'font-heading text-2xl font-semibold tracking-tight'),
          itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('leading-relaxed', mutedCls(s))),
          link && ctx.str(link.label) ? h('a', { class: 'inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, \`items.\${i}.link.label\`, link.label), ' →') : h('span', { 'aria-hidden': 'true' }));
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
          lead && img ? image(ctx, s, img, \`items.\${i}.image\`, 'mb-6 aspect-[16/9] h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 66vw, 100vw') : h('div', { class: 'mb-4 text-primary' }, icon(it.icon, 'h-7 w-7')),
          itemTitle(s, ctx, \`items.\${i}.title\`, it.title, cx('font-heading font-semibold', lead ? 'text-3xl' : 'text-xl')),
          itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-2 flex-1 leading-relaxed', mutedCls(s))),
          link && ctx.str(link.label) ? h('a', { class: 'mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: ctx.href(link.href) }, ctx.text(s, \`items.\${i}.link.label\`, link.label), ' →') : null);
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
            image(ctx, s, asImg(it.image), \`items.\${i}.image\`, cx('h-auto w-full rounded-(--wb-radius) object-cover', i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-[4/3]' : 'aspect-square'), '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'),
            itemText(s, ctx, \`items.\${i}.caption\`, it.caption, cx('mt-2 text-sm', mutedCls(s))))))),
  ]);

const galleryFeature: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'grid grid-cols-2 gap-4 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(i === 0 && 'col-span-2 row-span-2') },
          h('figure', { class: 'relative h-full' },
            image(ctx, s, asImg(it.image), \`items.\${i}.image\`, cx('h-full w-full rounded-(--wb-radius) object-cover', i === 0 ? 'aspect-square' : 'aspect-[4/3]'), i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'),
            has(ctx, it.caption) ? h('figcaption', { class: 'absolute bottom-3 left-3 rounded-(--wb-radius) bg-black/60 px-3 py-1 text-xs font-medium text-white', ...ctx.field(s, \`items.\${i}.caption\`) }, ctx.text(s, \`items.\${i}.caption\`, asL(it.caption))) : null)))),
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
    col ? list(col, limit) : h('p', { class: mutedCls(s) }, \`Collection "\${colId}" not found\`),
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
    h('blockquote', { class: quoteCls, ...ctx.field(s, \`items.\${i}.quote\`) }, '“', ctx.text(s, \`items.\${i}.quote\`, asL(it.quote)), '”'),
    h('figcaption', { class: 'mt-5 text-sm' },
      h('span', { class: 'font-semibold', ...ctx.field(s, \`items.\${i}.author\`) }, ctx.text(s, \`items.\${i}.author\`, asL(it.author))),
      has(ctx, it.role) ? h('span', { class: cx('block', mutedCls(s)), ...ctx.field(s, \`items.\${i}.role\`) }, ctx.text(s, \`items.\${i}.role\`, asL(it.role))) : null));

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

const planLines = (ctx: RenderCtx, it: Record<string, unknown>) => ctx.str(asL(it.features)).split('\\n').map((l) => l.trim()).filter(Boolean);
const planCta = (s: Section, ctx: RenderCtx, it: Record<string, unknown>, i: number, extra = '') => {
  const link = asLink(it.cta);
  if (!link || !ctx.str(link.label)) return null;
  return h('a', { class: cx('inline-flex min-h-11 items-center justify-center rounded-(--wb-radius) px-5 py-3 font-semibold', it.featured === true ? 'bg-primary text-on-primary' : 'text-primary ring-1 ring-primary', extra), href: ctx.href(link.href) }, ctx.text(s, \`items.\${i}.cta.label\`, link.label));
};

/** Comparison table: plans as columns, the union of feature lines as rows. Scrolls sideways on phones. */
const pricingTable: Renderer = (s, ctx) => {
  const items = asArr(s.props.items);
  const rows = [...new Set(items.flatMap((it) => planLines(ctx, it)))];
  const sets = items.map((it) => new Set(planLines(ctx, it)));
  return shell(s, ctx, [
    sectionIntro(s, ctx),
    // \`relative\` keeps the absolutely positioned sr-only labels inside the scroll box (no page overflow on phones).
    h('div', { class: 'relative overflow-x-auto' },
      h('table', { class: 'w-full min-w-[40rem] border-collapse text-left text-sm' },
        h('thead', null,
          h('tr', null,
            h('td', { class: 'w-1/3' }),
            items.map((it, i) =>
              h('th', { scope: 'col', class: cx('px-4 pb-6 align-bottom', it.featured === true && 'rounded-t-(--wb-radius) bg-primary/5') },
                h('span', { class: 'block font-heading text-lg font-semibold', ...ctx.field(s, \`items.\${i}.name\`) }, ctx.text(s, \`items.\${i}.name\`, asL(it.name))),
                h('span', { class: 'mt-2 block' },
                  h('span', { class: 'font-heading text-3xl font-bold', ...ctx.field(s, \`items.\${i}.price\`) }, ctx.text(s, \`items.\${i}.price\`, asL(it.price))),
                  has(ctx, it.period) ? h('span', { class: cx('ml-1 text-sm font-normal', mutedCls(s)) }, ctx.text(s, \`items.\${i}.period\`, asL(it.period))) : null))))),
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
            h('h3', { class: 'font-heading text-xl font-semibold', ...ctx.field(s, \`items.\${i}.name\`) }, ctx.text(s, \`items.\${i}.name\`, asL(it.name))),
            h('ul', { class: cx('mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm', mutedCls(s)) }, planLines(ctx, it).map((l) => h('li', { class: 'flex items-center gap-1.5' }, h('span', { class: 'text-primary' }, icon('check', 'h-4 w-4')), l)))),
          h('div', { class: 'flex flex-col gap-3 md:items-end' },
            h('p', { class: 'flex items-baseline gap-1' },
              h('span', { class: 'font-heading text-3xl font-bold', ...ctx.field(s, \`items.\${i}.price\`) }, ctx.text(s, \`items.\${i}.price\`, asL(it.price))),
              has(ctx, it.period) ? h('span', { class: cx('text-sm', mutedCls(s)) }, ctx.text(s, \`items.\${i}.period\`, asL(it.period))) : null),
            planCta(s, ctx, it, i))))),
  ]);

// ---------------------------------------------------------------- team

const teamCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx),
    h('ul', { class: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'overflow-hidden p-0') },
          image(ctx, s, asImg(it.photo), \`items.\${i}.photo\`, 'aspect-[4/5] h-auto w-full object-cover', '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'),
          h('div', { class: 'p-5' },
            itemTitle(s, ctx, \`items.\${i}.name\`, it.name, 'font-heading text-lg font-semibold'),
            h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, \`items.\${i}.role\`) }, ctx.text(s, \`items.\${i}.role\`, asL(it.role))))))),
  ]);

const teamList: Renderer = (s, ctx) =>
  shell(s, ctx,
    h('div', { class: 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]' },
      sectionIntro({ ...s, style: { ...s.style, align: 'left' } }, ctx),
      h('ul', { class: cx('grid grid-cols-1 border-t sm:grid-cols-2 sm:gap-x-10', line(s)) },
        asArr(s.props.items).map((it, i) =>
          h('li', { class: cx('flex items-center gap-4 border-b py-5', line(s)) },
            image(ctx, s, asImg(it.photo), \`items.\${i}.photo\`, 'aspect-square h-14 w-14 shrink-0 rounded-full object-cover', '56px'),
            h('div', null,
              itemTitle(s, ctx, \`items.\${i}.name\`, it.name, 'font-semibold'),
              h('p', { class: cx('text-sm', mutedCls(s)), ...ctx.field(s, \`items.\${i}.role\`) }, ctx.text(s, \`items.\${i}.role\`, asL(it.role)))))))));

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
              h('span', ctx.field(s, \`items.\${i}.q\`), ctx.text(s, \`items.\${i}.q\`, asL(it.q))),
              h('span', { class: 'transition group-open:rotate-45', 'aria-hidden': 'true' }, '+')),
            h('p', { class: cx('mt-3 max-w-2xl leading-relaxed', mutedCls(s)), ...ctx.field(s, \`items.\${i}.a\`) }, ctx.text(s, \`items.\${i}.a\`, asL(it.a))))))),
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
          h('dt', { class: 'font-heading text-lg font-semibold', ...ctx.field(s, \`items.\${i}.q\`) }, ctx.text(s, \`items.\${i}.q\`, asL(it.q))),
          h('dd', { class: cx('mt-2 leading-relaxed', mutedCls(s)), ...ctx.field(s, \`items.\${i}.a\`) }, ctx.text(s, \`items.\${i}.a\`, asL(it.a)))))),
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
          itemTitle(s, ctx, \`items.\${i}.title\`, it.title, 'mt-3 font-heading text-xl font-semibold'),
          itemText(s, ctx, \`items.\${i}.duration\`, it.duration, cx('mt-1 text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
          itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-3 leading-relaxed', mutedCls(s)))))),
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
            itemText(s, ctx, \`items.\${i}.duration\`, it.duration, cx('text-xs font-semibold uppercase tracking-wider', mutedCls(s))),
            itemTitle(s, ctx, \`items.\${i}.title\`, it.title, 'mt-1 font-heading text-xl font-semibold'),
            itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-2 leading-relaxed', mutedCls(s))))))));

const processCards: Renderer = (s, ctx) =>
  shell(s, ctx, [
    sectionIntro(s, ctx, { eyebrow: true }),
    h('ol', { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4' },
      asArr(s.props.items).map((it, i) =>
        h('li', { class: cx(cardCls(s), 'relative overflow-hidden') },
          stepNo(i, cx('absolute -right-2 -top-4 text-8xl opacity-10')),
          h('span', { class: cx('inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold', isDarkBg(s) ? 'bg-white/15' : 'bg-primary text-on-primary'), 'aria-hidden': 'true' }, String(i + 1)),
          itemTitle(s, ctx, \`items.\${i}.title\`, it.title, 'mt-5 font-heading text-lg font-semibold'),
          itemText(s, ctx, \`items.\${i}.text\`, it.text, cx('mt-2 text-sm leading-relaxed', mutedCls(s))),
          itemText(s, ctx, \`items.\${i}.duration\`, it.duration, 'mt-4 text-xs font-semibold uppercase tracking-wider text-primary')))),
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
`,nr=`/** Design tokens: theme presets, font stacks, CSS variables and WCAG contrast maths. */
import type { ColorTokens, FontId, Theme } from './schema';

export const FONT_STACKS: Record<FontId, string> = {
  'system-sans': "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  'system-serif': "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",
  humanist: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', source-sans-pro, sans-serif",
  geometric: "Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif",
  mono: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
};

export const RADIUS: Record<Theme['radius'], string> = { none: '0px', sm: '4px', md: '10px', lg: '18px', full: '9999px' };

/** Section vertical padding (rem) per density. */
export const SPACING: Record<Theme['spacing'], Record<'none' | 'sm' | 'md' | 'lg' | 'xl', number>> = {
  compact: { none: 0, sm: 1.5, md: 2.5, lg: 3.5, xl: 5 },
  comfortable: { none: 0, sm: 2, md: 3.5, lg: 5, xl: 7 },
  spacious: { none: 0, sm: 2.5, md: 4.5, lg: 6.5, xl: 9 },
};

export interface ThemePreset { id: string; label: string; theme: Theme }

const preset = (id: string, label: string, colors: ColorTokens, extra: Partial<Theme> = {}): ThemePreset => ({
  id,
  label,
  theme: { preset: id, colors, fonts: { heading: 'system-sans', body: 'system-sans' }, radius: 'md', spacing: 'comfortable', container: 1200, ...extra },
});

export const THEME_PRESETS: ThemePreset[] = [
  preset('emerald', 'Emerald', { primary: '#2E7D4F', secondary: '#1F5C3A', accent: '#E0B040', background: '#FFFFFF', surface: '#F3F7F4', text: '#13201A', muted: '#4B5B52' }),
  preset('harbor', 'Harbor Industrial', { primary: '#1D4E89', secondary: '#0F2E52', accent: '#E8A33D', background: '#FFFFFF', surface: '#F2F5F9', text: '#0E1A2B', muted: '#4A5668' }, { radius: 'sm' }),
  preset('indigo', 'Indigo SaaS', { primary: '#4F46E5', secondary: '#7C3AED', accent: '#DB2777', background: '#FFFFFF', surface: '#F5F6FF', text: '#111827', muted: '#4B5563' }, { fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'lg' }),
  preset('graphite', 'Graphite', { primary: '#111827', secondary: '#374151', accent: '#F59E0B', background: '#FFFFFF', surface: '#F3F4F6', text: '#111827', muted: '#4B5563' }, { radius: 'sm' }),
  preset('terracotta', 'Terracotta', { primary: '#B4442A', secondary: '#7A2E1F', accent: '#E9B44C', background: '#FFFBF6', surface: '#F6EDE3', text: '#2A1B14', muted: '#6B5246' }, { fonts: { heading: 'system-serif', body: 'humanist' } }),
  preset('ocean', 'Ocean Clinic', { primary: '#0E6BA8', secondary: '#0A4D7A', accent: '#2BB3A3', background: '#FFFFFF', surface: '#EEF6FB', text: '#0B1F2E', muted: '#4A6070' }, { radius: 'lg', spacing: 'spacious' }),
  preset('sand', 'Sand Estate', { primary: '#3F3A34', secondary: '#7C6A55', accent: '#C9A227', background: '#FCFAF7', surface: '#F1ECE4', text: '#1F1B16', muted: '#5F574D' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', container: 1280 }),
  preset('midnight', 'Midnight', { primary: '#7C9CFF', secondary: '#A78BFA', accent: '#34D399', background: '#0B1020', surface: '#141B2F', text: '#E8ECF7', muted: '#A3ADC6' }, { fonts: { heading: 'geometric', body: 'system-sans' } }),
  preset('coral', 'Coral Shop', { primary: '#C2410C', secondary: '#1F2937', accent: '#0CA678', background: '#FFFFFF', surface: '#FFF4EE', text: '#1A1A1A', muted: '#525252' }, { radius: 'lg' }),
  preset('carbon', 'Carbon Developer', { primary: '#C6F432', secondary: '#7DD3FC', accent: '#F9A8D4', background: '#0A0A0B', surface: '#16161A', text: '#F4F4F5', muted: '#A1A1AA' }, { fonts: { heading: 'mono', body: 'system-sans' }, radius: 'sm' }),
  preset('paper', 'Paper Editorial', { primary: '#1C1A17', secondary: '#7A3324', accent: '#9A4422', background: '#FAF7F0', surface: '#F0EADF', text: '#1C1A17', muted: '#5A5348' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', container: 1280 }),
  preset('sage', 'Sage Care', { primary: '#35604D', secondary: '#203F33', accent: '#A24E22', background: '#FFFFFF', surface: '#F0F5F1', text: '#16231D', muted: '#4A5A52' }, { fonts: { heading: 'humanist', body: 'humanist' }, radius: 'lg' }),
  preset('plum', 'Plum Analytics', { primary: '#6B2A55', secondary: '#3A1730', accent: '#A8501C', background: '#FFFCFA', surface: '#F7EEF2', text: '#22121C', muted: '#62505B' }, { fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md' }),
  preset('velvet', 'Velvet Luxe', { primary: '#D2B07A', secondary: '#8C6A43', accent: '#E8D5B5', background: '#14110F', surface: '#1F1A17', text: '#F3EDE4', muted: '#B8AD9E' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', spacing: 'spacious', container: 1280 }),
  preset('signal', 'Signal Swiss', { primary: '#D42A20', secondary: '#111111', accent: '#0047CC', background: '#FFFFFF', surface: '#F3F3F1', text: '#111111', muted: '#4F4F4F' }, { radius: 'none', container: 1320 }),
];

export function presetTheme(id: string): Theme {
  const p = THEME_PRESETS.find((x) => x.id === id) ?? THEME_PRESETS[0]!;
  return structuredClone(p.theme);
}

// ---------- colour maths (WCAG 2.2) ----------

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return \`#\${c(r)}\${c(g)}\${c(b)}\`.toUpperCase();
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Darken (amount<0) or lighten (amount>0) a colour towards black/white. */
export function shade(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}

/** Smallest shift of \`fg\` that reaches \`ratio\` against \`bg\` (keeps hue). */
export function ensureContrast(fg: string, bg: string, ratio = 4.5): string {
  if (contrast(fg, bg) >= ratio) return fg.toUpperCase();
  const darker = luminance(bg) > 0.4;
  for (let i = 1; i <= 20; i++) {
    const c = shade(fg, (darker ? -1 : 1) * i * 0.05);
    if (contrast(c, bg) >= ratio) return c;
  }
  return darker ? '#000000' : '#FFFFFF';
}

/** Readable text colour on a solid background. */
export function onColor(bg: string): string {
  return contrast('#FFFFFF', bg) >= contrast('#111111', bg) ? '#FFFFFF' : '#111111';
}

/** CSS custom properties consumed by the Tailwind theme (\`bg-primary\`, \`text-muted\` …). */
export function themeCssVars(theme: Theme): Record<string, string> {
  const c = theme.colors;
  return {
    '--wb-primary': c.primary,
    '--wb-on-primary': onColor(c.primary),
    '--wb-secondary': c.secondary,
    '--wb-on-secondary': onColor(c.secondary),
    '--wb-accent': c.accent,
    '--wb-on-accent': onColor(c.accent),
    '--wb-background': c.background,
    '--wb-surface': c.surface,
    '--wb-text': c.text,
    '--wb-muted': c.muted,
    '--wb-dark': luminance(c.background) > 0.5 ? '#0B0F19' : shade(c.background, 0.08),
    '--wb-on-dark': '#F5F7FB',
    '--wb-radius': RADIUS[theme.radius],
    '--wb-button-radius': RADIUS[theme.buttonRadius ?? theme.radius],
    '--wb-container': \`\${theme.container}px\`,
    '--wb-font-heading': FONT_STACKS[theme.fonts.heading],
    '--wb-font-body': FONT_STACKS[theme.fonts.body],
    ...Object.fromEntries(Object.entries(SPACING[theme.spacing]).map(([k, v]) => [\`--wb-space-\${k}\`, \`\${v}rem\`])),
  };
}

export function themeCss(theme: Theme): string {
  const vars = Object.entries(themeCssVars(theme)).map(([k, v]) => \`  \${k}: \${v};\`).join('\\n');
  return \`:root {\\n\${vars}\\n}\\n\`;
}

export interface ContrastIssue { pair: string; ratio: number; required: number }

/** WCAG AA checks for every text/background pair the section library uses. */
export function themeContrastIssues(theme: Theme): ContrastIssue[] {
  const c = theme.colors;
  const pairs: [string, string, string, number][] = [
    ['text / background', c.text, c.background, 4.5],
    ['text / surface', c.text, c.surface, 4.5],
    ['muted / background', c.muted, c.background, 4.5],
    ['muted / surface', c.muted, c.surface, 4.5],
    ['primary (links) / background', c.primary, c.background, 4.5],
    ['button text / primary', onColor(c.primary), c.primary, 4.5],
  ];
  return pairs
    .map(([pair, a, b, required]) => ({ pair, ratio: Math.round(contrast(a, b) * 100) / 100, required }))
    .filter((p) => p.ratio < p.required);
}

/** Auto-fix contrast by nudging text-like tokens; brand primary is darkened only if needed for links/buttons. */
export function fixThemeContrast(theme: Theme): Theme {
  const c = { ...theme.colors };
  const darkest = luminance(c.background) < luminance(c.surface) ? c.background : c.surface;
  const lightest = darkest === c.background ? c.surface : c.background;
  const worstBg = luminance(c.background) > 0.4 ? darkest : lightest;
  c.text = ensureContrast(ensureContrast(c.text, c.background), worstBg);
  c.muted = ensureContrast(ensureContrast(c.muted, c.background), worstBg);
  c.primary = ensureContrast(c.primary, c.background);
  if (contrast(onColor(c.primary), c.primary) < 4.5) c.primary = ensureContrast(c.primary, onColor(c.primary));
  return { ...theme, colors: c };
}
`,sr=`'use server';
/**
 * /admin server actions. Next.js verifies the Origin of every Server Action (CSRF);
 * cookies are httpOnly + SameSite=Strict; every write is backed up and logged.
 */
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { backup, getSite, log, restoreBackup, saveSite, sha256, updateJson, writeJson } from '@/lib/content';
import { currentUser, endSession, hashPassword, rateLimit, saveUsers, startSession, users, verifyPassword, type Role, type User } from '@/lib/auth';
import { forwardLead, integrations, LEAD_STATUSES, type Lead } from '@/lib/leads';
import { CONFIG } from '@/lib/config';
import type { Site } from '@/lib/core/schema';

const s = (fd: FormData, k: string) => { const v = fd.get(k); return typeof v === 'string' ? v.trim() : ''; };
const ip = async () => ((await headers()).get('x-forwarded-for') ?? 'local').split(',')[0]!.trim();

async function need(role: Role = 'editor'): Promise<User> {
  const u = await currentUser();
  if (!u) redirect('/admin?p=login');
  if (role === 'admin' && u.role !== 'admin') redirect('/admin?p=forbidden');
  return u;
}

function setDeep(obj: unknown, path: string[], value: unknown): unknown {
  const [k, ...rest] = path;
  if (k === undefined) return value;
  const base: Record<string, unknown> | unknown[] = Array.isArray(obj) ? [...obj] : obj && typeof obj === 'object' ? { ...(obj as Record<string, unknown>) } : /^\\d+$/.test(k) ? [] : {};
  (base as Record<string, unknown>)[k] = setDeep((base as Record<string, unknown>)[k], rest, value);
  return base;
}

async function commit(site: Site, user: User, action: string, detail = '') {
  await saveSite(site, user.login, action, detail);
  revalidatePath('/', 'layout');
}

export async function setup(fd: FormData) {
  if ((await users()).length) redirect('/admin?p=login');
  if (!rateLimit(\`setup:\${await ip()}\`, 10, 900_000)) redirect('/admin?p=setup&e=rate');
  if (sha256(s(fd, 'token')) !== CONFIG.setupTokenHash) redirect('/admin?p=setup&e=token');
  if (!/^[a-z0-9._-]{3,40}$/i.test(s(fd, 'login')) || s(fd, 'password').length < 12) redirect('/admin?p=setup&e=input');
  await saveUsers([{ login: s(fd, 'login'), role: 'admin', hash: hashPassword(s(fd, 'password')), created: new Date().toISOString() }]);
  await log(s(fd, 'login'), 'setup', 'admin account created');
  await startSession(s(fd, 'login'));
  redirect('/admin');
}

export async function login(fd: FormData) {
  if (!rateLimit(\`login:\${await ip()}\`, 8, 900_000)) redirect('/admin?p=login&e=rate');
  const u = (await users()).find((x) => x.login === s(fd, 'login'));
  if (!u || !verifyPassword(s(fd, 'password'), u.hash)) { await new Promise((r) => setTimeout(r, 400)); redirect('/admin?p=login&e=auth'); }
  await startSession(u.login);
  await log(u.login, 'login');
  redirect('/admin');
}

export async function logout() {
  const u = await currentUser();
  if (u) await log(u.login, 'logout');
  await endSession();
  redirect('/admin?p=login');
}

export async function saveTexts(fd: FormData) {
  const u = await need();
  let site = await getSite();
  const pageId = s(fd, 'page');
  let changed = 0;
  for (const [key, value] of fd.entries()) {
    if (!key.startsWith('t|') || typeof value !== 'string') continue;
    const [, secId, path, locale] = key.split('|');
    if (!secId || !path || !locale || !site.meta.locales.includes(locale)) continue;
    const segs = [...path.split('.'), locale];
    const apply = (sec: Site['pages'][number]['sections'][number]) => (sec.id === secId ? { ...sec, props: setDeep(sec.props, segs, value.slice(0, 5000)) as Record<string, unknown> } : sec);
    site = { ...site, pages: site.pages.map((p) => ({ ...p, sections: p.sections.map(apply) })), layout: { header: site.layout.header ? apply(site.layout.header) : null, footer: site.layout.footer ? apply(site.layout.footer) : null } };
    changed++;
  }
  await commit(site, u, 'texts', \`\${pageId}: \${changed} fields\`);
  redirect(\`/admin?p=pages&page=\${encodeURIComponent(pageId)}&ok=1\`);
}

export async function saveSeo(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const pages = site.pages.map((p) => {
    const title = { ...p.title }; const description = { ...p.description };
    for (const l of site.meta.locales) {
      const t = s(fd, \`\${p.id}|\${l}|title\`); const d = s(fd, \`\${p.id}|\${l}|description\`);
      if (t) title[l] = t.slice(0, 70);
      if (d) description[l] = d.slice(0, 170);
    }
    return { ...p, title, description, noindex: fd.get(\`\${p.id}|noindex\`) === 'on' };
  });
  await commit({ ...site, pages }, u, 'seo');
  redirect('/admin?p=seo&ok=1');
}

export async function saveItem(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  const col = site.collections.find((c) => c.id === cid);
  if (!col) redirect('/admin?p=collections');
  const id = s(fd, 'id') || \`it_\${Date.now().toString(36)}\`;
  const prev = col.items.find((i) => i.id === id);
  const data: Record<string, unknown> = { ...(prev?.data ?? {}) };
  for (const f of col.fields) {
    if (f.type === 'image') {
      const src = s(fd, \`f_\${f.key}_src\`);
      data[f.key] = src ? { src, alt: { [site.meta.defaultLocale]: s(fd, \`f_\${f.key}_alt\`) }, width: 1600, height: 1000 } : undefined;
    } else if (f.localized) {
      data[f.key] = Object.fromEntries(site.meta.locales.map((l) => [l, s(fd, \`f_\${f.key}_\${l}\`)]));
    } else if (f.type === 'number') data[f.key] = s(fd, \`f_\${f.key}\`) ? Number(s(fd, \`f_\${f.key}\`)) : undefined;
    else if (f.type === 'boolean') data[f.key] = fd.get(\`f_\${f.key}\`) === 'on';
    else data[f.key] = s(fd, \`f_\${f.key}\`);
  }
  for (const k of Object.keys(data)) if (data[k] === undefined) delete data[k];
  const slug = s(fd, 'slug').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const item = { id, slug, data, draft: s(fd, 'status') === 'draft', publishedAt: s(fd, 'publishedAt') ? new Date(s(fd, 'publishedAt')).toISOString() : new Date().toISOString() };
  const items = prev ? col.items.map((i) => (i.id === id ? item : i)) : [item, ...col.items];
  await commit({ ...site, collections: site.collections.map((c) => (c.id === cid ? { ...c, items } : c)) }, u, 'item', \`\${cid}/\${slug} (\${item.draft ? 'draft' : 'published'})\`);
  redirect(\`/admin?p=collections&c=\${cid}&ok=1\`);
}

export async function deleteItem(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  await commit({ ...site, collections: site.collections.map((c) => (c.id === cid ? { ...c, items: c.items.filter((i) => i.id !== s(fd, 'id')) } : c)) }, u, 'item delete', \`\${cid}/\${s(fd, 'id')}\`);
  redirect(\`/admin?p=collections&c=\${cid}&ok=1\`);
}

export async function saveCategories(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  const cats = [...new Set(s(fd, 'categories').split('\\n').map((x) => x.trim()).filter(Boolean))].slice(0, 100);
  const collections = site.collections.map((c) => (c.id !== cid ? c : { ...c, fields: c.fields.some((f) => f.key === 'category') ? c.fields.map((f) => (f.key === 'category' ? { ...f, type: 'select' as const, options: cats } : f)) : [...c.fields, { key: 'category', label: { [site.meta.defaultLocale]: 'Category' }, type: 'select' as const, required: false, localized: false, options: cats }] }));
  await commit({ ...site, collections }, u, 'categories', cid);
  redirect(\`/admin?p=collections&c=\${cid}&ok=1\`);
}

export async function leadStatus(fd: FormData) {
  const u = await need();
  const status = s(fd, 'status') as Lead['status'];
  if (!LEAD_STATUSES.includes(status)) redirect('/admin?p=leads');
  await updateJson<Lead[]>('leads.json', [], (leads) => leads.map((l) => (l.id === s(fd, 'id') ? { ...l, status } : l)));
  await log(u.login, 'lead status', \`\${s(fd, 'id')} → \${status}\`);
  redirect('/admin?p=leads&ok=1');
}

export async function deleteLead(fd: FormData) {
  const u = await need('admin');
  await updateJson<Lead[]>('leads.json', [], (leads) => leads.filter((l) => l.id !== s(fd, 'id')));
  await log(u.login, 'lead delete', s(fd, 'id'));
  redirect('/admin?p=leads&ok=1');
}

export async function saveIntegrations(fd: FormData) {
  const u = await need('admin');
  const site = await getSite();
  const cur = await integrations(site);
  const ga = s(fd, 'gaId').toUpperCase(); const gtm = s(fd, 'gtmId').toUpperCase(); const hook = s(fd, 'webhookUrl'); const tok = s(fd, 'telegramToken'); const chat = s(fd, 'telegramChat');
  const next = {
    gaId: /^(G-[A-Z0-9]{4,})?$/.test(ga) ? ga : cur.gaId,
    gtmId: /^(GTM-[A-Z0-9]{4,})?$/.test(gtm) ? gtm : cur.gtmId,
    webhookUrl: !hook || /^https:\\/\\/\\S+$/.test(hook) ? hook : cur.webhookUrl,
    telegramToken: tok === '••••••' ? cur.telegramToken : !tok || /^\\d+:[\\w-]{20,}$/.test(tok) ? tok : cur.telegramToken,
    telegramChat: /^(-?\\d{1,20}|@\\w{4,})?$/.test(chat) ? chat : cur.telegramChat,
  };
  await writeJson('integrations.json', next);
  // GA/GTM ids are rendered by the site layout from site.json → keep them in sync.
  await commit({ ...site, integrations: { gaId: next.gaId, gtmId: next.gtmId, webhookUrl: next.webhookUrl } }, u, 'integrations', \`GA \${next.gaId || '—'}, GTM \${next.gtmId || '—'}, webhook \${next.webhookUrl ? 'on' : 'off'}, telegram \${next.telegramToken ? 'on' : 'off'}\`);
  if (s(fd, 'test') === '1') {
    const r = await forwardLead(await getSite(), { id: 'test', form: 'test', data: { message: 'Test from /admin' }, createdAt: new Date().toISOString(), status: 'new' });
    redirect(\`/admin?p=integrations&ok=1&test=\${encodeURIComponent(JSON.stringify(r))}\`);
  }
  redirect('/admin?p=integrations&ok=1');
}

export async function manageUsers(fd: FormData) {
  const u = await need('admin');
  const list = await users();
  const action = s(fd, 'action'); const loginName = s(fd, 'login'); const pw = s(fd, 'password'); const role = s(fd, 'role') as Role;
  if (action === 'add' && /^[a-z0-9._-]{3,40}$/i.test(loginName) && pw.length >= 12 && (role === 'admin' || role === 'editor') && !list.some((x) => x.login === loginName)) {
    await saveUsers([...list, { login: loginName, role, hash: hashPassword(pw), created: new Date().toISOString() }]);
    await log(u.login, 'user add', \`\${loginName} (\${role})\`);
  } else if (action === 'delete' && loginName !== u.login) {
    await saveUsers(list.filter((x) => x.login !== loginName));
    await log(u.login, 'user delete', loginName);
  } else if (action === 'password' && pw.length >= 12) {
    await saveUsers(list.map((x) => (x.login === loginName ? { ...x, hash: hashPassword(pw) } : x)));
    await log(u.login, 'user password', loginName);
  } else redirect('/admin?p=users&e=input');
  redirect('/admin?p=users&ok=1');
}

export async function backups(fd: FormData) {
  const u = await need('admin');
  if (s(fd, 'action') === 'create') { await backup('manual'); await log(u.login, 'backup', 'manual'); }
  if (s(fd, 'action') === 'restore') { const ok = await restoreBackup(s(fd, 'name')); await log(u.login, 'restore', s(fd, 'name')); revalidatePath('/', 'layout'); if (!ok) redirect('/admin?p=backups&e=missing'); }
  redirect('/admin?p=backups&ok=1');
}
`,ar=`import { currentUser } from '@/lib/auth';
import { log, readJson } from '@/lib/content';
import type { Lead } from '@/lib/leads';

export const dynamic = 'force-dynamic';

/** Leads / orders as CSV (UTF-8 BOM for Excel, spreadsheet-formula injection neutralised). */
export async function GET() {
  const user = await currentUser();
  if (!user) return new Response('Unauthorized', { status: 401 });
  const leads = await readJson<Lead[]>('leads.json', []);
  const keys = [...new Set(leads.flatMap((l) => Object.keys(l.data)))];
  const cell = (v: unknown) => {
    let s = String(v ?? '');
    if (/^[=+\\-@\\t\\r]/.test(s)) s = \`'\${s}\`;
    return /[",\\n;]/.test(s) ? \`"\${s.replace(/"/g, '""')}"\` : s;
  };
  const rows = [['date', 'form', 'status', ...keys], ...leads.map((l) => [l.createdAt, l.form, l.status, ...keys.map((k) => l.data[k] ?? '')])];
  await log(user.login, 'leads export', \`\${leads.length} rows\`);
  return new Response('\uFEFF' + rows.map((r) => r.map(cell).join(',')).join('\\r\\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': \`attachment; filename="leads-\${new Date().toISOString().slice(0, 10)}.csv"\`, 'Cache-Control': 'no-store' },
  });
}
`,ir=`import type { ReactNode } from 'react';
import './admin.css';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><meta name="robots" content="noindex, nofollow" /></head>
      <body>{children}</body>
    </html>
  );
}
`,rr=`import type { Metadata } from 'next';
import { currentUser, users } from '@/lib/auth';
import { getSite, listBackups, readJson, type LogEntry } from '@/lib/content';
import { integrations, LEAD_STATUSES, type Lead } from '@/lib/leads';
import { CONFIG } from '@/lib/config';
import type { LText, Section } from '@/lib/core/schema';
import * as A from './actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: \`Admin · \${CONFIG.adminBrand}\`, robots: { index: false, follow: false } };

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

const RU = CONFIG.adminLocale === 'ru';
const T = (en: string, ru: string) => (RU ? ru : en);
const STATUS: Record<string, string> = { new: T('New', 'Новая'), in_progress: T('In progress', 'В работе'), paid: T('Paid', 'Оплачен'), shipped: T('Shipped', 'Отправлен'), done: T('Done', 'Выполнена'), cancelled: T('Cancelled', 'Отменена') };
const NAV: Record<string, string[]> = {
  catalog: ['dashboard', 'collections', 'leads', 'pages', 'seo', 'integrations', 'users', 'backups', 'log'],
  blog: ['dashboard', 'collections', 'pages', 'seo', 'leads', 'integrations', 'users', 'backups', 'log'],
  landing: ['dashboard', 'pages', 'seo', 'leads', 'collections', 'integrations', 'users', 'backups', 'log'],
};
const ADMIN_ONLY = ['integrations', 'users', 'backups', 'log'];
const LABEL: Record<string, string> = {
  dashboard: T('Dashboard', 'Обзор'), pages: T('Texts', 'Тексты'), collections: T('Content', 'Контент'), seo: 'SEO',
  leads: CONFIG.adminPreset === 'catalog' ? T('Orders', 'Заказы') : T('Leads', 'Заявки'), integrations: T('Integrations & analytics', 'Интеграции и аналитика'),
  users: T('Users', 'Пользователи'), backups: T('Backups', 'Бэкапы'), log: T('Change log', 'Журнал изменений'),
};

/** Every localised text leaf of a section, with its path (for the Texts editor). */
function textLeaves(props: unknown, base = ''): { path: string; value: LText }[] {
  if (!props || typeof props !== 'object') return [];
  if (Array.isArray(props)) return props.flatMap((p, i) => textLeaves(p, base ? \`\${base}.\${i}\` : String(i)));
  const o = props as Record<string, unknown>;
  const vals = Object.entries(o);
  if (vals.length && vals.every(([k, v]) => /^[a-z]{2,3}(-[A-Z]{2})?$/.test(k) && typeof v === 'string')) return [{ path: base, value: o as LText }];
  if ('src' in o) return textLeaves(o.alt, \`\${base}.alt\`);
  return vals.flatMap(([k, v]) => textLeaves(v, base ? \`\${base}.\${k}\` : k));
}

export default async function Admin({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  let p = one(sp.p) || 'dashboard';
  const err = one(sp.e);
  const ok = one(sp.ok);
  const user = await currentUser();
  const hasUsers = (await users()).length > 0;
  if (!hasUsers) p = 'setup';
  else if (!user) p = 'login';
  else if (ADMIN_ONLY.includes(p) && user.role !== 'admin') p = 'forbidden';
  const site = await getSite();
  const locales = site.meta.locales;

  const shell = (title: string, body: React.ReactNode) => (
    <div className="adm">
      {user ? (
        <header className="adm-top">
          <strong>{CONFIG.adminBrand}</strong><span className="muted">{site.meta.name}</span>
          <form action={A.logout} className="adm-right"><span className="muted">{user.login} · {user.role}</span> <button className="link">{T('Log out', 'Выйти')}</button></form>
        </header>
      ) : null}
      <div className="adm-wrap">
        {user ? (
          <nav className="adm-side">
            {(NAV[CONFIG.adminPreset] ?? NAV.landing!).filter((n) => !ADMIN_ONLY.includes(n) || user.role === 'admin').map((n) => <a key={n} href={\`/admin?p=\${n}\`} aria-current={p === n ? 'page' : undefined}>{LABEL[n]}</a>)}
            <a href="/" target="_blank" rel="noopener">↗ Site</a>
          </nav>
        ) : null}
        <main className={user ? 'adm-main' : 'adm-main narrow'}>
          {ok ? <p className="flash" role="status">{T('Saved. A backup was created automatically.', 'Сохранено. Резервная копия создана автоматически.')}</p> : null}
          {err ? <p className="err" role="alert">{({ token: T('Invalid setup token.', 'Неверный код установки.'), auth: T('Wrong login or password.', 'Неверный логин или пароль.'), rate: T('Too many attempts. Try again in 15 minutes.', 'Слишком много попыток. Повторите через 15 минут.'), input: T('Check login (3–40 chars), password (12+) and role.', 'Проверьте логин (3–40 символов), пароль (12+) и роль.'), missing: T('Backup not found.', 'Бэкап не найден.') } as Record<string, string>)[err] ?? err}</p> : null}
          <h1>{title}</h1>
          {body}
        </main>
      </div>
    </div>
  );

  switch (p) {
    case 'setup':
      return shell(T('Set up the admin', 'Настройка админки'), (
        <form action={A.setup}>
          <p className="muted">{T('Enter the one-time setup token shown in webstudio Baddyy after export, then create the administrator.', 'Введите одноразовый код установки, показанный в webstudio Baddyy после экспорта, и создайте администратора.')}</p>
          <label htmlFor="token">Setup token</label><input id="token" name="token" required autoComplete="off" />
          <label htmlFor="login">{T('Login', 'Логин')}</label><input id="login" name="login" required autoComplete="username" />
          <label htmlFor="password">{T('Password (12+)', 'Пароль (12+)')}</label><input id="password" name="password" type="password" minLength={12} required autoComplete="new-password" />
          <button>{T('Create administrator', 'Создать администратора')}</button>
        </form>
      ));
    case 'login':
      return shell(T('Log in', 'Вход'), (
        <form action={A.login}>
          <label htmlFor="login">{T('Login', 'Логин')}</label><input id="login" name="login" required autoComplete="username" />
          <label htmlFor="password">{T('Password', 'Пароль')}</label><input id="password" name="password" type="password" required autoComplete="current-password" />
          <button>{T('Log in', 'Войти')}</button>
        </form>
      ));
    case 'forbidden':
      return shell('403', <p>{T('This section is available to administrators only.', 'Раздел доступен только администраторам.')}</p>);
    case 'pages': {
      const pageId = one(sp.page) || site.pages[0]!.id;
      const page = site.pages.find((x) => x.id === pageId) ?? site.pages[0]!;
      const sections: Section[] = [...(site.layout.header ? [site.layout.header] : []), ...page.sections, ...(site.layout.footer ? [site.layout.footer] : [])];
      return shell(LABEL.pages!, (
        <>
          <p>{site.pages.map((x) => <a key={x.id} className="pill" href={\`/admin?p=pages&page=\${x.id}\`}>{'/' + x.slug}</a>)}</p>
          <form action={A.saveTexts}>
            <input type="hidden" name="page" value={page.id} />
            {sections.map((sec) => (
              <fieldset key={sec.id} className="card"><legend>{sec.type}</legend>
                {textLeaves(sec.props).map((leaf) => locales.map((l) => {
                  const name = \`t|\${sec.id}|\${leaf.path}|\${l}\`;
                  const v = leaf.value[l] ?? '';
                  return (
                    <div key={name}>
                      <label htmlFor={name}>{leaf.path} <span className="muted">[{l}]</span></label>
                      {v.length > 90 || v.includes('\\n') ? <textarea id={name} name={name} defaultValue={v} /> : <input id={name} name={name} defaultValue={v} />}
                    </div>
                  );
                }))}
              </fieldset>
            ))}
            <button>{T('Save', 'Сохранить')}</button>
          </form>
        </>
      ));
    }
    case 'seo':
      return shell('SEO', (
        <form action={A.saveSeo}>
          <table><thead><tr><th>Page</th><th>Title (30–60)</th><th>Description (120–160)</th><th>noindex</th></tr></thead><tbody>
            {site.pages.flatMap((pg) => locales.map((l, li) => (
              <tr key={pg.id + l}>
                <td>/{pg.slug} <span className="muted">{l}</span></td>
                <td><input aria-label={\`Title \${pg.slug} \${l}\`} name={\`\${pg.id}|\${l}|title\`} defaultValue={pg.title[l] ?? ''} maxLength={70} /></td>
                <td><textarea aria-label={\`Description \${pg.slug} \${l}\`} name={\`\${pg.id}|\${l}|description\`} defaultValue={pg.description[l] ?? ''} maxLength={170} /></td>
                <td>{li === 0 ? <input aria-label={\`noindex \${pg.slug}\`} type="checkbox" name={\`\${pg.id}|noindex\`} defaultChecked={pg.noindex} /> : null}</td>
              </tr>
            )))}
          </tbody></table>
          <button>{T('Save', 'Сохранить')}</button>
        </form>
      ));
    case 'collections': {
      const cid = one(sp.c) || site.collections[0]?.id || '';
      const col = site.collections.find((c) => c.id === cid);
      if (!col) return shell(LABEL.collections!, <p className="muted">{T('No collections in this site.', 'В сайте нет коллекций.')}</p>);
      const editing = 'edit' in sp;
      const it = col.items.find((x) => x.id === one(sp.edit));
      const catField = col.fields.find((f) => f.key === 'category');
      return shell(LABEL.collections!, (
        <>
          <p>{site.collections.map((c) => <a key={c.id} className="pill" href={\`/admin?p=collections&c=\${c.id}\`}>{c.label[site.meta.defaultLocale] ?? c.id}</a>)}</p>
          {editing ? (
            <form action={A.saveItem} className="card">
              <input type="hidden" name="collection" value={col.id} /><input type="hidden" name="id" value={it?.id ?? ''} />
              <label htmlFor="slug">Slug (URL)</label><input id="slug" name="slug" defaultValue={it?.slug ?? ''} pattern="[a-z0-9-]+" required />
              {col.fields.map((f) => {
                const v = it?.data[f.key];
                const label = (f.label[site.meta.defaultLocale] ?? f.key) + (f.required ? ' *' : '');
                if (f.type === 'image') {
                  const img = v as { src?: string; alt?: LText } | undefined;
                  return <div key={f.key}><label htmlFor={\`i_\${f.key}\`}>{label} — path</label><input id={\`i_\${f.key}\`} name={\`f_\${f.key}_src\`} defaultValue={img?.src ?? ''} /><label htmlFor={\`a_\${f.key}\`}>Alt</label><input id={\`a_\${f.key}\`} name={\`f_\${f.key}_alt\`} defaultValue={img?.alt?.[site.meta.defaultLocale] ?? ''} /></div>;
                }
                if (f.localized) return locales.map((l) => <div key={f.key + l}><label htmlFor={\`x_\${f.key}_\${l}\`}>{label} [{l}]</label>{f.type === 'richtext' ? <textarea id={\`x_\${f.key}_\${l}\`} name={\`f_\${f.key}_\${l}\`} rows={8} defaultValue={(v as LText | undefined)?.[l] ?? ''} /> : <input id={\`x_\${f.key}_\${l}\`} name={\`f_\${f.key}_\${l}\`} defaultValue={(v as LText | undefined)?.[l] ?? ''} />}</div>);
                if (f.type === 'select') return <div key={f.key}><label htmlFor={\`x_\${f.key}\`}>{label}</label><select id={\`x_\${f.key}\`} name={\`f_\${f.key}\`} defaultValue={String(v ?? '')}><option value="" />{(f.options ?? []).map((o) => <option key={o}>{o}</option>)}</select></div>;
                if (f.type === 'boolean') return <label key={f.key}><input type="checkbox" name={\`f_\${f.key}\`} defaultChecked={v === true} style={{ width: 'auto' }} /> {label}</label>;
                return <div key={f.key}><label htmlFor={\`x_\${f.key}\`}>{label}</label><input id={\`x_\${f.key}\`} name={\`f_\${f.key}\`} defaultValue={v === undefined ? '' : String(v)} inputMode={f.type === 'number' ? 'decimal' : undefined} /></div>;
              })}
              <label htmlFor="pub">Date</label><input id="pub" name="publishedAt" type="date" defaultValue={(it?.publishedAt ?? new Date().toISOString()).slice(0, 10)} />
              <label htmlFor="st">{T('Status', 'Статус')}</label><select id="st" name="status" defaultValue={it?.draft ? 'draft' : 'published'}><option value="published">{T('Published', 'Опубликовано')}</option><option value="draft">{T('Draft', 'Черновик')}</option></select>
              <button>{T('Save', 'Сохранить')}</button> <a className="btn muted-btn" href={\`/admin?p=collections&c=\${col.id}\`}>{T('Cancel', 'Отмена')}</a>
            </form>
          ) : (
            <>
              <a className="btn" href={\`/admin?p=collections&c=\${col.id}&edit=\`}>+ {T('New', 'Создать')}</a>
              <table><thead><tr><th>Title</th>{catField ? <th>{T('Category', 'Рубрика')}</th> : null}<th>{T('Status', 'Статус')}</th><th>Date</th><th /></tr></thead><tbody>
                {col.items.map((x) => (
                  <tr key={x.id}>
                    <td><a href={\`/admin?p=collections&c=\${col.id}&edit=\${x.id}\`}>{(x.data.title as LText | undefined)?.[site.meta.defaultLocale] ?? x.slug}</a><div className="muted">/{col.id}/{x.slug}</div></td>
                    {catField ? <td>{String(x.data.category ?? '')}</td> : null}
                    <td><span className={x.draft ? 'pill draft' : 'pill'}>{x.draft ? T('Draft', 'Черновик') : T('Published', 'Опубликовано')}</span></td>
                    <td>{(x.publishedAt ?? '').slice(0, 10)}</td>
                    <td><form action={A.deleteItem}><input type="hidden" name="collection" value={col.id} /><input type="hidden" name="id" value={x.id} /><button className="danger">{T('Delete', 'Удалить')}</button></form></td>
                  </tr>
                ))}
              </tbody></table>
              <form action={A.saveCategories} className="card">
                <input type="hidden" name="collection" value={col.id} />
                <label htmlFor="cats">{T('Categories (one per line)', 'Рубрики (по одной в строке)')}</label>
                <textarea id="cats" name="categories" defaultValue={(catField?.options ?? []).join('\\n')} />
                <button>{T('Save', 'Сохранить')}</button>
              </form>
            </>
          )}
        </>
      ));
    }
    case 'leads': {
      const leads = await readJson<Lead[]>('leads.json', []);
      const filter = one(sp.status);
      return shell(LABEL.leads!, (
        <>
          <p><a className="btn" href="/admin/leads.csv">{T('Export CSV', 'Выгрузить CSV')}</a> {LEAD_STATUSES.map((st) => <a key={st} className="pill" href={\`/admin?p=leads&status=\${st}\`}>{STATUS[st]} ({leads.filter((l) => l.status === st).length})</a>)}</p>
          <table><thead><tr><th>Date</th><th>Form</th><th>Data</th><th>{T('Status', 'Статус')}</th><th /></tr></thead><tbody>
            {leads.filter((l) => !filter || l.status === filter).map((l) => (
              <tr key={l.id}>
                <td>{l.createdAt.slice(0, 16).replace('T', ' ')}</td><td>{l.form}</td>
                <td>{Object.entries(l.data).map(([k, v]) => <div key={k}><span className="muted">{k}:</span> {v}</div>)}</td>
                <td><form action={A.leadStatus}><input type="hidden" name="id" value={l.id} /><select name="status" aria-label="Status" defaultValue={l.status}>{LEAD_STATUSES.map((st) => <option key={st} value={st}>{STATUS[st]}</option>)}</select> <button className="small">OK</button></form></td>
                <td>{user!.role === 'admin' ? <form action={A.deleteLead}><input type="hidden" name="id" value={l.id} /><button className="danger">{T('Delete', 'Удалить')}</button></form> : null}</td>
              </tr>
            ))}
          </tbody></table>
        </>
      ));
    }
    case 'integrations': {
      const i = await integrations(site);
      return shell(LABEL.integrations!, (
        <form action={A.saveIntegrations} className="card">
          {one(sp.test) ? <p className="flash">Test: {one(sp.test)}</p> : null}
          <h2>Google</h2>
          <label htmlFor="ga">Google Analytics 4 — Measurement ID</label><input id="ga" name="gaId" defaultValue={i.gaId} placeholder="G-XXXXXXXXXX" />
          <label htmlFor="gtm">Google Tag Manager — Container ID</label><input id="gtm" name="gtmId" defaultValue={i.gtmId} placeholder="GTM-XXXXXXX" />
          <p className="muted">{T('Analytics sets cookies: add a cookie notice and update the privacy policy before enabling it.', 'Аналитика ставит cookie: добавьте уведомление и обновите политику конфиденциальности перед включением.')}</p>
          <h2>Telegram</h2>
          <label htmlFor="tt">Bot token (@BotFather)</label><input id="tt" name="telegramToken" defaultValue={i.telegramToken ? '••••••' : ''} autoComplete="off" />
          <label htmlFor="tc">Chat ID</label><input id="tc" name="telegramChat" defaultValue={i.telegramChat} />
          <h2>Webhook</h2>
          <label htmlFor="wh">HTTPS URL</label><input id="wh" name="webhookUrl" defaultValue={i.webhookUrl} placeholder="https://hooks.example.com/…" />
          <button>{T('Save', 'Сохранить')}</button> <button name="test" value="1" className="alt">{T('Save and send a test lead', 'Сохранить и отправить тест')}</button>
        </form>
      ));
    }
    case 'users': {
      const list = await users();
      return shell(LABEL.users!, (
        <>
          <table><thead><tr><th>Login</th><th>Role</th><th>Created</th><th /></tr></thead><tbody>
            {list.map((u) => (
              <tr key={u.login}><td>{u.login}</td><td>{u.role}</td><td>{u.created.slice(0, 10)}</td>
                <td><form action={A.manageUsers}><input type="hidden" name="login" value={u.login} /><input type="password" name="password" aria-label="New password" placeholder="New password (12+)" minLength={12} autoComplete="new-password" /> <button name="action" value="password" className="small">Set password</button>{u.login !== user!.login ? <> <button name="action" value="delete" className="danger">{T('Delete', 'Удалить')}</button></> : null}</form></td></tr>
            ))}
          </tbody></table>
          <form action={A.manageUsers} className="card">
            <input type="hidden" name="action" value="add" />
            <h2>{T('Add user', 'Добавить пользователя')}</h2>
            <label htmlFor="nl">Login</label><input id="nl" name="login" required pattern="[A-Za-z0-9._-]{3,40}" />
            <label htmlFor="np">Password (12+)</label><input id="np" name="password" type="password" minLength={12} required autoComplete="new-password" />
            <label htmlFor="nr">Role</label><select id="nr" name="role"><option value="editor">Editor — texts, content, SEO, leads</option><option value="admin">Admin — everything</option></select>
            <button>{T('Create', 'Создать')}</button>
          </form>
        </>
      ));
    }
    case 'backups': {
      const list = await listBackups();
      return shell(LABEL.backups!, (
        <>
          <form action={A.backups}><button name="action" value="create">{T('Create backup', 'Создать бэкап')}</button></form>
          <p className="muted">{T(\`A backup is made before every change; the newest \${CONFIG.backupsKeep} are kept.\`, \`Бэкап создаётся перед каждым изменением; хранятся последние \${CONFIG.backupsKeep}.\`)}</p>
          <table><tbody>{list.map((b) => <tr key={b}><td>{b}</td><td><form action={A.backups}><input type="hidden" name="name" value={b} /><button name="action" value="restore" className="small">{T('Restore', 'Восстановить')}</button></form></td></tr>)}</tbody></table>
        </>
      ));
    }
    case 'log': {
      const list = await readJson<LogEntry[]>('log.json', []);
      return shell(LABEL.log!, <table><thead><tr><th>When (UTC)</th><th>User</th><th>Action</th><th>Details</th></tr></thead><tbody>{list.slice(0, 200).map((e, i) => <tr key={i}><td>{e.at.slice(0, 19).replace('T', ' ')}</td><td>{e.user}</td><td>{e.action}</td><td>{e.detail}</td></tr>)}</tbody></table>);
    }
    default: {
      const leads = await readJson<Lead[]>('leads.json', []);
      const list = await readJson<LogEntry[]>('log.json', []);
      return shell(LABEL.dashboard!, (
        <>
          <div className="grid">
            <div className="card"><div className="muted">{LABEL.leads} — {STATUS.new}</div><div className="stat">{leads.filter((l) => l.status === 'new').length}</div><a href="/admin?p=leads">→</a></div>
            <div className="card"><div className="muted">{LABEL.collections}</div><div className="stat">{site.collections.reduce((n, c) => n + c.items.length, 0)}</div><a href="/admin?p=collections">→</a></div>
            <div className="card"><div className="muted">{LABEL.backups}</div><div className="stat">{(await listBackups()).length}</div></div>
          </div>
          <h2>{LABEL.log}</h2>
          <table><tbody>{list.slice(0, 8).map((e, i) => <tr key={i}><td>{e.at.slice(0, 16).replace('T', ' ')}</td><td>{e.user}</td><td>{e.action} {e.detail}</td></tr>)}</tbody></table>
        </>
      ));
    }
  }
}
`,or=`import 'server-only';
import { cookies } from 'next/headers';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { DATA_DIR, readJson, writeJson } from './content';

export type Role = 'admin' | 'editor';
export interface User { login: string; role: Role; hash: string; created: string }

/** HMAC secret: WB_SECRET env, or generated once into data/secret.key. */
function secret(): string {
  if (process.env.WB_SECRET && process.env.WB_SECRET.length >= 32) return process.env.WB_SECRET;
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'secret.key');
  if (!existsSync(file)) { mkdirSync(DATA_DIR, { recursive: true }); writeFileSync(file, randomBytes(48).toString('hex'), { mode: 0o600 }); }
  return readFileSync(file, 'utf8').trim();
}

const SCRYPT = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

/** scrypt (N=2^15, r=8, p=1) — memory-hard password hashing from node:crypto. */
export function hashPassword(pw: string): string {
  const salt = randomBytes(16);
  const key = scryptSync(pw, salt, 64, SCRYPT);
  return \`scrypt$\${SCRYPT.N}$\${salt.toString('base64')}$\${key.toString('base64')}\`;
}

export function verifyPassword(pw: string, stored: string): boolean {
  const [alg, n, salt, key] = stored.split('$');
  if (alg !== 'scrypt' || !n || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64');
  const got = scryptSync(pw, Buffer.from(salt, 'base64'), expected.length, { ...SCRYPT, N: Number(n) });
  return timingSafeEqual(expected, got);
}

export const users = () => readJson<User[]>('users.json', []);
export const saveUsers = (u: User[]) => writeJson('users.json', u);

const COOKIE = 'wb_admin';
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('base64url');

export async function startSession(login: string): Promise<void> {
  const exp = Date.now() + 8 * 3600_000;
  const payload = Buffer.from(JSON.stringify({ login, exp, n: randomBytes(8).toString('hex') })).toString('base64url');
  (await cookies()).set(COOKIE, \`\${payload}.\${sign(payload)}\`, {
    httpOnly: true, sameSite: 'strict', path: '/', maxAge: 8 * 3600,
    secure: process.env.NODE_ENV === 'production' && process.env.WB_INSECURE_COOKIES !== '1',
  });
}

export async function endSession(): Promise<void> { (await cookies()).delete(COOKIE); }

export async function currentUser(): Promise<User | null> {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const { login, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { login: string; exp: number };
    if (Date.now() > exp) return null;
    return (await users()).find((u) => u.login === login) ?? null;
  } catch {
    return null;
  }
}

// In-memory rate limiter (per server process) for login and lead endpoints.
const buckets = new Map<string, number[]>();
export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const list = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) { buckets.set(key, list); return false; }
  list.push(now);
  buckets.set(key, list);
  return true;
}
`,lr=`import 'server-only';
import { cache } from 'react';
import { promises as fs, existsSync, mkdirSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import path from 'node:path';
import { parseSite, type Site } from './core/schema';
import { CONFIG } from './config';

/** Writable runtime data (edited content, leads, users, backups). Needs a persistent disk (VPS, Docker volume). */
export const DATA_DIR = process.env.WB_DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), 'data');
const SEED = path.join(process.cwd(), 'content', 'site.json');
const LIVE = () => path.join(/*turbopackIgnore: true*/ DATA_DIR, 'content.json');

function ensureDir(d: string) { if (!existsSync(d)) mkdirSync(d, { recursive: true }); }

export const getSite = cache(async (): Promise<Site> => {
  const file = existsSync(LIVE()) ? LIVE() : SEED;
  const r = parseSite(JSON.parse(await fs.readFile(file, 'utf8')));
  if (!r.ok) throw new Error('content is invalid: ' + r.issues.map((i) => \`\${i.path}: \${i.message}\`).join('; '));
  return r.site;
});

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  try { return JSON.parse(await fs.readFile(path.join(/*turbopackIgnore: true*/ DATA_DIR, name), 'utf8')) as T; } catch { return fallback; }
}

/**
 * Serialise read-modify-write cycles per file inside this server process. Without it, parallel
 * requests (e.g. 20 leads at once) read the same old list and overwrite each other.
 */
const locks = new Map<string, Promise<unknown>>();
export function withLock<T>(name: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(name) ?? Promise.resolve();
  const run = prev.then(fn, fn);
  locks.set(name, run.catch(() => undefined));
  return run;
}

/** Atomic update of a JSON file: read → change → write under the file's lock. */
export function updateJson<T>(name: string, fallback: T, change: (cur: T) => T): Promise<T> {
  return withLock(name, async () => {
    const next = change(await readJson<T>(name, fallback));
    await writeJson(name, next);
    return next;
  });
}

export async function writeJson(name: string, value: unknown): Promise<void> {
  ensureDir(DATA_DIR);
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, name);
  const tmp = \`\${file}.\${randomBytes(4).toString('hex')}.tmp\`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 1));
  await fs.rename(tmp, file);
}

export interface LogEntry { at: string; user: string; action: string; detail: string }

export async function log(user: string, action: string, detail = ''): Promise<void> {
  await updateJson<LogEntry[]>('log.json', [], (list) => [{ at: new Date().toISOString(), user, action, detail: detail.slice(0, 300) }, ...list].slice(0, 500));
}

/** Auto-backup, validate, save, log. */
export async function saveSite(site: Site, user: string, action: string, detail = ''): Promise<void> {
  const r = parseSite(site);
  if (!r.ok) throw new Error('Refusing to save invalid content: ' + (r.issues[0]?.message ?? ''));
  await withLock('content.json', async () => {
    await backup('auto');
    await writeJson('content.json', { ...r.site, meta: { ...r.site.meta, updatedAt: new Date().toISOString() } });
  });
  await log(user, action, detail);
}

export async function backup(label: string): Promise<string> {
  const dir = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups');
  ensureDir(dir);
  const src = existsSync(LIVE()) ? LIVE() : SEED;
  const name = \`\${new Date().toISOString().replace(/[:.]/g, '-')}-\${label.replace(/[^a-z0-9-]/gi, '')}.json\`;
  await fs.copyFile(src, path.join(/*turbopackIgnore: true*/ dir, name));
  const all = (await fs.readdir(dir)).filter((f) => f.endsWith('.json')).sort().reverse();
  for (const old of all.slice(CONFIG.backupsKeep)) await fs.rm(path.join(/*turbopackIgnore: true*/ dir, old), { force: true });
  return name;
}

export async function listBackups(): Promise<string[]> {
  try { return (await fs.readdir(path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups'))).filter((f) => f.endsWith('.json')).sort().reverse(); } catch { return []; }
}

export async function restoreBackup(name: string): Promise<boolean> {
  if (!/^[\\w.-]+\\.json$/.test(name)) return false;
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups', name);
  if (!existsSync(file)) return false;
  const r = parseSite(JSON.parse(await fs.readFile(file, 'utf8')));
  if (!r.ok) return false;
  await backup('before-restore');
  await writeJson('content.json', r.site);
  return true;
}

export function sha256(s: string): string { return createHash('sha256').update(s).digest('hex'); }
`,cr=`/** Lead endpoint: double-submit CSRF token, same-origin check, honeypot, time trap, rate limit, schema validation. */
import { NextResponse, type NextRequest } from 'next/server';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { getSite, log, updateJson } from '@/lib/content';
import { rateLimit } from '@/lib/auth';
import { forwardLead, type Lead } from '@/lib/leads';

export const dynamic = 'force-dynamic';
const COOKIE = 'wb_csrf';

export async function GET() {
  const token = randomBytes(24).toString('base64url');
  const res = NextResponse.json({ token }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(COOKIE, token, { httpOnly: true, sameSite: 'strict', path: '/api/lead', secure: process.env.NODE_ENV === 'production' && process.env.WB_INSECURE_COOKIES !== '1', maxAge: 3600 });
  return res;
}

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get(COOKIE)?.value ?? '';
  const header = req.headers.get('x-csrf-token') ?? '';
  if (!cookie || cookie.length !== header.length || !timingSafeEqual(Buffer.from(cookie), Buffer.from(header))) return fail(403, 'csrf');
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail(403, 'origin');
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'local';
  if (!rateLimit(\`lead:\${ip}\`, 10, 3600_000)) return fail(429, 'rate');

  const fd = await req.formData();
  const get = (k: string) => { const v = fd.get(k); return typeof v === 'string' ? v.trim() : ''; };
  if (get('website')) return NextResponse.json({ ok: true }); // honeypot: silently drop
  const ts = Number(get('_ts'));
  const now = Math.floor(Date.now() / 1000);
  if (!ts || now - ts < 3 || now - ts > 86400) return fail(422, 'timing');

  const site = await getSite();
  const form = site.forms.find((f) => f.id === get('_form'));
  if (!form) return fail(404, 'form');
  const data: Record<string, string> = {};
  for (const f of form.fields) {
    let v = get(f.name);
    if (f.type === 'checkbox') v = v ? 'yes' : '';
    if (v.length > f.maxLength) return fail(422, \`too_long:\${f.name}\`);
    if (f.required && !v) return fail(422, \`required:\${f.name}\`);
    if (f.type === 'date' && v) {
      const date = new Date(v + 'T00:00:00Z');
      if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(v) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== v) return fail(422, \`date:\${f.name}\`);
    }
    if (f.type === 'email' && v && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)) return fail(422, \`email:\${f.name}\`);
    if (f.type === 'select' && v && !(f.options ?? []).includes(v)) return fail(422, \`option:\${f.name}\`);
    data[f.name] = v;
  }
  const est = get('estimate');
  if (est) data.estimate = est.slice(0, 40);
  if ((Object.values(data).join(' ').match(/https?:\\/\\//gi) ?? []).length > 3) return fail(422, 'spam');

  const lead: Lead = { id: randomBytes(8).toString('hex'), form: form.id, data, createdAt: new Date().toISOString(), status: 'new' };
  await updateJson<Lead[]>('leads.json', [], (leads) => [lead, ...leads].slice(0, 20000));
  await log('visitor', 'lead', form.id);
  void forwardLead(site, lead);
  return NextResponse.json({ ok: true });
}
`,dr=`import 'server-only';
import type { Site } from './core/schema';
import { readJson } from './content';

export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export interface Lead { id: string; form: string; data: Record<string, string>; createdAt: string; status: LeadStatus }

/** Integrations edited in /admin (Telegram token never leaves the server). */
export interface IntegrationSettings { gaId: string; gtmId: string; webhookUrl: string; telegramToken: string; telegramChat: string }

export async function integrations(site: Site): Promise<IntegrationSettings> {
  const saved = await readJson<Partial<IntegrationSettings>>('integrations.json', {});
  return { gaId: site.integrations.gaId, gtmId: site.integrations.gtmId, webhookUrl: site.integrations.webhookUrl, telegramToken: '', telegramChat: '', ...saved };
}

/** Forward to Telegram and/or webhook; never blocks or fails the visitor's request. */
export async function forwardLead(site: Site, lead: Lead): Promise<Record<string, boolean>> {
  const i = await integrations(site);
  const res: Record<string, boolean> = {};
  const text = \`\${site.meta.name} — \${lead.form}\\n\` + Object.entries(lead.data).map(([k, v]) => \`\${k}: \${v}\`).join('\\n');
  const send = async (url: string, init: RequestInit) => {
    try { const r = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) }); return r.ok; } catch { return false; }
  };
  if (/^\\d+:[\\w-]{20,}$/.test(i.telegramToken) && i.telegramChat) {
    res.telegram = await send(\`https://api.telegram.org/bot\${i.telegramToken}/sendMessage\`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: i.telegramChat, text: text.slice(0, 4000) }) });
  }
  if (/^https:\\/\\/\\S+$/.test(i.webhookUrl)) {
    res.webhook = await send(i.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ site: site.meta.name, ...lead }) });
  }
  return res;
}
`,pr=`/** VNode (shared webstudio Baddyy renderer) → React elements. */
import { createElement, Fragment, type ReactNode } from 'react';
import { isElement, isRaw, type VNode } from './core/render/vnode';

const ATTR: Record<string, string> = {
  playsinline: "playsInline",
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete',
  fetchpriority: 'fetchPriority', datetime: 'dateTime', hreflang: 'hrefLang', novalidate: 'noValidate', readonly: 'readOnly',
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin', viewbox: 'viewBox', srcset: 'srcSet', crossorigin: 'crossOrigin', colspan: 'colSpan', rowspan: 'rowSpan',
};
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source']);

export function toReact(node: VNode, key?: number | string): ReactNode {
  if (node === null || node === undefined || node === false) return null;
  if (typeof node === 'string' || typeof node === 'number') return node;
  if (Array.isArray(node)) return createElement(Fragment, { key }, ...node.map((n, i) => toReact(n, i)));
  if (isRaw(node) || !isElement(node)) return null; // raw markup only exists inside <script> (JSON-LD), handled below
  const props: Record<string, unknown> = { key };
  for (const [k, v] of Object.entries(node.a)) {
    if (v === null || v === undefined || v === false || /^on/i.test(k)) continue;
    const name = ATTR[k] ?? k;
    props[name] = isRaw(v) ? v.raw : v === true ? (k.startsWith('data-') || k.startsWith('aria-') ? 'true' : true) : v;
  }
  if (node.t === 'script') {
    const raw = node.c.find(isRaw);
    return createElement('script', { ...props, dangerouslySetInnerHTML: { __html: raw ? raw.raw : '' } });
  }
  if ((node.t === 'input' || node.t === 'textarea') && 'value' in props) {
    props.defaultValue = props.value;
    delete props.value;
  }
  // A pre-checked radio/checkbox must stay user-changeable: React treats \`checked\` without onChange as
  // controlled and snaps it back (hero tabs did not switch in the Next export, 30.11.2026).
  if (node.t === 'input' && 'checked' in props) {
    props.defaultChecked = props.checked;
    delete props.checked;
  }
  if (VOID.has(node.t)) return createElement(node.t, props);
  return createElement(node.t, props, ...node.c.map((c, i) => toReact(c, i)));
}
`,mr=`import { detailPages, type DetailPage } from './core/render/page';
import type { Page, Site } from './core/schema';

export interface Resolved { locale: string; page: Page; detail?: DetailPage }

/** URL segments → page (default locale at the root, others under /<locale>/). */
export function resolveRoute(site: Site, slug: string[] = []): Resolved | null {
  let segs = slug.map((s) => decodeURIComponent(s));
  let locale = site.meta.defaultLocale;
  if (segs[0] && segs[0] !== locale && site.meta.locales.includes(segs[0])) { locale = segs[0]; segs = segs.slice(1); }
  const path = segs.join('/');
  const page = site.pages.find((p) => p.slug === path);
  if (page) return { locale, page };
  const detail = detailPages(site).find((d) => d.page.slug === path);
  return detail ? { locale, page: detail.page, detail } : null;
}

export function allRoutes(site: Site): { slug: string[] }[] {
  const out: { slug: string[] }[] = [];
  const paths = [...site.pages.map((p) => p.slug), ...detailPages(site).map((d) => d.page.slug)];
  for (const locale of site.meta.locales) {
    const prefix = locale === site.meta.defaultLocale ? [] : [locale];
    for (const p of paths) out.push({ slug: [...prefix, ...p.split('/').filter(Boolean)] });
  }
  return out;
}
`,ur=`// sitemap.ts and robots.ts share this file in the export (split by the exporter).
import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/content';
import { detailPages } from '@/lib/core/render/page';
import { pagePath } from '@/lib/core/render/context';

export async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSite();
  const base = site.meta.baseUrl;
  const entries = [...site.pages.filter((p) => !p.noindex).map((p) => ({ slug: p.slug, prio: p.slug ? 0.8 : 1 })), ...detailPages(site).map((d) => ({ slug: d.page.slug, prio: 0.6 }))];
  return site.meta.locales.flatMap((locale) => entries.map((e) => ({
    url: base + pagePath(site, e.slug, locale, 'next'),
    lastModified: site.meta.updatedAt,
    priority: e.prio,
    alternates: site.meta.locales.length > 1 ? { languages: Object.fromEntries(site.meta.locales.map((l) => [l, base + pagePath(site, e.slug, l, 'next')])) } : undefined,
  })));
}

export async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/admin/', '/api/'] }], sitemap: site.meta.baseUrl ? \`\${site.meta.baseUrl}/sitemap.xml\` : undefined };
}
`,hr=`import type { ReactNode } from 'react';
import Script from 'next/script';
import '../../globals.css';
import { getSite } from '@/lib/content';
import { themeCss } from '@/lib/core/tokens';
import { resolveRoute } from '@/lib/route';
import { CONFIG } from '@/lib/config';

export default async function SiteLayout({ children, params }: { children: ReactNode; params: Promise<{ slug?: string[] }> }) {
  const site = await getSite();
  const { slug } = await params;
  const locale = resolveRoute(site, slug)?.locale ?? site.meta.defaultLocale;
  const { gaId, gtmId } = site.integrations;
  return (
    <html lang={locale}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} />
      </head>
      <body className="bg-background font-body text-text antialiased">
        {children}
        {CONFIG.badge ? <span className="wb-badge">Made with webstudio Baddyy</span> : null}
        <Script src="/site.js" strategy="afterInteractive" />
        {gtmId ? <Script id="gtm" strategy="afterInteractive">{\`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','\${gtmId}');\`}<\/Script> : null}
        {gaId ? <><Script src={\`https://www.googletagmanager.com/gtag/js?id=\${gaId}\`} strategy="afterInteractive" /><Script id="ga" strategy="afterInteractive">{\`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','\${gaId}',{anonymize_ip:true});\`}<\/Script></> : null}
      </body>
    </html>
  );
}
`,gr=`import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSite } from '@/lib/content';
import { jsonLd } from '@/lib/core/sections/library';
import { pageMeta, renderPage } from '@/lib/core/render/page';
import { pagePath, absoluteUrl } from '@/lib/core/render/context';
import { toReact } from '@/lib/react';
import { allRoutes, resolveRoute } from '@/lib/route';

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = true;
// %%WB_RENDER_MODE%%

export async function generateStaticParams() {
  return allRoutes(await getSite());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = await getSite();
  const r = resolveRoute(site, (await params).slug);
  if (!r) return {};
  const m = pageMeta(site, r.page, r.locale, 'next');
  const languages = site.meta.baseUrl && site.meta.locales.length > 1
    ? { ...Object.fromEntries(site.meta.locales.map((l) => [l, absoluteUrl(site, pagePath(site, r.page.slug, l, 'next'))])), 'x-default': absoluteUrl(site, pagePath(site, r.page.slug, site.meta.defaultLocale, 'next')) }
    : undefined;
  return {
    metadataBase: site.meta.baseUrl ? new URL(site.meta.baseUrl) : undefined,
    title: m.title,
    description: m.description || undefined,
    alternates: { canonical: m.canonical || undefined, languages },
    robots: m.noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: r.detail?.collection.kind === 'posts' ? 'article' : 'website', title: m.title, description: m.description || undefined, url: m.canonical || undefined, siteName: site.meta.name, locale: r.locale, images: m.ogImage ? [m.ogImage] : undefined },
    twitter: { card: m.ogImage ? 'summary_large_image' : 'summary', site: site.seo.twitter || undefined },
    icons: { icon: '/favicon.svg' },
    manifest: '/manifest.webmanifest',
    other: { 'theme-color': site.theme.colors.primary },
  };
}

export default async function Page({ params }: Props) {
  const site = await getSite();
  const r = resolveRoute(site, (await params).slug);
  if (!r) notFound();
  const out = renderPage(site, r.page, { target: 'next', locale: r.locale }, r.detail);
  return (
    <>
      {out.jsonLd.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />)}
      {toReact(out.body)}
    </>
  );
}
`,fr=`<?php
/**
 * webstudio Baddyy — /admin for PHP exports.
 * Roles: admin (everything) and editor (content, collections, SEO, leads).
 * Security: password_hash/verify, session hardening, CSRF on every POST, login rate limit,
 * output escaping, CSP, noindex, auto-backup before each write, audit log.
 */
declare(strict_types=1);
define('WB_ROOT', dirname(__DIR__));
require WB_ROOT . '/inc/bootstrap.php';

wb_session();
wb_security_headers();
header('X-Robots-Tag: noindex, nofollow');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('Cache-Control: no-store');

$preset = (string)wb_config('adminPreset', 'landing');
$brand = (string)wb_config('adminBrand', 'webstudio Baddyy');
$L = (string)wb_config('adminLocale', 'en');
$I18N = [
  'en' => ['dashboard' => 'Dashboard', 'pages' => 'Texts', 'collections' => 'Content', 'seo' => 'SEO', 'leads' => 'Leads', 'orders' => 'Orders', 'integrations' => 'Integrations & analytics', 'users' => 'Users', 'backups' => 'Backups', 'log' => 'Change log', 'logout' => 'Log out', 'save' => 'Save', 'login' => 'Log in', 'password' => 'Password', 'user' => 'Login', 'saved' => 'Saved. A backup was created automatically.', 'new' => 'New', 'delete' => 'Delete', 'edit' => 'Edit', 'draft' => 'Draft', 'published' => 'Published', 'export_csv' => 'Export CSV', 'status' => 'Status', 'restore' => 'Restore', 'create_backup' => 'Create backup', 'role' => 'Role', 'categories' => 'Categories'],
  'ru' => ['dashboard' => 'Обзор', 'pages' => 'Тексты', 'collections' => 'Контент', 'seo' => 'SEO', 'leads' => 'Заявки', 'orders' => 'Заказы', 'integrations' => 'Интеграции и аналитика', 'users' => 'Пользователи', 'backups' => 'Бэкапы', 'log' => 'Журнал изменений', 'logout' => 'Выйти', 'save' => 'Сохранить', 'login' => 'Войти', 'password' => 'Пароль', 'user' => 'Логин', 'saved' => 'Сохранено. Резервная копия создана автоматически.', 'new' => 'Создать', 'delete' => 'Удалить', 'edit' => 'Изменить', 'draft' => 'Черновик', 'published' => 'Опубликовано', 'export_csv' => 'Выгрузить CSV', 'status' => 'Статус', 'restore' => 'Восстановить', 'create_backup' => 'Создать бэкап', 'role' => 'Роль', 'categories' => 'Рубрики'],
];
function tr(string $k): string { global $I18N, $L; return $I18N[$L][$k] ?? $I18N['en'][$k] ?? $k; }

$STATUSES = ['new' => ['New', 'Новая'], 'in_progress' => ['In progress', 'В работе'], 'confirmed' => ['Confirmed', 'Подтверждена'], 'paid' => ['Paid', 'Оплачен'], 'shipped' => ['Shipped', 'Отправлен'], 'done' => ['Done', 'Выполнена'], 'cancelled' => ['Cancelled', 'Отменена']];
$statusLabel = fn(string $s) => $STATUSES[$s][$L === 'ru' ? 1 : 0] ?? $s;

// Section order and naming follow the preset chosen for the site type.
$NAV = match ($preset) {
  'catalog' => ['dashboard', 'collections', 'leads', 'pages', 'seo', 'integrations', 'users', 'backups', 'log'],
  'blog' => ['dashboard', 'collections', 'pages', 'seo', 'leads', 'integrations', 'users', 'backups', 'log'],
  default => ['dashboard', 'pages', 'seo', 'leads', 'collections', 'integrations', 'users', 'backups', 'log'],
};
$ADMIN_ONLY = ['integrations', 'users', 'backups', 'log'];
$leadsLabel = $preset === 'catalog' ? tr('orders') : tr('leads');

function me(): ?array { return isset($_SESSION['wb_user']) ? wb_find_user($_SESSION['wb_user']) : null; }
function csrf_field(): string { return '<input type="hidden" name="_csrf" value="' . wb_e(wb_csrf_token()) . '">'; }
function redirect(string $q): never { header('Location: ?' . $q, true, 303); exit; }
function post(string $k, string $d = ''): string { $v = $_POST[$k] ?? $d; return is_string($v) ? trim($v) : $d; }

$page = preg_replace('/[^a-z_]/', '', (string)($_GET['p'] ?? 'dashboard'));
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$flash = $_SESSION['flash'] ?? null; unset($_SESSION['flash']);
$error = null;

if ($method === 'POST' && !wb_csrf_check($_POST['_csrf'] ?? null)) { http_response_code(403); exit('CSRF check failed'); }

// ------------------------------------------------------------------ first run: create the admin account

if (!wb_users()) {
  if ($method === 'POST' && $page === 'setup') {
    $token = post('token');
    $hash = (string)wb_config('setupTokenHash');
    if (!wb_store()->hit('setup:' . wb_ip_hash(), 900, 10)) $error = 'Too many attempts. Try again in 15 minutes.';
    elseif (!hash_equals($hash, hash('sha256', $token))) $error = 'Invalid setup token.';
    elseif (!preg_match('/^[a-z0-9._-]{3,40}$/i', post('login'))) $error = 'Login: 3–40 letters, digits, . _ -';
    elseif (mb_strlen(post('password')) < 12) $error = 'Password must be at least 12 characters.';
    else {
      wb_save_users([['login' => post('login'), 'role' => 'admin', 'hash' => password_hash(post('password'), PASSWORD_DEFAULT), 'created' => gmdate('c')]]);
      wb_log(post('login'), 'setup', 'admin account created');
      session_regenerate_id(true);
      $_SESSION['wb_user'] = post('login');
      redirect('p=dashboard');
    }
  }
  $page = 'setup';
}

// ------------------------------------------------------------------ login / logout

if ($page === 'logout' && $method === 'POST') { wb_log((string)($_SESSION['wb_user'] ?? '?'), 'logout'); $_SESSION = []; session_regenerate_id(true); redirect('p=login'); }

if ($page !== 'setup' && !me()) {
  if ($method === 'POST' && $page === 'login') {
    if (!wb_store()->hit('login:' . wb_ip_hash(), 900, 8)) $error = 'Too many attempts. Try again in 15 minutes.';
    else {
      $u = wb_find_user(post('login'));
      if ($u && password_verify(post('password'), $u['hash'])) {
        if (password_needs_rehash($u['hash'], PASSWORD_DEFAULT)) {
          $users = wb_users(); foreach ($users as &$x) if ($x['login'] === $u['login']) $x['hash'] = password_hash(post('password'), PASSWORD_DEFAULT); unset($x); wb_save_users($users);
        }
        session_regenerate_id(true);
        $_SESSION['wb_user'] = $u['login'];
        wb_log($u['login'], 'login');
        redirect('p=dashboard');
      }
      usleep(400000);
      $error = 'Wrong login or password.';
    }
  }
  $page = 'login';
}

$user = me();
$isAdmin = ($user['role'] ?? '') === 'admin';
if ($user && in_array($page, $ADMIN_ONLY, true) && !$isAdmin) { http_response_code(403); $page = 'forbidden'; }

/** Every write: backup first, then log. */
function write(string $what, callable $fn): void {
  global $user;
  wb_backup('auto');
  $fn();
  wb_log($user['login'] ?? '?', $what, (string)($_POST['_detail'] ?? ''));
  $_SESSION['flash'] = tr('saved');
}

// ------------------------------------------------------------------ actions

$collections = wb_json('collections.json') ?? [];
$colById = []; foreach ($collections as $c) $colById[$c['id']] = $c;

if ($user && $method === 'POST') {
  switch ($page) {
    case 'pages':
      write('texts', function () {
        foreach (($_POST['t'] ?? []) as $k => $v) {
          if (!is_string($k) || !is_string($v) || !preg_match('/^[\\w.-]+$/', $k)) continue;
          wb_store()->set('t.' . $k, trim($v) === '' ? null : mb_substr($v, 0, 5000));
        }
        $_POST['_detail'] = 'page ' . post('page');
      });
      redirect('p=pages&page=' . rawurlencode(post('page')));
    case 'seo':
      write('seo', function () {
        foreach (($_POST['s'] ?? []) as $k => $v) {
          if (!is_string($k) || !is_string($v) || !preg_match('/^[\\w.-]+$/', $k)) continue;
          wb_store()->set('t.seo.' . $k, trim($v) === '' ? null : mb_substr(trim($v), 0, 300));
        }
      });
      redirect('p=seo');
    case 'item_save':
      $cid = post('collection');
      if (!isset($colById[$cid])) redirect('p=collections');
      $col = $colById[$cid];
      write('item ' . $cid, function () use ($col, $cid) {
        $existing = null;
        foreach (wb_store()->items($cid) as $it) if ($it['id'] === post('id')) $existing = $it;
        $data = $existing['data'] ?? [];
        foreach ($col['fields'] as $f) {
          $k = $f['key'];
          if ($f['type'] === 'image') {
            $src = post('f_' . $k . '_src');
            // Only site-relative paths or https URLs — never javascript:/data: or other schemes.
            if ($src !== '' && !preg_match('~^(/[\\w./%-]+|https://[^\\s"\\'<>]+)$~i', $src)) $src = '';
            $data[$k] = $src === '' ? null : ['src' => $src, 'alt' => is_array($data[$k]['alt'] ?? null) ? array_merge($data[$k]['alt'], [wb_locale() => post('f_' . $k . '_alt')]) : [wb_locale() => post('f_' . $k . '_alt')], 'width' => (int)($data[$k]['width'] ?? 1600), 'height' => (int)($data[$k]['height'] ?? 1000)];
            continue;
          }
          if (!empty($f['localized'])) {
            $cur = is_array($data[$k] ?? null) ? $data[$k] : [];
            foreach (wb_config('locales') as $loc) { $v = post('f_' . $k . '_' . $loc); if ($v !== '' || isset($cur[$loc])) $cur[$loc] = $v; }
            $data[$k] = $cur;
          } elseif ($f['type'] === 'number') $data[$k] = post('f_' . $k) === '' ? null : (float)post('f_' . $k);
          elseif ($f['type'] === 'boolean') $data[$k] = !empty($_POST['f_' . $k]);
          else $data[$k] = post('f_' . $k);
        }
        $slug = strtolower(preg_replace('/[^a-z0-9]+/i', '-', post('slug')) ?? '');
        $slug = trim($slug, '-') ?: 'item-' . bin2hex(random_bytes(3));
        wb_store()->saveItem(['id' => post('id') ?: 'it_' . bin2hex(random_bytes(6)), 'collection' => $cid, 'slug' => $slug, 'data' => $data, 'publishedAt' => post('publishedAt') ? gmdate('c', strtotime(post('publishedAt')) ?: time()) : gmdate('c'), 'draft' => post('status') === 'draft']);
        $_POST['_detail'] = $cid . '/' . $slug . ' (' . post('status') . ')';
      });
      redirect('p=collections&c=' . rawurlencode($cid));
    case 'item_delete':
      write('item delete', function () { wb_store()->deleteItem(post('collection'), post('id')); $_POST['_detail'] = post('collection') . '/' . post('id'); });
      redirect('p=collections&c=' . rawurlencode(post('collection')));
    case 'categories':
      write('categories', function () {
        $cats = array_values(array_unique(array_filter(array_map('trim', explode("\\n", post('categories'))))));
        wb_kv_set_json('sys.categories.' . preg_replace('/[^a-z0-9-]/', '', post('collection')), array_slice($cats, 0, 100));
        $_POST['_detail'] = post('collection');
      });
      redirect('p=collections&c=' . rawurlencode(post('collection')));
    case 'lead_status':
      if (isset($STATUSES[post('status')])) write('lead status', function () { wb_store()->setLeadStatus(post('id'), post('status')); $_POST['_detail'] = post('id') . ' → ' . post('status'); });
      redirect('p=leads');
    case 'lead_delete':
      if ($isAdmin) write('lead delete', function () { wb_store()->deleteLead(post('id')); $_POST['_detail'] = post('id'); });
      redirect('p=leads');
    case 'integrations':
      write('integrations', function () {
        $cur = wb_integrations();
        $ga = strtoupper(post('gaId')); $gtm = strtoupper(post('gtmId')); $hook = post('webhookUrl'); $tok = post('telegramToken'); $chat = post('telegramChat');
        $next = [
          'gaId' => preg_match('/^(G-[A-Z0-9]{4,})?$/', $ga) ? $ga : $cur['gaId'],
          'gtmId' => preg_match('/^(GTM-[A-Z0-9]{4,})?$/', $gtm) ? $gtm : $cur['gtmId'],
          'webhookUrl' => ($hook === '' || preg_match('~^https://\\S+$~', $hook)) ? $hook : $cur['webhookUrl'],
          'telegramToken' => $tok === '••••••' ? $cur['telegramToken'] : (($tok === '' || preg_match('/^\\d+:[\\w-]{20,}$/', $tok)) ? $tok : $cur['telegramToken']),
          'telegramChat' => preg_match('/^-?\\d{1,20}$|^@\\w{4,}$|^$/', $chat) ? $chat : $cur['telegramChat'],
        ];
        wb_kv_set_json('sys.integrations', $next);
        $_POST['_detail'] = 'GA ' . ($next['gaId'] ?: '—') . ', GTM ' . ($next['gtmId'] ?: '—') . ', webhook ' . ($next['webhookUrl'] ? 'on' : 'off') . ', telegram ' . ($next['telegramToken'] ? 'on' : 'off');
      });
      if (post('test') === '1') { $r = wb_forward_lead('test', ['message' => 'Test from ' . wb_config('name') . ' /admin']); $_SESSION['flash'] = 'Test sent: ' . json_encode($r); }
      redirect('p=integrations');
    case 'users':
      if (post('action') === 'add' && preg_match('/^[a-z0-9._-]{3,40}$/i', post('login')) && mb_strlen(post('password')) >= 12 && in_array(post('role'), WB_ROLES, true) && !wb_find_user(post('login'))) {
        write('user add', function () { $u = wb_users(); $u[] = ['login' => post('login'), 'role' => post('role'), 'hash' => password_hash(post('password'), PASSWORD_DEFAULT), 'created' => gmdate('c')]; wb_save_users($u); $_POST['_detail'] = post('login') . ' (' . post('role') . ')'; });
      } elseif (post('action') === 'delete' && post('login') !== $user['login']) {
        write('user delete', function () { wb_save_users(array_filter(wb_users(), fn($u) => $u['login'] !== post('login'))); $_POST['_detail'] = post('login'); });
      } elseif (post('action') === 'password' && mb_strlen(post('password')) >= 12) {
        write('user password', function () { $u = wb_users(); foreach ($u as &$x) if ($x['login'] === post('login')) $x['hash'] = password_hash(post('password'), PASSWORD_DEFAULT); unset($x); wb_save_users($u); $_POST['_detail'] = post('login'); });
      } else $_SESSION['flash'] = 'Check the login (3–40 characters), password (12+ characters) and role.';
      redirect('p=users');
    case 'backups':
      if (post('action') === 'create') { wb_backup('manual'); wb_log($user['login'], 'backup', 'manual'); $_SESSION['flash'] = 'Backup created.'; }
      if (post('action') === 'restore') { $ok = wb_restore(post('name')); wb_log($user['login'], 'restore', post('name')); $_SESSION['flash'] = $ok ? 'Restored. The previous state was backed up first.' : 'Backup not found.'; }
      redirect('p=backups');
  }
}

// CSV export of leads / orders (Excel-friendly UTF-8 BOM, formula-injection safe).
if ($user && $page === 'leads_csv') {
  header('Content-Type: text/csv; charset=utf-8');
  header('Content-Disposition: attachment; filename="leads-' . gmdate('Y-m-d') . '.csv"');
  $out = fopen('php://output', 'w');
  fwrite($out, "\\xEF\\xBB\\xBF");
  $leads = wb_store()->leads();
  $keys = [];
  foreach ($leads as $l) foreach (array_keys($l['data']) as $k) $keys[$k] = true;
  $safe = fn($v) => preg_match('/^[=+\\-@\\t\\r]/', (string)$v) ? "'" . $v : (string)$v;
  fputcsv($out, array_merge(['date', 'form', 'status'], array_keys($keys)));
  foreach ($leads as $l) fputcsv($out, array_map($safe, array_merge([$l['createdAt'], $l['form'], $l['status'] ?? 'new'], array_map(fn($k) => $l['data'][$k] ?? '', array_keys($keys)))));
  wb_log($user['login'], 'leads export', count($leads) . ' rows');
  exit;
}

// ------------------------------------------------------------------ views

function layout_start(string $title): void {
  global $brand, $user, $NAV, $ADMIN_ONLY, $isAdmin, $page, $flash, $leadsLabel, $L;
  echo '<!doctype html><html lang="' . wb_e($L) . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>' . wb_e($title . ' · ' . $brand) . '</title><style>' . ADMIN_CSS . '</style></head><body>';
  if ($user) {
    echo '<header class="top"><strong>' . wb_e($brand) . '</strong><span class="muted">' . wb_e(wb_config('name')) . '</span><form method="post" action="?p=logout" class="inline">' . csrf_field() . '<span class="muted">' . wb_e($user['login']) . ' · ' . wb_e($user['role']) . '</span> <button class="link">' . tr('logout') . '</button></form></header><div class="wrap"><nav class="side">';
    foreach ($NAV as $n) {
      if (in_array($n, $ADMIN_ONLY, true) && !$isAdmin) continue;
      $label = $n === 'leads' ? $leadsLabel : tr($n);
      echo '<a href="?p=' . $n . '"' . ($page === $n ? ' aria-current="page"' : '') . '>' . wb_e($label) . '</a>';
    }
    echo '<a href="/" target="_blank" rel="noopener">↗ Site</a></nav><main>';
  } else echo '<main class="narrow">';
  if ($flash) echo '<p class="flash" role="status">' . wb_e($flash) . '</p>';
  echo '<h1>' . wb_e($title) . '</h1>';
}
function layout_end(): void {
    global $user;
    echo '</main>' . ($user ? '</div>' : '');
    ?>
    <dialog id="admin-confirm"><form method="dialog">
      <p id="admin-confirm-text"></p>
      <button value="cancel">Cancel</button>
      <button value="proceed">Continue</button>
    </form></dialog>
    <script>
    (() => {
      const dialog = document.getElementById('admin-confirm');
      let pending;
      let approved;
      document.addEventListener('submit', event => {
        const source = event.submitter?.hasAttribute('data-baddyy-confirm') ? event.submitter : event.target;
        if (!source.hasAttribute('data-baddyy-confirm') || approved === source) return;
        event.preventDefault();
        pending = {form:event.target, submitter:event.submitter, source};
        document.getElementById('admin-confirm-text').textContent = source.getAttribute('data-baddyy-confirm');
        dialog.returnValue = '';
        dialog.showModal();
      });
      dialog.addEventListener('close', () => {
        if (!pending || dialog.returnValue !== 'proceed') { pending = null; return; }
        const {form,submitter,source} = pending;
        pending = null;
        approved = source;
        try { form.requestSubmit(submitter || undefined); } finally { approved = null; }
      });
    })();
    </script></body></html>
    <?php
}

const ADMIN_CSS = 'body{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F5F6FA;color:#111827}a{color:#4338CA}.top{display:flex;gap:1rem;align-items:center;padding:.75rem 1.25rem;background:#111827;color:#fff}.top .muted{color:#C7CBD6}.top form{margin-left:auto}.wrap{display:flex;min-height:calc(100vh - 52px)}.side{width:220px;flex-shrink:0;background:#fff;border-right:1px solid #E5E7EB;padding:1rem .5rem;display:flex;flex-direction:column;gap:2px}.side a{padding:.55rem .75rem;border-radius:8px;text-decoration:none;color:#111827}.side a[aria-current]{background:#EEF2FF;color:#3730A3;font-weight:600}main{flex:1;padding:1.5rem;max-width:1100px}main.narrow{max-width:420px;margin:8vh auto;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgb(0 0 0/.08)}h1{font-size:1.5rem;margin:0 0 1rem}h2{font-size:1.1rem;margin:1.5rem 0 .5rem}.card{background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:1rem 1.25rem;margin-bottom:1rem}label{display:block;font-weight:600;font-size:.85rem;margin:.75rem 0 .25rem}input,textarea,select{width:100%;box-sizing:border-box;padding:.55rem .7rem;border:1px solid #D1D5DB;border-radius:8px;font:inherit;background:#fff}textarea{min-height:5rem}button,.btn{display:inline-block;margin-top:1rem;padding:.6rem 1.1rem;border:0;border-radius:8px;background:#4338CA;color:#fff;font:600 14px system-ui;cursor:pointer;text-decoration:none}button.danger{background:#B42318}button.link{background:none;color:#C7CBD6;padding:0;margin:0;text-decoration:underline}table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden}th,td{text-align:left;padding:.6rem .75rem;border-bottom:1px solid #F0F1F4;vertical-align:top;font-size:.9rem}th{background:#F9FAFB;font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:#4B5563}.muted{color:#6B7280;font-size:.85rem}.flash{background:#ECFDF3;color:#067647;padding:.6rem 1rem;border-radius:8px}.err{background:#FEF3F2;color:#B42318;padding:.6rem 1rem;border-radius:8px}.inline{display:inline}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.stat{font-size:2rem;font-weight:700}.pill{display:inline-block;padding:.1rem .55rem;border-radius:99px;background:#EEF2FF;color:#3730A3;font-size:.75rem;font-weight:600}.pill.draft{background:#FEF0C7;color:#93370D}@media(max-width:760px){.wrap{flex-direction:column}.side{width:auto;flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid #E5E7EB}}';

$locales = wb_config('locales');

switch ($page) {
  case 'setup':
    layout_start('Set up ' . $brand);
    if ($error) echo '<p class="err">' . wb_e($error) . '</p>';
    echo '<p class="muted">Enter the one-time setup token shown in webstudio Baddyy when you exported the site, then create the administrator account.</p><form method="post" action="?p=setup">' . csrf_field() . '<label for="token">Setup token</label><input id="token" name="token" required autocomplete="off"><label for="login">' . tr('user') . '</label><input id="login" name="login" required autocomplete="username"><label for="password">' . tr('password') . ' (12+)</label><input id="password" name="password" type="password" minlength="12" required autocomplete="new-password"><button>Create administrator</button></form>';
    layout_end(); break;

  case 'login':
    layout_start(tr('login'));
    if ($error) echo '<p class="err">' . wb_e($error) . '</p>';
    echo '<form method="post" action="?p=login">' . csrf_field() . '<label for="login">' . tr('user') . '</label><input id="login" name="login" required autocomplete="username"><label for="password">' . tr('password') . '</label><input id="password" name="password" type="password" required autocomplete="current-password"><button>' . tr('login') . '</button></form>';
    layout_end(); break;

  case 'forbidden':
    layout_start('403'); echo '<p>This section is available to administrators only.</p>'; layout_end(); break;

  case 'pages':
    layout_start(tr('pages'));
    $texts = wb_json('texts.json') ?? [];
    $pagesList = array_values(array_unique(array_map(fn($t) => $t['page'], $texts)));
    $cur = (string)($_GET['page'] ?? ($pagesList[0] ?? ''));
    echo '<p>'; foreach ($pagesList as $pg) echo '<a class="pill" href="?p=pages&page=' . rawurlencode($pg) . '">' . wb_e($pg ?: 'home') . '</a> '; echo '</p>';
    $ov = wb_store()->overrides();
    echo '<form method="post" action="?p=pages">' . csrf_field() . '<input type="hidden" name="page" value="' . wb_e($cur) . '">';
    foreach ($texts as $t) {
      if ($t['page'] !== $cur) continue;
      $val = $ov['t.' . $t['key']] ?? '';
      $id = 'f' . substr(md5($t['key']), 0, 10);
      echo '<label for="' . $id . '">' . wb_e($t['label']) . ' <span class="muted">[' . wb_e($t['locale']) . ']</span></label>';
      $ph = wb_e($t['default']);
      echo mb_strlen($t['default']) > 90 || !empty($t['multiline'])
        ? '<textarea id="' . $id . '" name="t[' . wb_e($t['key']) . ']" placeholder="' . $ph . '">' . wb_e($val) . '</textarea>'
        : '<input id="' . $id . '" name="t[' . wb_e($t['key']) . ']" value="' . wb_e($val) . '" placeholder="' . $ph . '">';
    }
    echo '<p class="muted">Empty field = text from the original export (shown as a hint).</p><button>' . tr('save') . '</button></form>';
    layout_end(); break;

  case 'seo':
    layout_start(tr('seo'));
    $ov = wb_store()->overrides();
    echo '<form method="post" action="?p=seo">' . csrf_field() . '<table><tr><th>Page</th><th>Title (30–60)</th><th>Description (120–160)</th></tr>';
    foreach ((wb_json('pages.json') ?? []) as $pg) foreach ($locales as $loc) {
      $k = $pg['id'] . '.' . $loc;
      echo '<tr><td>' . wb_e('/' . $pg['slug']) . ' <span class="muted">' . wb_e($loc) . '</span></td><td><input aria-label="Title ' . wb_e($k) . '" name="s[' . wb_e($k) . '.title]" maxlength="70" value="' . wb_e($ov['t.seo.' . $k . '.title'] ?? '') . '" placeholder="' . wb_e($pg['title'][$loc] ?? '') . '"></td><td><textarea aria-label="Description ' . wb_e($k) . '" name="s[' . wb_e($k) . '.description]" maxlength="170" placeholder="' . wb_e($pg['description'][$loc] ?? '') . '">' . wb_e($ov['t.seo.' . $k . '.description'] ?? '') . '</textarea></td></tr>';
    }
    echo '</table><button>' . tr('save') . '</button></form>';
    layout_end(); break;

  case 'collections':
    layout_start(tr('collections'));
    $cid = (string)($_GET['c'] ?? ($collections[0]['id'] ?? ''));
    echo '<p>'; foreach ($collections as $c) echo '<a class="pill" href="?p=collections&c=' . rawurlencode($c['id']) . '">' . wb_e(wb_l($c['label'])) . '</a> '; echo '</p>';
    if (!isset($colById[$cid])) { echo '<p class="muted">No collections in this site.</p>'; layout_end(); break; }
    $col = $colById[$cid];
    $hasCategory = (bool)array_filter($col['fields'], fn($f) => $f['key'] === 'category');
    $cats = array_values(array_unique(array_merge(array_values(array_filter($col['fields'], fn($f) => $f['key'] === 'category'))[0]['options'] ?? [], wb_kv_json('sys.categories.' . $cid, []))));
    $editId = (string)($_GET['edit'] ?? '');
    $items = wb_store()->items($cid);
    if (isset($_GET['edit'])) {
      $it = ['id' => '', 'slug' => '', 'data' => [], 'publishedAt' => gmdate('c'), 'draft' => true];
      foreach ($items as $x) if ($x['id'] === $editId) $it = $x;
      echo '<form class="card" method="post" action="?p=item_save">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><input type="hidden" name="id" value="' . wb_e($it['id']) . '">';
      echo '<label for="slug">Slug (URL)</label><input id="slug" name="slug" value="' . wb_e($it['slug']) . '" pattern="[a-z0-9-]+" required>';
      foreach ($col['fields'] as $f) {
        $k = $f['key']; $v = $it['data'][$k] ?? null; $lab = wb_e(wb_l($f['label'] ?? $k) ?: $k) . (!empty($f['required']) ? ' *' : '');
        if ($f['type'] === 'image') { echo '<label for="i_' . wb_e($k) . '">' . $lab . ' — path</label><input id="i_' . wb_e($k) . '" name="f_' . wb_e($k) . '_src" value="' . wb_e($v['src'] ?? '') . '" placeholder="/assets/img/photo.jpg"><label for="a_' . wb_e($k) . '">Alt</label><input id="a_' . wb_e($k) . '" name="f_' . wb_e($k) . '_alt" value="' . wb_e(is_array($v['alt'] ?? null) ? wb_l($v['alt']) : '') . '">'; continue; }
        if (!empty($f['localized'])) { foreach ($locales as $loc) { $id = 'x_' . $k . '_' . $loc; $lv = is_array($v) ? ($v[$loc] ?? '') : ''; echo '<label for="' . wb_e($id) . '">' . $lab . ' [' . wb_e($loc) . ']</label>' . ($f['type'] === 'richtext' ? '<textarea id="' . wb_e($id) . '" name="f_' . wb_e($k . '_' . $loc) . '" rows="8">' . wb_e($lv) . '</textarea>' : '<input id="' . wb_e($id) . '" name="f_' . wb_e($k . '_' . $loc) . '" value="' . wb_e($lv) . '">'); } continue; }
        $id = 'x_' . $k;
        if ($k === 'category' && $cats) { echo '<label for="' . $id . '">' . $lab . '</label><select id="' . $id . '" name="f_category"><option value=""></option>'; foreach ($cats as $c) echo '<option' . ($c === $v ? ' selected' : '') . '>' . wb_e($c) . '</option>'; echo '</select>'; continue; }
        if ($f['type'] === 'boolean') { echo '<label><input type="checkbox" name="f_' . wb_e($k) . '"' . ($v ? ' checked' : '') . ' style="width:auto"> ' . $lab . '</label>'; continue; }
        echo '<label for="' . $id . '">' . $lab . '</label><input id="' . $id . '" name="f_' . wb_e($k) . '" value="' . wb_e(is_scalar($v) ? (string)$v : '') . '"' . ($f['type'] === 'number' ? ' inputmode="decimal"' : '') . '>';
      }
      echo '<label for="pub">Date</label><input id="pub" name="publishedAt" type="date" value="' . wb_e(substr((string)$it['publishedAt'], 0, 10)) . '"><label for="st">' . tr('status') . '</label><select id="st" name="status"><option value="published"' . (empty($it['draft']) ? ' selected' : '') . '>' . tr('published') . '</option><option value="draft"' . (!empty($it['draft']) ? ' selected' : '') . '>' . tr('draft') . '</option></select><button>' . tr('save') . '</button> <a class="btn" style="background:#6B7280" href="?p=collections&c=' . rawurlencode($cid) . '">Cancel</a></form>';
    } else {
      echo '<a class="btn" href="?p=collections&c=' . rawurlencode($cid) . '&edit=">+ ' . tr('new') . '</a>';
      echo '<table style="margin-top:1rem"><tr><th>Title</th>' . ($hasCategory ? '<th>Category</th>' : '') . (array_filter($col['fields'], fn($f) => $f['key'] === 'price') ? '<th>Price</th>' : '') . '<th>' . tr('status') . '</th><th>Date</th><th></th></tr>';
      foreach ($items as $x) {
        echo '<tr><td><a href="?p=collections&c=' . rawurlencode($cid) . '&edit=' . rawurlencode($x['id']) . '">' . wb_e(wb_l($x['data']['title'] ?? $x['slug'])) . '</a><div class="muted">/' . wb_e($cid . '/' . $x['slug']) . '/</div></td>' . ($hasCategory ? '<td>' . wb_e((string)($x['data']['category'] ?? '')) . '</td>' : '') . (array_filter($col['fields'], fn($f) => $f['key'] === 'price') ? '<td>' . wb_e((string)($x['data']['price'] ?? '')) . '</td>' : '') . '<td><span class="pill' . (!empty($x['draft']) ? ' draft' : '') . '">' . (!empty($x['draft']) ? tr('draft') : tr('published')) . '</span></td><td>' . wb_e(substr((string)$x['publishedAt'], 0, 10)) . '</td><td><form method="post" action="?p=item_delete" class="inline" data-baddyy-confirm="Delete?">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><input type="hidden" name="id" value="' . wb_e($x['id']) . '"><button class="danger" style="margin:0">' . tr('delete') . '</button></form></td></tr>';
      }
      echo '</table>';
      if ($hasCategory) echo '<form class="card" style="margin-top:1rem" method="post" action="?p=categories">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><label for="cats">' . tr('categories') . ' (one per line)</label><textarea id="cats" name="categories">' . wb_e(implode("\\n", $cats)) . '</textarea><button>' . tr('save') . '</button></form>';
    }
    layout_end(); break;

  case 'leads':
    layout_start($leadsLabel);
    $leads = wb_store()->leads();
    $filter = (string)($_GET['status'] ?? '');
    echo '<p><a class="btn" href="?p=leads_csv">' . tr('export_csv') . '</a> ';
    foreach ($STATUSES as $k => $_) echo '<a class="pill" href="?p=leads&status=' . $k . '">' . wb_e($statusLabel($k)) . ' (' . count(array_filter($leads, fn($l) => ($l['status'] ?? 'new') === $k)) . ')</a> ';
    echo '</p><table><tr><th>Date</th><th>Form</th><th>Data</th><th>' . tr('status') . '</th><th></th></tr>';
    foreach ($leads as $l) {
      if ($filter && ($l['status'] ?? 'new') !== $filter) continue;
      echo '<tr><td>' . wb_e(substr($l['createdAt'], 0, 16)) . '</td><td>' . wb_e($l['form']) . '</td><td>';
      foreach ($l['data'] as $k => $v) echo '<div><span class="muted">' . wb_e($k) . ':</span> ' . nl2br(wb_e($v), false) . '</div>';
      echo '</td><td><form method="post" action="?p=lead_status" class="inline">' . csrf_field() . '<input type="hidden" name="id" value="' . wb_e($l['id']) . '"><select name="status" aria-label="' . tr('status') . '" onchange="this.form.submit()">';
      foreach ($STATUSES as $k => $_) echo '<option value="' . $k . '"' . (($l['status'] ?? 'new') === $k ? ' selected' : '') . '>' . wb_e($statusLabel($k)) . '</option>';
      echo '</select></form></td><td>' . ($isAdmin ? '<form method="post" action="?p=lead_delete" class="inline" data-baddyy-confirm="Delete?">' . csrf_field() . '<input type="hidden" name="id" value="' . wb_e($l['id']) . '"><button class="danger" style="margin:0">' . tr('delete') . '</button></form>' : '') . '</td></tr>';
    }
    echo '</table>';
    layout_end(); break;

  case 'integrations':
    layout_start(tr('integrations'));
    $i = wb_integrations();
    echo '<form class="card" method="post" action="?p=integrations">' . csrf_field()
      . '<h2>Google</h2><label for="ga">Google Analytics 4 — Measurement ID</label><input id="ga" name="gaId" value="' . wb_e($i['gaId']) . '" placeholder="G-XXXXXXXXXX"><label for="gtm">Google Tag Manager — Container ID</label><input id="gtm" name="gtmId" value="' . wb_e($i['gtmId']) . '" placeholder="GTM-XXXXXXX"><p class="muted">Analytics sets cookies: add a cookie notice and update your privacy policy before enabling it.</p>'
      . '<h2>Telegram</h2><label for="tt">Bot token (from @BotFather)</label><input id="tt" name="telegramToken" value="' . ($i['telegramToken'] ? '••••••' : '') . '" autocomplete="off" placeholder="123456:ABC…"><label for="tc">Chat ID</label><input id="tc" name="telegramChat" value="' . wb_e($i['telegramChat']) . '" placeholder="-1001234567890">'
      . '<h2>Webhook</h2><label for="wh">HTTPS URL — every lead is POSTed as JSON</label><input id="wh" name="webhookUrl" value="' . wb_e($i['webhookUrl']) . '" placeholder="https://hooks.example.com/…">'
      . '<button>' . tr('save') . '</button> <button name="test" value="1" style="background:#0E7490">Save and send a test lead</button></form>';
    layout_end(); break;

  case 'users':
    layout_start(tr('users'));
    echo '<table><tr><th>' . tr('user') . '</th><th>' . tr('role') . '</th><th>Created</th><th></th></tr>';
    foreach (wb_users() as $u) {
      echo '<tr><td>' . wb_e($u['login']) . '</td><td>' . wb_e($u['role']) . '</td><td>' . wb_e(substr($u['created'] ?? '', 0, 10)) . '</td><td><form method="post" action="?p=users" class="inline">' . csrf_field() . '<input type="hidden" name="login" value="' . wb_e($u['login']) . '"><input type="password" name="password" aria-label="New password" placeholder="New password (12+)" minlength="12" style="width:200px" autocomplete="new-password"> <button name="action" value="password" style="margin:0">Set password</button>' . ($u['login'] !== $user['login'] ? ' <button class="danger" name="action" value="delete" style="margin:0" data-baddyy-confirm="Delete user?">' . tr('delete') . '</button>' : '') . '</form></td></tr>';
    }
    echo '</table><form class="card" style="margin-top:1rem" method="post" action="?p=users">' . csrf_field() . '<input type="hidden" name="action" value="add"><h2>Add user</h2><label for="nl">' . tr('user') . '</label><input id="nl" name="login" required pattern="[A-Za-z0-9._-]{3,40}"><label for="np">' . tr('password') . ' (12+)</label><input id="np" name="password" type="password" minlength="12" required autocomplete="new-password"><label for="nr">' . tr('role') . '</label><select id="nr" name="role"><option value="editor">Editor — texts, content, SEO, leads</option><option value="admin">Admin — everything</option></select><button>' . tr('new') . '</button></form>';
    layout_end(); break;

  case 'backups':
    layout_start(tr('backups'));
    echo '<form method="post" action="?p=backups">' . csrf_field() . '<button name="action" value="create">' . tr('create_backup') . '</button></form><p class="muted">A backup is made automatically before every change; the newest ' . (int)wb_config('backupsKeep', 20) . ' are kept.</p><table><tr><th>File</th><th></th></tr>';
    foreach (wb_backups() as $b) echo '<tr><td>' . wb_e($b) . '</td><td><form method="post" action="?p=backups" class="inline" data-baddyy-confirm="Restore this backup?">' . csrf_field() . '<input type="hidden" name="name" value="' . wb_e($b) . '"><button name="action" value="restore" style="margin:0">' . tr('restore') . '</button></form></td></tr>';
    echo '</table>';
    layout_end(); break;

  case 'log':
    layout_start(tr('log'));
    echo '<table><tr><th>When (UTC)</th><th>User</th><th>Action</th><th>Details</th></tr>';
    foreach (array_slice(wb_kv_json('sys.log', []), 0, 200) as $e) echo '<tr><td>' . wb_e(substr($e['at'], 0, 19)) . '</td><td>' . wb_e($e['user']) . '</td><td>' . wb_e($e['action']) . '</td><td>' . wb_e($e['detail']) . '</td></tr>';
    echo '</table>';
    layout_end(); break;

  default:
    layout_start(tr('dashboard'));
    $leads = wb_store()->leads();
    $new = count(array_filter($leads, fn($l) => ($l['status'] ?? 'new') === 'new'));
    $itemsCount = 0; foreach ($collections as $c) $itemsCount += count(wb_store()->items($c['id']));
    echo '<div class="grid"><div class="card"><div class="muted">' . wb_e($leadsLabel) . ' — ' . wb_e($statusLabel('new')) . '</div><div class="stat">' . $new . '</div><a href="?p=leads">→</a></div><div class="card"><div class="muted">' . tr('collections') . '</div><div class="stat">' . $itemsCount . '</div><a href="?p=collections">→</a></div><div class="card"><div class="muted">' . tr('backups') . '</div><div class="stat">' . count(wb_backups()) . '</div></div><div class="card"><div class="muted">Storage</div><div class="stat" style="font-size:1rem">' . (extension_loaded('pdo_sqlite') ? 'SQLite' : 'JSON') . '</div></div></div>';
    echo '<h2>' . tr('log') . '</h2><table><tr><th>When</th><th>User</th><th>Action</th></tr>';
    foreach (array_slice(wb_kv_json('sys.log', []), 0, 8) as $e) echo '<tr><td>' . wb_e(substr($e['at'], 0, 16)) . '</td><td>' . wb_e($e['user']) . '</td><td>' . wb_e($e['action'] . ' ' . $e['detail']) . '</td></tr>';
    echo '</table>';
    layout_end();
}
`,xr=`<?php
/**
 * webstudio Baddyy — PHP runtime for exported sites (PHP 8.0+).
 * Storage: SQLite via PDO (data/site.sqlite) with automatic fallback to a JSON file (data/store.json).
 */
declare(strict_types=1);

if (!defined('WB_ROOT')) define('WB_ROOT', dirname(__DIR__));
define('WB_DATA', WB_ROOT . '/data');

$WB_INSTALL_CONFIG = require WB_DATA . '/config.php';
$WB_BUILD_CONFIG = WB_DATA . '/build-config.php';
$WB_CONFIG = is_file($WB_BUILD_CONFIG)
  ? array_replace($WB_INSTALL_CONFIG, require $WB_BUILD_CONFIG)
  : $WB_INSTALL_CONFIG;
unset($WB_INSTALL_CONFIG, $WB_BUILD_CONFIG);

function wb_config(string $k, $default = null) { global $WB_CONFIG; return $WB_CONFIG[$k] ?? $default; }

function wb_e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8'); }

function wb_json(string $file) {
  static $cache = [];
  if (!array_key_exists($file, $cache)) {
    $p = WB_DATA . '/' . $file;
    $cache[$file] = is_file($p) ? json_decode((string)file_get_contents($p), true) : null;
  }
  return $cache[$file];
}

function wb_session(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
  session_name('wbsid');
  session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
  ini_set('session.use_strict_mode', '1');
  session_start();
}

function wb_csrf_token(): string {
  wb_session();
  if (empty($_SESSION['_csrf'])) $_SESSION['_csrf'] = bin2hex(random_bytes(32));
  return $_SESSION['_csrf'];
}

function wb_csrf_check(?string $token): bool {
  wb_session();
  return is_string($token) && !empty($_SESSION['_csrf']) && hash_equals($_SESSION['_csrf'], $token);
}

function wb_ip_hash(): string {
  return hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0', (string)wb_config('secret'));
}

// ------------------------------------------------------------------ storage

interface WbStore {
  public function get(string $key): ?string;
  public function set(string $key, ?string $value): void;
  public function overrides(): array;
  public function items(string $collection): array;
  public function saveItem(array $item): void;
  public function deleteItem(string $collection, string $id): void;
  public function addLead(string $form, array $data): void;
  public function leads(): array;
  public function deleteLead(string $id): void;
  public function setLeadStatus(string $id, string $status): void;
  public function hit(string $bucket, int $windowSec, int $max): bool;
  public function file(): string;
}

final class WbSqliteStore implements WbStore {
  private PDO $db;
  public function __construct(private string $path) {
    $this->db = new PDO('sqlite:' . $path, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    $this->db->exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');
    $this->db->exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
    $this->db->exec('CREATE TABLE IF NOT EXISTS items (id TEXT NOT NULL, collection TEXT NOT NULL, slug TEXT NOT NULL, data TEXT NOT NULL, published_at TEXT, draft INTEGER DEFAULT 0, PRIMARY KEY (collection, id))');
    $this->db->exec('CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, form TEXT, data TEXT, created_at TEXT, status TEXT DEFAULT \\'new\\')');
    $this->db->exec('CREATE TABLE IF NOT EXISTS hits (bucket TEXT, at INTEGER)');
  }
  public function file(): string { return $this->path; }
  public function get(string $key): ?string { $s = $this->db->prepare('SELECT v FROM kv WHERE k = ?'); $s->execute([$key]); $r = $s->fetchColumn(); return $r === false ? null : (string)$r; }
  public function set(string $key, ?string $value): void {
    if ($value === null) { $this->db->prepare('DELETE FROM kv WHERE k = ?')->execute([$key]); return; }
    $this->db->prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v')->execute([$key, $value]);
  }
  public function overrides(): array { return $this->db->query("SELECT k, v FROM kv")->fetchAll(PDO::FETCH_KEY_PAIR) ?: []; }
  public function items(string $collection): array {
    $s = $this->db->prepare('SELECT * FROM items WHERE collection = ? ORDER BY published_at DESC, id');
    $s->execute([$collection]);
    return array_map(fn($r) => ['id' => $r['id'], 'slug' => $r['slug'], 'data' => json_decode($r['data'], true) ?: [], 'publishedAt' => $r['published_at'], 'draft' => (bool)$r['draft']], $s->fetchAll());
  }
  public function saveItem(array $it): void {
    $this->db->prepare('INSERT INTO items (id, collection, slug, data, published_at, draft) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(collection, id) DO UPDATE SET slug = excluded.slug, data = excluded.data, published_at = excluded.published_at, draft = excluded.draft')
      ->execute([$it['id'], $it['collection'], $it['slug'], json_encode($it['data'], JSON_UNESCAPED_UNICODE), $it['publishedAt'] ?? null, !empty($it['draft']) ? 1 : 0]);
  }
  public function deleteItem(string $collection, string $id): void { $this->db->prepare('DELETE FROM items WHERE collection = ? AND id = ?')->execute([$collection, $id]); }
  public function addLead(string $form, array $data): void { $this->db->prepare('INSERT INTO leads (id, form, data, created_at) VALUES (?, ?, ?, ?)')->execute([bin2hex(random_bytes(8)), $form, json_encode($data, JSON_UNESCAPED_UNICODE), gmdate('c')]); }
  public function leads(): array { return array_map(fn($r) => ['id' => $r['id'], 'form' => $r['form'], 'data' => json_decode($r['data'], true) ?: [], 'createdAt' => $r['created_at'], 'status' => $r['status'] ?? 'new'], $this->db->query('SELECT * FROM leads ORDER BY created_at DESC')->fetchAll()); }
  public function deleteLead(string $id): void { $this->db->prepare('DELETE FROM leads WHERE id = ?')->execute([$id]); }
  public function setLeadStatus(string $id, string $status): void { $this->db->prepare('UPDATE leads SET status = ? WHERE id = ?')->execute([$status, $id]); }
  public function hit(string $bucket, int $windowSec, int $max): bool {
    $now = time();
    $this->db->prepare('DELETE FROM hits WHERE at < ?')->execute([$now - 86400]);
    $s = $this->db->prepare('SELECT COUNT(*) FROM hits WHERE bucket = ? AND at >= ?');
    $s->execute([$bucket, $now - $windowSec]);
    if ((int)$s->fetchColumn() >= $max) return false;
    $this->db->prepare('INSERT INTO hits (bucket, at) VALUES (?, ?)')->execute([$bucket, $now]);
    return true;
  }
}

final class WbJsonStore implements WbStore {
  private array $d;
  public function __construct(private string $path) {
    $this->d = is_file($path) ? (json_decode((string)file_get_contents($path), true) ?: []) : [];
    $this->d += ['kv' => [], 'items' => [], 'leads' => [], 'hits' => []];
  }
  public function file(): string { return $this->path; }
  private function save(): void {
    $tmp = $this->path . '.tmp';
    file_put_contents($tmp, json_encode($this->d, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
    rename($tmp, $this->path);
  }
  public function get(string $key): ?string { return isset($this->d['kv'][$key]) ? (string)$this->d['kv'][$key] : null; }
  public function set(string $key, ?string $value): void { if ($value === null) unset($this->d['kv'][$key]); else $this->d['kv'][$key] = $value; $this->save(); }
  public function overrides(): array { return $this->d['kv']; }
  public function items(string $collection): array {
    $list = array_values(array_filter($this->d['items'], fn($i) => $i['collection'] === $collection));
    usort($list, fn($a, $b) => strcmp((string)($b['publishedAt'] ?? ''), (string)($a['publishedAt'] ?? '')));
    return $list;
  }
  public function saveItem(array $it): void { $this->d['items'][$it['collection'] . ':' . $it['id']] = $it; $this->save(); }
  public function deleteItem(string $collection, string $id): void { unset($this->d['items'][$collection . ':' . $id]); $this->save(); }
  public function addLead(string $form, array $data): void { array_unshift($this->d['leads'], ['id' => bin2hex(random_bytes(8)), 'form' => $form, 'data' => $data, 'createdAt' => gmdate('c'), 'status' => 'new']); $this->save(); }
  public function setLeadStatus(string $id, string $status): void { foreach ($this->d['leads'] as &$l) if ($l['id'] === $id) $l['status'] = $status; unset($l); $this->save(); }
  public function leads(): array { return $this->d['leads']; }
  public function deleteLead(string $id): void { $this->d['leads'] = array_values(array_filter($this->d['leads'], fn($l) => $l['id'] !== $id)); $this->save(); }
  public function hit(string $bucket, int $windowSec, int $max): bool {
    $now = time();
    $this->d['hits'] = array_values(array_filter($this->d['hits'], fn($h) => $h['at'] >= $now - 86400));
    $n = count(array_filter($this->d['hits'], fn($h) => $h['bucket'] === $bucket && $h['at'] >= $now - $windowSec));
    if ($n >= $max) return false;
    $this->d['hits'][] = ['bucket' => $bucket, 'at' => $now];
    $this->save();
    return true;
  }
}

function wb_store(): WbStore {
  static $store = null;
  if ($store) return $store;
  if (!is_dir(WB_DATA . '/backups')) @mkdir(WB_DATA . '/backups', 0750, true);
  $fresh = false;
  if (extension_loaded('pdo_sqlite')) {
    $fresh = !is_file(WB_DATA . '/site.sqlite');
    $store = new WbSqliteStore(WB_DATA . '/site.sqlite');
  } else {
    $fresh = !is_file(WB_DATA . '/store.json');
    $store = new WbJsonStore(WB_DATA . '/store.json');
  }
  if ($fresh) wb_seed($store);
  return $store;
}

/** First run: copy collection items from the export into the store. */
function wb_seed(WbStore $s): void {
  foreach ((wb_json('collections.json') ?? []) as $c) {
    foreach ($c['items'] as $it) $s->saveItem(['id' => $it['id'], 'collection' => $c['id'], 'slug' => $it['slug'], 'data' => $it['data'], 'publishedAt' => $it['publishedAt'] ?? null, 'draft' => $it['draft'] ?? false]);
  }
}

// ------------------------------------------------------------------ backups (auto-backup + rollback)

function wb_backup(string $label = 'auto'): string {
  $src = wb_store()->file();
  $name = gmdate('Ymd-His') . '-' . preg_replace('/[^a-z0-9-]/', '', strtolower($label)) . '-' . bin2hex(random_bytes(3)) . '.bak';
  if (is_file($src)) copy($src, WB_DATA . '/backups/' . $name);
  $all = wb_backups();
  foreach (array_slice($all, (int)wb_config('backupsKeep', 20)) as $old) @unlink(WB_DATA . '/backups/' . $old);
  return $name;
}

function wb_backups(): array {
  $files = array_map('basename', glob(WB_DATA . '/backups/*.bak') ?: []);
  rsort($files);
  return $files;
}

function wb_restore(string $name): bool {
  if (!preg_match('/^[\\w.-]+\\.bak$/', $name) || !is_file(WB_DATA . '/backups/' . $name)) return false;
  wb_backup('before-restore');
  return copy(WB_DATA . '/backups/' . $name, wb_store()->file());
}

// ------------------------------------------------------------------ rendering helpers used by pages

/** Editable text: admin override or the exported default (escaped). */
function wb_t(string $key, string $default): string {
  return wb_e(wb_t_raw($key, $default));
}

function wb_t_raw(string $key, string $default): string {
  static $o = null;
  if ($o === null) { try { $o = wb_store()->overrides(); } catch (Throwable $e) { $o = []; } }
  $v = $o['t.' . $key] ?? null;
  return ($v === null || $v === '') ? $default : $v;
}

/** SEO override for a page title/description. */
function wb_seo(string $key, string $default): string { return wb_t_raw('seo.' . $key, $default); }

/** Plain text → escaped paragraphs (blank line = new paragraph). */
function wb_paras(string $text): string {
  $out = '';
  foreach (preg_split('/\\n{2,}/', trim($text)) ?: [] as $p) $out .= '<p>' . nl2br(wb_e($p), false) . '</p>';
  return $out;
}

function wb_locale(): string { return defined('WB_LOCALE') ? WB_LOCALE : (string)wb_config('defaultLocale'); }

function wb_l($v, ?string $locale = null) {
  $locale = $locale ?? wb_locale();
  if (is_array($v) && !isset($v['src'])) return $v[$locale] ?? $v[wb_config('defaultLocale')] ?? (count($v) ? reset($v) : '');
  return $v;
}

function wb_item_url(string $collection, string $slug, ?string $locale = null): string {
  $locale = $locale ?? wb_locale();
  $prefix = $locale === wb_config('defaultLocale') ? '' : '/' . $locale;
  return $prefix . '/' . $collection . '/' . rawurlencode($slug) . '/';
}

/** Internal page link for this locale with the trailing slash; a ?query and #anchor are kept. */
function wb_href(string $href): string {
  if ($href === '' || $href[0] !== '/' || str_starts_with($href, '//')) return $href;
  $hash = ''; $query = '';
  if (($i = strpos($href, '#')) !== false) { $hash = substr($href, $i); $href = substr($href, 0, $i); }
  if (($i = strpos($href, '?')) !== false) { $query = substr($href, $i); $href = substr($href, 0, $i); }
  $path = trim($href, '/');
  $locale = wb_locale();
  $prefix = $locale === wb_config('defaultLocale') ? '' : '/' . $locale;
  return ($path === '' ? ($prefix === '' ? '/' : $prefix . '/') : $prefix . '/' . $path . '/') . $query . $hash;
}

/** Published items of a collection, localised, for listing loops. */
function wb_items(string $collection, int $limit = 0): array {
  $out = [];
  foreach (wb_store()->items($collection) as $it) {
    if (!empty($it['draft'])) continue;
    $row = ['_url' => wb_item_url($collection, $it['slug']), 'slug' => $it['slug'], 'publishedAt' => substr((string)($it['publishedAt'] ?? ''), 0, 10)];
    foreach ($it['data'] as $k => $v) {
      if (is_array($v) && isset($v['src'])) $row[$k] = ['src' => $v['src'], 'alt' => wb_l($v['alt'] ?? '') ?: '', 'width' => $v['width'] ?? 1600, 'height' => $v['height'] ?? 1000];
      elseif (is_array($v) && isset($v['href'])) $row[$k] = ['label' => (string)wb_l($v['label'] ?? ''), 'href' => wb_href((string)$v['href'])];
      else $row[$k] = is_array($v) ? wb_l($v) : (string)$v;
    }
    $out[] = $row;
    if ($limit > 0 && count($out) >= $limit) break;
  }
  return $out;
}

function wb_item(string $collection, string $slug): ?array {
  foreach (wb_items($collection) as $it) if ($it['slug'] === $slug) return $it;
  return null;
}

// ------------------------------------------------------------------ users, roles, audit log (stored as JSON in kv)

const WB_ROLES = ['admin', 'editor'];

function wb_kv_json(string $key, $default) { $v = wb_store()->get($key); $d = $v === null ? null : json_decode($v, true); return $d ?? $default; }
function wb_kv_set_json(string $key, $value): void { wb_store()->set($key, json_encode($value, JSON_UNESCAPED_UNICODE)); }

function wb_users(): array { return wb_kv_json('sys.users', []); }
function wb_save_users(array $users): void { wb_kv_set_json('sys.users', array_values($users)); }
function wb_find_user(string $login): ?array { foreach (wb_users() as $u) if (hash_equals($u['login'], $login)) return $u; return null; }

function wb_log(string $user, string $action, string $detail = ''): void {
  $log = wb_kv_json('sys.log', []);
  array_unshift($log, ['at' => gmdate('c'), 'user' => $user, 'action' => $action, 'detail' => mb_substr($detail, 0, 300)]);
  wb_kv_set_json('sys.log', array_slice($log, 0, 500));
}

// ------------------------------------------------------------------ integrations & analytics

/** Exported defaults (build-config.php) overridden in /admin → Integrations. */
function wb_integrations(): array {
  $saved = wb_kv_json('sys.integrations', []);
  return array_merge(['gaId' => (string)wb_config('gaId', ''), 'gtmId' => (string)wb_config('gtmId', ''), 'webhookUrl' => (string)wb_config('webhookUrl', ''), 'telegramToken' => '', 'telegramChat' => ''], is_array($saved) ? $saved : []);
}

function wb_analytics_head(): string {
  $i = wb_integrations();
  $out = '';
  if (preg_match('/^GTM-[A-Z0-9]{4,}$/', $i['gtmId'])) {
    $id = $i['gtmId'];
    $out .= "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','$id');<\/script>\\n";
  }
  if (preg_match('/^G-[A-Z0-9]{4,}$/', $i['gaId'])) {
    $id = $i['gaId'];
    $out .= "<script async src=\\"https://www.googletagmanager.com/gtag/js?id=$id\\"><\/script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','$id',{anonymize_ip:true});<\/script>\\n";
  }
  return $out;
}

function wb_analytics_body(): string {
  $id = wb_integrations()['gtmId'];
  return preg_match('/^GTM-[A-Z0-9]{4,}$/', $id) ? '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=' . $id . '" height="0" width="0" style="display:none;visibility:hidden" title="GTM"></iframe></noscript>' : '';
}

/** Forward a lead to Telegram and/or a webhook. Failures never block the visitor. */
function wb_forward_lead(string $form, array $data): array {
  $i = wb_integrations();
  $res = [];
  $text = '📩 ' . wb_config('name') . ' — ' . $form . "\\n" . implode("\\n", array_map(fn($k, $v) => $k . ': ' . $v, array_keys($data), $data));
  $post = function (string $url, string $body, string $type) {
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: $type\\r\\n", 'content' => $body, 'timeout' => 5, 'ignore_errors' => true]]);
    $r = @file_get_contents($url, false, $ctx);
    return $r !== false;
  };
  if ($i['telegramToken'] !== '' && $i['telegramChat'] !== '' && preg_match('/^\\d+:[\\w-]{20,}$/', $i['telegramToken'])) {
    $res['telegram'] = $post('https://api.telegram.org/bot' . $i['telegramToken'] . '/sendMessage', http_build_query(['chat_id' => $i['telegramChat'], 'text' => mb_substr($text, 0, 4000)]), 'application/x-www-form-urlencoded');
  }
  if (preg_match('~^https://~', $i['webhookUrl'])) {
    $res['webhook'] = $post($i['webhookUrl'], json_encode(['site' => wb_config('name'), 'form' => $form, 'data' => $data, 'createdAt' => gmdate('c')], JSON_UNESCAPED_UNICODE), 'application/json');
  }
  return $res;
}

function wb_security_headers(): void {
  header('X-Content-Type-Options: nosniff');
  header('Referrer-Policy: strict-origin-when-cross-origin');
  header('X-Frame-Options: SAMEORIGIN');
}
`,br=`<?php
/** webstudio Baddyy — form endpoint: CSRF, honeypot, time-trap, rate limit, server-side validation. */
declare(strict_types=1);
define('WB_ROOT', dirname(__DIR__));
require WB_ROOT . '/inc/bootstrap.php';
wb_security_headers();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function wb_reply(int $code, array $body): never { http_response_code($code); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') wb_reply(405, ['ok' => false, 'error' => 'method']);
if (!wb_csrf_check($_POST['_csrf'] ?? null)) wb_reply(403, ['ok' => false, 'error' => 'csrf']);

// Same-origin check (defence in depth on top of the CSRF token).
// Compare host AND port: HTTP_HOST carries the port on non-default ports (e.g. 127.0.0.1:8080).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $o = parse_url($origin);
  $originHost = strtolower(($o['host'] ?? '') . (isset($o['port']) ? ':' . $o['port'] : ''));
  $selfHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
  $strip = fn(string $h, string $scheme) => preg_replace($scheme === 'https' ? '/:443$/' : '/:80$/', '', $h);
  if ($strip($originHost, $o['scheme'] ?? 'http') !== $strip($selfHost, $o['scheme'] ?? 'http')) wb_reply(403, ['ok' => false, 'error' => 'origin']);
}

// Anti-spam: honeypot must stay empty; humans need at least 3 s; tokens older than 1 day are rejected.
if (trim((string)($_POST['website'] ?? '')) !== '') wb_reply(200, ['ok' => true]); // silently drop bots
$ts = (int)($_POST['_ts'] ?? 0);
if ($ts <= 0 || time() - $ts < 3 || time() - $ts > 86400) wb_reply(422, ['ok' => false, 'error' => 'timing']);
if (!wb_store()->hit('form:' . wb_ip_hash(), 3600, 10)) wb_reply(429, ['ok' => false, 'error' => 'rate']);

$formId = (string)($_POST['_form'] ?? '');
$form = null;
foreach ((wb_json('forms.json') ?? []) as $f) if ($f['id'] === $formId) $form = $f;
if (!$form) wb_reply(404, ['ok' => false, 'error' => 'form']);

$data = [];
foreach ($form['fields'] as $f) {
  $name = $f['name'];
  $v = $_POST[$name] ?? '';
  if ($f['type'] === 'checkbox') $v = !empty($v) ? 'yes' : '';
  $v = is_string($v) ? trim($v) : '';
  if (mb_strlen($v) > (int)($f['maxLength'] ?? 2000)) wb_reply(422, ['ok' => false, 'error' => 'too_long', 'field' => $name]);
  if (!empty($f['required']) && $v === '') wb_reply(422, ['ok' => false, 'error' => 'required', 'field' => $name]);
  if ($f['type'] === 'date' && $v !== '') {
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $v);
    if (!$date || $date->format('Y-m-d') !== $v) wb_reply(422, ['ok' => false, 'error' => 'date', 'field' => $name]);
  }
  if ($f['type'] === 'email' && $v !== '' && !filter_var($v, FILTER_VALIDATE_EMAIL)) wb_reply(422, ['ok' => false, 'error' => 'email', 'field' => $name]);
  if ($f['type'] === 'select' && $v !== '' && !in_array($v, $f['options'] ?? [], true)) wb_reply(422, ['ok' => false, 'error' => 'option', 'field' => $name]);
  $data[$name] = $v;
}
// Links in every field are a strong spam signal.
if (preg_match_all('~https?://~i', implode(' ', $data)) > 3) wb_reply(422, ['ok' => false, 'error' => 'spam']);

wb_store()->addLead($formId, $data);
wb_forward_lead($formId, $data);

$to = (string)($form['notifyEmail'] ?? '');
if ($to !== '' && filter_var($to, FILTER_VALIDATE_EMAIL) && function_exists('mail')) {
  $lines = [];
  foreach ($data as $k => $v) $lines[] = $k . ': ' . str_replace(["\\r", "\\n"], ' ', $v);
  $host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
  @mail($to, '=?UTF-8?B?' . base64_encode('New request: ' . wb_config('name')) . '?=', implode("\\n", $lines), 'From: noreply@' . $host . "\\r\\nContent-Type: text/plain; charset=UTF-8");
}
wb_reply(200, ['ok' => true]);
`,yr=`<?php
/** webstudio Baddyy — dynamic sitemap (includes items added in /admin). */
declare(strict_types=1);
define('WB_ROOT', __DIR__);
require WB_ROOT . '/inc/bootstrap.php';
header('Content-Type: application/xml; charset=utf-8');
$base = rtrim((string)wb_config('baseUrl'), '/');
$locales = wb_config('locales');
$def = wb_config('defaultLocale');
$prefix = fn(string $l) => $l === $def ? '' : '/' . $l;
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\\n";
$emit = function (array $paths) use ($base) {
  foreach ($paths as $l => $p) {
    echo "  <url>\\n    <loc>" . wb_e($base . $p) . "</loc>\\n";
    if (count($paths) > 1) foreach ($paths as $al => $ap) echo '    <xhtml:link rel="alternate" hreflang="' . wb_e($al) . '" href="' . wb_e($base . $ap) . "\\"/>\\n";
    echo "  </url>\\n";
  }
};
foreach ((wb_json('pages.json') ?? []) as $pg) {
  if (!empty($pg['noindex'])) continue;
  $paths = [];
  foreach ($locales as $l) $paths[$l] = $prefix($l) . ($pg['slug'] === '' ? '/' : '/' . $pg['slug'] . '/');
  $emit($paths);
}
foreach ((wb_json('collections.json') ?? []) as $c) {
  if ($c['kind'] === 'generic') continue;
  foreach (wb_store()->items($c['id']) as $it) {
    if (!empty($it['draft'])) continue;
    $paths = [];
    foreach ($locales as $l) $paths[$l] = wb_item_url($c['id'], $it['slug'], $l);
    $emit($paths);
  }
}
echo "</urlset>\\n";
`,Yt=`Require all denied
`;function wr(e,n,s){return`<?php define('WB_ROOT', ${e===0?"__DIR__":`dirname(__DIR__, ${e})`}); define('WB_LOCALE', ${te(n)}); require WB_ROOT . '/inc/bootstrap.php'; wb_security_headers();${s?" wb_csrf_token(); header('Cache-Control: no-store');":""} ?>
`}function vr(e,n,s,a){const r=a.meta.defaultLocale,i=Ge(a,M(n.title,s,r)),o=Fe(i),d=Fe(M(n.description,s,r)),p=`${n.id}.${s}`,c=`<?= wb_e(wb_seo(${te(`${p}.title`)}, ${te(i)})) ?>`,l=`<?= wb_e(wb_seo(${te(`${p}.description`)}, ${te(M(n.description,s,r))})) ?>`,[u,...m]=e.split("</head>");let y=u.replace(`<title>${o}</title>`,`<title>${c}</title>`).replace(`<meta property="og:title" content="${o}">`,`<meta property="og:title" content="${c}">`);d&&(y=y.replace(`<meta name="description" content="${d}">`,`<meta name="description" content="${l}">`).replace(`<meta property="og:description" content="${d}">`,`<meta property="og:description" content="${l}">`));const f=m.join("</head>").replace(/<body([^>]*)>/,`<body$1>
<?= wb_analytics_body() ?>`);return`${y}<?= wb_analytics_head() ?>
</head>${f}`}function $r(e,n,s,a){const r=new Map;for(const d of e.pages)for(const p of d.sections)r.set(p.id,p.type);e.layout.header&&r.set(e.layout.header.id,"header"),e.layout.footer&&r.set(e.layout.footer.id,"footer");const i=/wb_t(_raw)?\('((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\)/g,o=d=>d.replace(/\\'/g,"'").replace(/\\\\/g,"\\");for(const d of n.matchAll(i)){const p=o(d[2]);if(a.has(p))continue;const[,c="",...l]=p.split("."),u=l.slice(0,-1).join("."),m=r.get(c),y=`${m?pe[m].label.en:c} → ${u}`;a.set(p,{key:p,page:s.page.slug,locale:s.locale,label:y,default:o(d[3]),multiline:!!d[1]})}}function kr(e,n,s,a,r){const i={id:`${n}-item`,slug:`${n}/item`,title:{[s]:"%%WB_TITLE%%"},description:{[s]:"%%WB_DESC%%"},noindex:!1,sections:[]};let o=ve(e,i,{target:"php",locale:s,cssHref:"/assets/site.css",jsHref:"/assets/site.js"});o=o.replace(/<link rel="canonical"[^>]*>\n?/,"").replace(/<link rel="alternate"[^>]*>\n?/g,"").replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g,""),o=o.replaceAll("%%WB_TITLE%%","<?= wb_e($it['title'] ?? '') ?>").replaceAll("%%WB_DESC%%","<?= wb_e($it['summary'] ?? '') ?>");const d=e.pages.find(m=>m.slug===n),p=(s===e.meta.defaultLocale?"":`/${s}`)+`/${n}/`,c=`<article class="wb-section bg-background py-(--wb-space-lg) text-text"><div class="mx-auto w-full max-w-(--wb-container) px-5 sm:px-8 max-w-3xl">
<nav class="mb-6 text-sm text-muted" aria-label="Breadcrumb"><a class="hover:underline" href="${p}">${Fe(M(d?.title??e.collections.find(m=>m.id===n)?.label,s,e.meta.defaultLocale))}</a></nav>
<?php if (!empty($it['publishedAt'])): ?><p class="text-sm font-semibold uppercase tracking-wider text-muted"><time datetime="<?= wb_e($it['publishedAt']) ?>"><?= wb_e($it['publishedAt']) ?></time></p><?php endif; ?>
<?php if (!empty($it['category'])): ?><p class="text-sm font-semibold uppercase tracking-wider text-accent"><?= wb_e($it['category']) ?></p><?php endif; ?>
<h1 class="mt-2 font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl"><?= wb_e($it['title'] ?? '') ?></h1>
<?php if (!empty($it['image']['src'])): ?><img class="mt-8 h-auto w-full rounded-(--wb-radius) object-cover" src="<?= wb_e($it['image']['src']) ?>" alt="<?= wb_e($it['image']['alt'] ?: ($it['title'] ?? '')) ?>" width="<?= (int)$it['image']['width'] ?>" height="<?= (int)$it['image']['height'] ?>" fetchpriority="high"><?php endif; ?>
<?php if (!empty($it['price'])): ?><p class="mt-6 text-2xl font-bold"><?= wb_e($it['price']) ?></p><?php endif; ?>
<?php if (!empty($it['cta']['label']) && !empty($it['cta']['href'])): ?><p class="mt-6"><a class="wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110" href="<?= wb_e($it['cta']['href']) ?>"><?= wb_e($it['cta']['label']) ?></a></p><?php endif; ?>
<div class="mt-8 space-y-5 text-lg leading-relaxed"><?= wb_article($it['body'] ?? ($it['summary'] ?? '')) ?></div>
<?php if (!empty($it['cta']['label']) && !empty($it['cta']['href'])): ?><p class="mt-8"><a class="wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5" href="<?= wb_e($it['cta']['href']) ?>"><?= wb_e($it['cta']['label']) ?></a></p><?php endif; ?>
<p class="mt-10"><a class="inline-flex min-h-11 items-center font-semibold text-primary hover:underline" href="${p}">← ${Fe(M(d?.title??e.collections.find(m=>m.id===n)?.label,s,e.meta.defaultLocale))}</a></p>
</div></article>`;o=o.replace('<main id="main"></main>',`<main id="main">${c}</main>`);for(const m of e.meta.locales){const y=m===e.meta.defaultLocale?"":`/${m}`;o=o.replaceAll(`href="${y}/${n}/item/"`,`href="<?= wb_e(wb_item_url(${te(n)}, $it['slug'], ${te(m)})) ?>"`)}const l=e.collections.find(m=>m.id===n)?.kind==="posts"?"Article":"Product";return o=o.replace("</head>",`<?php if ($base = rtrim((string)wb_config('baseUrl'), '/')): ?><link rel="canonical" href="<?= wb_e($base . $it['_url']) ?>"><?php endif; ?>
<script type="application/ld+json"><?= json_encode(array_filter(['@context' => 'https://schema.org', '@type' => '${l}', '${l==="Article"?"headline":"name"}' => $it['title'] ?? '', 'description' => $it['summary'] ?? null, 'datePublished' => ${l==="Article"?"$it['publishedAt'] ?? null":"null"}, 'image' => !empty($it['image']['src']) ? rtrim((string)wb_config('baseUrl'), '/') . $it['image']['src'] : null]), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?><\/script>
</head>`),o=o.replace('<meta property="og:type" content="website">','<meta property="og:type" content="article">'),`<?php define('WB_ROOT', dirname(__DIR__, ${a})); define('WB_LOCALE', ${te(s)}); require WB_ROOT . '/inc/bootstrap.php'; wb_security_headers();
$it = wb_item(${te(n)}, (string)($_GET['slug'] ?? ''));
if (!$it) { http_response_code(404); require WB_ROOT . '/404.php'; exit; }
function wb_article(string $text): string {
  $out = '';
  foreach (preg_split('/\\n{2,}/', trim($text)) ?: [] as $b) {
    if (preg_match('/^##\\s+(.+)$/', $b, $m)) { $id = trim((string)preg_replace('/[^a-z0-9]+/', '-', strtolower($m[1])), '-'); $out .= '<h2 id="' . wb_e($id) . '" class="mt-10 font-heading text-2xl font-semibold">' . wb_e($m[1]) . '</h2>'; }
    else $out .= '<p>' . nl2br(wb_e($b), false) . '</p>';
  }
  return $out;
}
?>
`+Sr(r?o.replace("</body>",`${Nt}
</body>`):o)}const Sr=e=>e.replace("</head>",`<?= wb_analytics_head() ?>
</head>`).replace(/<body([^>]*)>/,`<body$1>
<?= wb_analytics_body() ?>`);function _r(e,n){const s=new Map,a=new Map,r=n.random??jn;for(const c of kn(e,"php").filter(l=>!l.detail)){const l=Sn(e,c,"php"),u=l.split("/").length-1;let m=ve(e,c.page,{target:"php",locale:c.locale,cssHref:"/assets/site.css",jsHref:"/assets/site.js"});$r(e,m,c,a),m=vr(m,c.page,c.locale,e),n.badge&&(m=m.replace("</body>",`${Nt}
</body>`)),s.set(l,wr(u,c.locale,m.includes("wb_csrf_token()"))+m)}for(const c of e.collections.filter(l=>l.kind!=="generic"))for(const l of e.meta.locales){const u=l===e.meta.defaultLocale?"":`${l}/`,m=u?2:1;s.set(`${u}${c.id}/item.php`,kr(e,c.id,l,m,n.badge))}const i=ve(e,_n(e),{target:"php",cssHref:"/assets/site.css",jsHref:"/assets/site.js"});s.set("404.php",`<?php if (!defined('WB_ROOT')) { define('WB_ROOT', __DIR__); require WB_ROOT . '/inc/bootstrap.php'; } http_response_code(404); ?>
`+i),s.set("inc/bootstrap.php",xr),s.set("inc/.htaccess",Yt),s.set("api/form.php",br),s.set("sitemap.php",yr),s.set("assets/site.css",wt(e)),s.set("assets/site.js",Lt),s.set("THIRD_PARTY_NOTICES.txt",jt);for(const[c,l]of Tt(e))s.set(c,l);s.set("favicon.svg",Ct(e)),s.set("manifest.webmanifest",At(e)),s.set("robots.txt",Ln(e,{admin:n.admin,extraDisallow:["/data/","/inc/","/api/"]}));const o=r(16),d=ss(o),p={name:e.meta.name,baseUrl:e.meta.baseUrl,locales:e.meta.locales,defaultLocale:e.meta.defaultLocale,backupsKeep:e.admin.backupsKeep,adminPreset:e.admin.preset,adminBrand:n.adminBrand||"webstudio Baddyy",adminLocale:e.meta.locales.includes("ru")&&e.meta.defaultLocale==="ru"||e.meta.defaultLocale==="ru"?"ru":"en",gaId:e.integrations.gaId,gtmId:e.integrations.gtmId,webhookUrl:e.integrations.webhookUrl};return s.set("data/build-config.php",`<?php
// Generated settings. Replaced with each site build.
return ${pt(p)};
`),s.set("data/config.php",`<?php
// Installation credentials. Keep this file private and preserve it on update.
return ${pt({secret:r(32),setupTokenHash:d})};
`),s.set("data/.htaccess",Yt),s.set("data/texts.json",JSON.stringify([...a.values()],null,1)),s.set("data/pages.json",JSON.stringify(e.pages.map(c=>({id:c.id,slug:c.slug,title:c.title,description:c.description,noindex:c.noindex})),null,1)),s.set("data/collections.json",JSON.stringify(e.collections,null,1)),s.set("data/forms.json",JSON.stringify(e.forms,null,1)),s.set("data/site.json",Ue(e)),n.admin&&s.set("admin/index.php",fr),s.set(".htaccess",Lr(e)),s.set("README.md",`# ${e.meta.name} — PHP export

Exported by **webstudio Baddyy**. Requirements: PHP 8.1+ (pdo_sqlite recommended; without it data is stored in data/store.json), Apache with mod_rewrite (nginx: see webstudio Baddyy → Publish wizard).

1. Upload all files to the web root.
2. Make \`data/\` writable by PHP (\`chmod 750 data\`).
${n.admin?`3. Open https://your-domain/admin/ and enter the one-time setup token shown in webstudio Baddyy after export, then create the administrator.
`:""}
Forms are protected by a CSRF token, a honeypot field, a time trap and a rate limit (10 requests/hour/IP). Leads are stored in the database${n.admin?" and listed in /admin":""}.
`),{files:s,secrets:n.admin?[{label:"/admin setup token",value:o}]:[],notes:n.admin?[]:["Admin panel not included (enable it in project settings — Studio plan)."]}}function pt(e,n="  "){return Array.isArray(e)?`[${e.map(s=>pt(s,n)).join(", ")}]`:e&&typeof e=="object"?`[
${Object.entries(e).map(([s,a])=>`${n}${te(s)} => ${pt(a,n+"  ")}`).join(`,
`)}
${n.slice(2)}]`:typeof e=="number"?String(e):typeof e=="boolean"?e?"true":"false":te(String(e??""))}function Lr(e){const n=e.collections.filter(a=>a.kind!=="generic").map(a=>a.id).join("|"),s=e.meta.locales.filter(a=>a!==e.meta.defaultLocale).join("|");return`# webstudio Baddyy — Apache rules for the PHP export
Options -Indexes
DirectoryIndex index.php index.html
ErrorDocument 404 /404.php
<IfModule mod_rewrite.c>
  RewriteEngine On
  # Uncomment after HTTPS works (see Publish wizard):
  # RewriteCond %{HTTPS} off
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  RewriteRule ^(data|inc)(/|$) - [F,L]
  RewriteRule ^sitemap\\.xml$ sitemap.php [L]
${n&&s?`  RewriteRule ^(${s})/(${n})/([a-z0-9-]+)/?$ $1/$2/item.php?slug=$3 [L,QSA]
`:""}${n?`  RewriteRule ^(${n})/([a-z0-9-]+)/?$ $1/item.php?slug=$2 [L,QSA]
`:""}</IfModule>
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  <FilesMatch "\\.(css|js|svg|png|jpe?g|webp|avif|woff2)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
<FilesMatch "\\.(sqlite|bak|json|md)$">
  Require all denied
</FilesMatch>
<Files "manifest.webmanifest">
  Require all granted
</Files>
`}function ss(e){const n=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],s=new TextEncoder().encode(e),a=s.length,r=new Uint8Array(a+9+63>>6<<6);r.set(s),r[a]=128;const i=new DataView(r.buffer);i.setUint32(r.length-4,a*8),i.setUint32(r.length-8,Math.floor(a*8/2**32));const o=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],d=new Uint32Array(64),p=(c,l)=>c>>>l|c<<32-l;for(let c=0;c<r.length;c+=64){for(let w=0;w<16;w++)d[w]=i.getUint32(c+w*4);for(let w=16;w<64;w++){const k=p(d[w-15],7)^p(d[w-15],18)^d[w-15]>>>3,v=p(d[w-2],17)^p(d[w-2],19)^d[w-2]>>>10;d[w]=d[w-16]+k+d[w-7]+v>>>0}let[l,u,m,y,f,h,g,b]=o;for(let w=0;w<64;w++){const k=b+(p(f,6)^p(f,11)^p(f,25))+(f&h^~f&g)+n[w]+d[w]>>>0,v=(p(l,2)^p(l,13)^p(l,22))+(l&u^l&m^u&m)>>>0;b=g,g=h,h=f,f=y+k>>>0,y=m,m=u,u=l,l=k+v>>>0}o[0]=o[0]+l>>>0,o[1]=o[1]+u>>>0,o[2]=o[2]+m>>>0,o[3]=o[3]+y>>>0,o[4]=o[4]+f>>>0,o[5]=o[5]+h>>>0,o[6]=o[6]+g>>>0,o[7]=o[7]+b>>>0}return o.map(c=>c.toString(16).padStart(8,"0")).join("")}const jr=Object.assign({"../core/art.ts":Bi,"../core/demo.ts":Ui,"../core/ids.ts":Hi,"../core/render/context.ts":qi,"../core/render/page.ts":Wi,"../core/render/vnode.ts":Vi,"../core/schema.ts":Gi,"../core/sections/columns.ts":Ji,"../core/sections/form-action.ts":Xi,"../core/sections/kit.ts":Yi,"../core/sections/library.ts":Ki,"../core/sections/library2.ts":Zi,"../core/sections/registry.ts":Qi,"../core/sections/selection.ts":er,"../core/sections/variants.ts":tr,"../core/tokens.ts":nr}),ee={next:"16.4.6",react:"19.3.1","react-dom":"19.3.1",zod:"4.6.7","server-only":"0.0.1",tailwindcss:"4.3.5","@tailwindcss/postcss":"4.3.5",typescript:"5.9.3","@types/react":"19.3.3","@types/react-dom":"19.3.0","@types/node":"22.19.17"},Tr=`body{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F5F6FA;color:#111827}a{color:#4338CA}
.adm-top{display:flex;gap:1rem;align-items:center;padding:.75rem 1.25rem;background:#111827;color:#fff}.adm-top .muted{color:#C7CBD6}.adm-right{margin-left:auto}
.adm-wrap{display:flex;min-height:calc(100vh - 52px)}.adm-side{width:220px;flex-shrink:0;background:#fff;border-right:1px solid #E5E7EB;padding:1rem .5rem;display:flex;flex-direction:column;gap:2px}
.adm-side a{padding:.55rem .75rem;border-radius:8px;text-decoration:none;color:#111827}.adm-side a[aria-current]{background:#EEF2FF;color:#3730A3;font-weight:600}
.adm-main{flex:1;padding:1.5rem;max-width:1100px}.adm-main.narrow{max-width:420px;margin:8vh auto;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgb(0 0 0/.08)}
h1{font-size:1.5rem;margin:0 0 1rem}h2{font-size:1.1rem;margin:1.5rem 0 .5rem}.card{background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:1rem 1.25rem;margin:1rem 0}
legend{font-weight:700;text-transform:capitalize}label{display:block;font-weight:600;font-size:.85rem;margin:.75rem 0 .25rem}
input,textarea,select{width:100%;box-sizing:border-box;padding:.55rem .7rem;border:1px solid #D1D5DB;border-radius:8px;font:inherit;background:#fff}textarea{min-height:5rem}
button,.btn{display:inline-block;margin-top:1rem;padding:.6rem 1.1rem;border:0;border-radius:8px;background:#4338CA;color:#fff;font:600 14px system-ui;cursor:pointer;text-decoration:none}
button.small{margin:0;padding:.35rem .7rem}button.danger{margin:0;background:#B42318}button.alt{background:#0E7490}.muted-btn{background:#6B7280}button.link{background:none;color:#C7CBD6;padding:0;margin:0;text-decoration:underline}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;margin-top:1rem}th,td{text-align:left;padding:.6rem .75rem;border-bottom:1px solid #F0F1F4;vertical-align:top;font-size:.9rem}
th{background:#F9FAFB;font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:#4B5563}td form{display:flex;gap:.4rem;align-items:center}td input,td select{width:auto}
.muted{color:#6B7280;font-size:.85rem}.flash{background:#ECFDF3;color:#067647;padding:.6rem 1rem;border-radius:8px}.err{background:#FEF3F2;color:#B42318;padding:.6rem 1rem;border-radius:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.stat{font-size:2rem;font-weight:700}.pill{display:inline-block;margin:0 .25rem .25rem 0;padding:.1rem .55rem;border-radius:99px;background:#EEF2FF;color:#3730A3;font-size:.75rem;font-weight:600;text-decoration:none}.pill.draft{background:#FEF0C7;color:#93370D}
@media(max-width:760px){.adm-wrap{flex-direction:column}.adm-side{width:auto;flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid #E5E7EB}}
`,Cr=`import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 text-center">
      <h1 className="font-heading text-4xl font-bold">404</h1>
      <p className="mt-4 text-lg text-muted">The page you are looking for does not exist.</p>
      <Link className="mt-8 inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary" href="/">Home page</Link>
    </main>
  );
}
`;function Ar(e,n){const s=new Map,a=n.random??jn;for(const[d,p]of Object.entries(jr))s.set(`lib/core/${d.replace(/^\.\.\/core\//,"")}`,p);s.set("lib/react.tsx",pr),s.set("lib/content.ts",lr),s.set("lib/auth.ts",or),s.set("lib/route.ts",mr),s.set("lib/leads.ts",dr);const r=a(16);s.set("lib/config.ts",`// Generated by webstudio Baddyy.
export interface SiteConfig { badge: boolean; admin: boolean; setupTokenHash: string; backupsKeep: number; adminPreset: 'landing' | 'catalog' | 'blog'; adminBrand: string; adminLocale: 'en' | 'ru' }

export const CONFIG: SiteConfig = ${JSON.stringify({badge:n.badge,admin:n.admin,setupTokenHash:ss(r),backupsKeep:e.admin.backupsKeep,adminPreset:e.admin.preset,adminBrand:n.adminBrand||"webstudio Baddyy",adminLocale:e.meta.defaultLocale==="ru"?"ru":"en"},null,2)};
`),s.set("app/globals.css",Qn.replace('@source "../../core";','@source "../lib/core";').replace('@source "./site.js";','@source "../public/site.js";')),s.set("app/(site)/[[...slug]]/layout.tsx",hr),s.set("app/(site)/[[...slug]]/page.tsx",gr.replace("// %%WB_RENDER_MODE%%",n.admin?"export const dynamic = 'force-dynamic';":"export const dynamic = 'force-static';")),s.set("app/(site)/[[...slug]]/not-found.tsx",Cr),s.set("app/api/lead/route.ts",cr);const[i,o]=Nr(ur);s.set("app/sitemap.ts",i),s.set("app/robots.ts",o),n.admin&&(s.set("app/(admin)/admin/layout.tsx",ir),s.set("app/(admin)/admin/page.tsx",rr),s.set("app/(admin)/admin/actions.ts",sr),s.set("app/(admin)/admin/admin.css",Tr),s.set("app/(admin)/admin/leads.csv/route.ts",ar)),s.set("content/site.json",Ue(e)),s.set("public/site.js",Lt),s.set("THIRD_PARTY_NOTICES.txt",jt),s.set("public/favicon.svg",Ct(e)),s.set("public/manifest.webmanifest",At(e));for(const[d,p]of Tt(e))s.set(`public/${d}`,p);addAetherToNext(s,e);return s.set("package.json",JSON.stringify({name:e.meta.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"site",private:!0,version:"1.0.0",scripts:{dev:"next dev",build:"next build",start:"next start",typecheck:"tsc --noEmit"},dependencies:{next:ee.next,react:ee.react,"react-dom":ee["react-dom"],zod:ee.zod,"server-only":ee["server-only"]},devDependencies:{tailwindcss:ee.tailwindcss,"@tailwindcss/postcss":ee["@tailwindcss/postcss"],typescript:ee.typescript,"@types/react":ee["@types/react"],"@types/react-dom":ee["@types/react-dom"],"@types/node":ee["@types/node"]},engines:{node:">=20.9"}},null,2)+`
`),s.set("tsconfig.json",JSON.stringify({compilerOptions:{target:"ES2022",lib:["dom","dom.iterable","ES2023"],allowJs:!1,skipLibCheck:!0,strict:!0,noEmit:!0,esModuleInterop:!0,module:"esnext",moduleResolution:"bundler",resolveJsonModule:!0,isolatedModules:!0,jsx:"react-jsx",incremental:!0,noUncheckedIndexedAccess:!0,plugins:[{name:"next"}],paths:{"@/*":["./*"]}},include:["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts"],exclude:["node_modules"]},null,2)+`
`),s.set("next-env.d.ts",`/// <reference types="next" />
/// <reference types="next/image-types/global" />
`),s.set("postcss.config.mjs",`export default { plugins: { '@tailwindcss/postcss': {} } };
`),s.set("next.config.ts",`import type { NextConfig } from 'next';

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  // The exported project is self-contained: never infer a parent folder as the workspace root.
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  async headers() {
    return [
      { source: '/:path*', headers: security },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    ];
  },
};

export default config;
`),s.set(".gitignore",`node_modules
.next
out
data/
*.tsbuildinfo
next-env.d.ts
.env*.local
`),s.set(".env.example",`# Optional: 32+ character secret for admin session cookies (otherwise generated into data/secret.key)
WB_SECRET=
# Where runtime data lives (content edits, leads, users, backups). Must be persistent.
WB_DATA_DIR=./data
`),s.set("Dockerfile",`FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app ./
VOLUME ["/app/data"]
EXPOSE 3000
CMD ["npm", "start"]
`),s.set("README.md",`# ${e.meta.name} — Next.js export

Generated by **webstudio Baddyy**: Next.js ${ee.next} (App Router) + TypeScript + Tailwind CSS v4.

\`\`\`bash
npm install
npm run build
npm start   # http://localhost:3000
\`\`\`

- Content: \`content/site.json\` (the same site.json as in webstudio Baddyy). Runtime edits from /admin go to \`data/content.json\` with automatic backups.
- SEO: Metadata API (title, description, canonical, hreflang, Open Graph), \`/sitemap.xml\`, \`/robots.txt\` (closes /admin and /api), JSON-LD.
- Forms post to \`/api/lead\` (CSRF double-submit token, same-origin check, honeypot, time trap, rate limit, server-side validation).
${n.admin?`- Admin: open /admin and enter the one-time setup token shown in webstudio Baddyy after export. Roles: admin / editor. Change log, backups and integrations (GA4, GTM, Telegram, webhook) included.
- Hosting with /admin needs a persistent disk (VPS, Docker volume, Render, Fly.io). On read-only serverless hosting (e.g. Vercel) use the site without /admin or mount external storage.
`:""}`),{files:s,secrets:n.admin?[{label:"/admin setup token",value:r}]:[],notes:n.admin?["/admin needs a persistent disk (VPS / Docker volume)."]:[]}}function Nr(e){const n=e.slice(0,e.indexOf("export async function sitemap")),s=e.slice(e.indexOf("export async function sitemap"),e.indexOf("export async function robots")),a=e.slice(e.indexOf("export async function robots"));return[`${n}${s.replace("export async function sitemap","export default async function sitemap")}`,`import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/content';

${a.replace("export async function robots","export default async function robots")}`]}var Y=Uint8Array,Q=Uint16Array,Dt=Int32Array,Ot=new Y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ft=new Y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Kt=new Y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),as=function(e,n){for(var s=new Q(31),a=0;a<31;++a)s[a]=n+=1<<e[a-1];for(var r=new Dt(s[30]),a=1;a<30;++a)for(var i=s[a];i<s[a+1];++i)r[i]=i-s[a]<<5|a;return{b:s,r}},is=as(Ot,2),Er=is.b,mt=is.r;Er[28]=258,mt[258]=28;var Ir=as(Ft,0),Zt=Ir.r,ut=new Q(32768);for(var z=0;z<32768;++z){var he=(z&43690)>>1|(z&21845)<<1;he=(he&52428)>>2|(he&13107)<<2,he=(he&61680)>>4|(he&3855)<<4,ut[z]=((he&65280)>>8|(he&255)<<8)>>1}var De=(function(e,n,s){for(var a=e.length,r=0,i=new Q(n);r<a;++r)e[r]&&++i[e[r]-1];var o=new Q(n);for(r=1;r<n;++r)o[r]=o[r-1]+i[r-1]<<1;var d;if(s){d=new Q(1<<n);var p=15-n;for(r=0;r<a;++r)if(e[r])for(var c=r<<4|e[r],l=n-e[r],u=o[e[r]-1]++<<l,m=u|(1<<l)-1;u<=m;++u)d[ut[u]>>p]=c}else for(d=new Q(a),r=0;r<a;++r)e[r]&&(d[r]=ut[o[e[r]-1]++]>>15-e[r]);return d}),ke=new Y(288);for(var z=0;z<144;++z)ke[z]=8;for(var z=144;z<256;++z)ke[z]=9;for(var z=256;z<280;++z)ke[z]=7;for(var z=280;z<288;++z)ke[z]=8;var Xe=new Y(32);for(var z=0;z<32;++z)Xe[z]=5;var Rr=De(ke,9,0),Pr=De(Xe,5,0),rs=function(e){return(e+7)/8|0},os=function(e,n,s){return(s==null||s>e.length)&&(s=e.length),new Y(e.subarray(n,s))},Dr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ze=function(e,n,s){var a=new Error(n||Dr[e]);if(a.code=e,Error.captureStackTrace&&Error.captureStackTrace(a,Ze),!s)throw a;return a},de=function(e,n,s){s<<=n&7;var a=n/8|0;e[a]|=s,e[a+1]|=s>>8},Ee=function(e,n,s){s<<=n&7;var a=n/8|0;e[a]|=s,e[a+1]|=s>>8,e[a+2]|=s>>16},it=function(e,n){for(var s=[],a=0;a<e.length;++a)e[a]&&s.push({s:a,f:e[a]});var r=s.length,i=s.slice();if(!r)return{t:cs,l:0};if(r==1){var o=new Y(s[0].s+1);return o[s[0].s]=1,{t:o,l:1}}s.sort(function(S,D){return S.f-D.f}),s.push({s:-1,f:25001});var d=s[0],p=s[1],c=0,l=1,u=2;for(s[0]={s:-1,f:d.f+p.f,l:d,r:p};l!=r-1;)d=s[s[c].f<s[u].f?c++:u++],p=s[c!=l&&s[c].f<s[u].f?c++:u++],s[l++]={s:-1,f:d.f+p.f,l:d,r:p};for(var m=i[0].s,a=1;a<r;++a)i[a].s>m&&(m=i[a].s);var y=new Q(m+1),f=ht(s[l-1],y,0);if(f>n){var a=0,h=0,g=f-n,b=1<<g;for(i.sort(function(D,O){return y[O.s]-y[D.s]||D.f-O.f});a<r;++a){var w=i[a].s;if(y[w]>n)h+=b-(1<<f-y[w]),y[w]=n;else break}for(h>>=g;h>0;){var k=i[a].s;y[k]<n?h-=1<<n-y[k]++-1:++a}for(;a>=0&&h;--a){var v=i[a].s;y[v]==n&&(--y[v],++h)}f=n}return{t:new Y(y),l:f}},ht=function(e,n,s){return e.s==-1?Math.max(ht(e.l,n,s+1),ht(e.r,n,s+1)):n[e.s]=s},Qt=function(e){for(var n=e.length;n&&!e[--n];);for(var s=new Q(++n),a=0,r=e[0],i=1,o=function(p){s[a++]=p},d=1;d<=n;++d)if(e[d]==r&&d!=n)++i;else{if(!r&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(r),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(r);i=1,r=e[d]}return{c:s.subarray(0,a),n}},Ie=function(e,n){for(var s=0,a=0;a<n.length;++a)s+=e[a]*n[a];return s},ls=function(e,n,s){var a=s.length,r=rs(n+2);e[r]=a&255,e[r+1]=a>>8,e[r+2]=e[r]^255,e[r+3]=e[r+1]^255;for(var i=0;i<a;++i)e[r+i+4]=s[i];return(r+4+a)*8},en=function(e,n,s,a,r,i,o,d,p,c,l){de(n,l++,s),++r[256];for(var u=it(r,15),m=u.t,y=u.l,f=it(i,15),h=f.t,g=f.l,b=Qt(m),w=b.c,k=b.n,v=Qt(h),S=v.c,D=v.n,O=new Q(19),E=0;E<w.length;++E)++O[w[E]&31];for(var E=0;E<S.length;++E)++O[S[E]&31];for(var N=it(O,7),I=N.t,ne=N.l,W=19;W>4&&!I[Kt[W-1]];--W);var se=c+5<<3,J=Ie(r,ke)+Ie(i,Xe)+o,H=Ie(r,m)+Ie(i,h)+o+14+3*W+Ie(O,I)+2*O[16]+3*O[17]+7*O[18];if(p>=0&&se<=J&&se<=H)return ls(n,l,e.subarray(p,p+c));var oe,V,ae,ue;if(de(n,l,1+(H<J)),l+=2,H<J){oe=De(m,y,0),V=m,ae=De(h,g,0),ue=h;var tt=De(I,ne,0);de(n,l,k-257),de(n,l+5,D-1),de(n,l+10,W-4),l+=14;for(var E=0;E<W;++E)de(n,l+3*E,I[Kt[E]]);l+=3*W;for(var le=[w,S],Ne=0;Ne<2;++Ne)for(var Se=le[Ne],E=0;E<Se.length;++E){var ce=Se[E]&31;de(n,l,tt[ce]),l+=I[ce],ce>15&&(de(n,l,Se[E]>>5&127),l+=Se[E]>>12)}}else oe=Rr,V=ke,ae=Pr,ue=Xe;for(var E=0;E<d;++E){var X=a[E];if(X>255){var ce=X>>18&31;Ee(n,l,oe[ce+257]),l+=V[ce+257],ce>7&&(de(n,l,X>>23&31),l+=Ot[ce]);var _e=X&31;Ee(n,l,ae[_e]),l+=ue[_e],_e>3&&(Ee(n,l,X>>5&8191),l+=Ft[_e])}else Ee(n,l,oe[X]),l+=V[X]}return Ee(n,l,oe[256]),l+V[256]},Or=new Dt([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),cs=new Y(0),Fr=function(e,n,s,a,r,i){var o=i.z||e.length,d=new Y(a+o+5*(1+Math.ceil(o/7e3))+r),p=d.subarray(a,d.length-r),c=i.l,l=(i.r||0)&7;if(n){l&&(p[0]=i.r>>3);for(var u=Or[n-1],m=u>>13,y=u&8191,f=(1<<s)-1,h=i.p||new Q(32768),g=i.h||new Q(f+1),b=Math.ceil(s/3),w=2*b,k=function(at){return(e[at]^e[at+1]<<b^e[at+2]<<w)&f},v=new Dt(25e3),S=new Q(288),D=new Q(32),O=0,E=0,N=i.i||0,I=0,ne=i.w||0,W=0;N+2<o;++N){var se=k(N),J=N&32767,H=g[se];if(h[J]=H,g[se]=J,ne<=N){var oe=o-N;if((O>7e3||I>24576)&&(oe>423||!c)){l=en(e,p,0,v,S,D,E,I,W,N-W,l),I=O=E=0,W=N;for(var V=0;V<286;++V)S[V]=0;for(var V=0;V<30;++V)D[V]=0}var ae=2,ue=0,tt=y,le=J-H&32767;if(oe>2&&se==k(N-le))for(var Ne=Math.min(m,oe)-1,Se=Math.min(32767,N),ce=Math.min(258,oe);le<=Se&&--tt&&J!=H;){if(e[N+ae]==e[N+ae-le]){for(var X=0;X<ce&&e[N+X]==e[N+X-le];++X);if(X>ae){if(ae=X,ue=le,X>Ne)break;for(var _e=Math.min(le,X-2),Mt=0,V=0;V<_e;++V){var nt=N-le+V&32767,ks=h[nt],Bt=nt-ks&32767;Bt>Mt&&(Mt=Bt,H=nt)}}}J=H,H=h[J],le+=J-H&32767}if(ue){v[I++]=268435456|mt[ae]<<18|Zt[ue];var Ut=mt[ae]&31,Ht=Zt[ue]&31;E+=Ot[Ut]+Ft[Ht],++S[257+Ut],++D[Ht],ne=N+ae,++O}else v[I++]=e[N],++S[e[N]]}}for(N=Math.max(N,ne);N<o;++N)v[I++]=e[N],++S[e[N]];l=en(e,p,c,v,S,D,E,I,W,N-W,l),c||(i.r=l&7|p[l/8|0]<<3,l-=7,i.h=g,i.p=h,i.i=N,i.w=ne)}else{for(var N=i.w||0;N<o+c;N+=65535){var st=N+65535;st>=o&&(p[l/8|0]=c,st=o),l=ls(p,l+1,e.subarray(N,st))}i.i=o}return os(d,0,a+rs(l)+r)},zr=(function(){for(var e=new Int32Array(256),n=0;n<256;++n){for(var s=n,a=9;--a;)s=(s&1&&-306674912)^s>>>1;e[n]=s}return e})(),Mr=function(){var e=-1;return{p:function(n){for(var s=e,a=0;a<n.length;++a)s=zr[s&255^n[a]]^s>>>8;e=s},d:function(){return~e}}},Br=function(e,n,s,a,r){if(!r&&(r={l:1},n.dictionary)){var i=n.dictionary.subarray(-32768),o=new Y(i.length+e.length);o.set(i),o.set(e,i.length),e=o,r.w=i.length}return Fr(e,n.level==null?6:n.level,n.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+n.mem,s,a,r)},ds=function(e,n){var s={};for(var a in e)s[a]=e[a];for(var a in n)s[a]=n[a];return s},G=function(e,n,s){for(;s;++n)e[n]=s,s>>>=8};function Ur(e,n){return Br(e,n||{},0,0)}var ps=function(e,n,s,a){for(var r in e){var i=e[r],o=n+r,d=a;Array.isArray(i)&&(d=ds(a,i[1]),i=i[0]),ArrayBuffer.isView(i)?s[o]=[i,d]:(s[o+="/"]=[new Y(0),d],ps(i,o,s,a))}},tn=typeof TextEncoder<"u"&&new TextEncoder,Hr=typeof TextDecoder<"u"&&new TextDecoder,qr=0;try{Hr.decode(cs,{stream:!0}),qr=1}catch{}function gt(e,n){var s;if(tn)return tn.encode(e);for(var a=e.length,r=new Y(e.length+(e.length>>1)),i=0,o=function(c){r[i++]=c},s=0;s<a;++s){if(i+5>r.length){var d=new Y(i+8+(a-s<<1));d.set(r),r=d}var p=e.charCodeAt(s);p<128||n?o(p):p<2048?(o(192|p>>6),o(128|p&63)):p>55295&&p<57344?(p=65536+(p&1047552)|e.charCodeAt(++s)&1023,o(240|p>>18),o(128|p>>12&63),o(128|p>>6&63),o(128|p&63)):(o(224|p>>12),o(128|p>>6&63),o(128|p&63))}return os(r,0,i)}var ft=function(e){var n=0;if(e)for(var s in e){var a=e[s].length;a>65535&&Ze(9),n+=a+4}return n},nn=function(e,n,s,a,r,i,o,d){var p=a.length,c=s.extra,l=d&&d.length,u=ft(c);G(e,n,o!=null?33639248:67324752),n+=4,o!=null&&(e[n++]=20,e[n++]=s.os),e[n]=20,n+=2,e[n++]=s.flag<<1|(i<0&&8),e[n++]=r&&8,e[n++]=s.compression&255,e[n++]=s.compression>>8;var m=new Date(s.mtime==null?Date.now():s.mtime),y=m.getFullYear()-1980;if((y<0||y>119)&&Ze(10),G(e,n,y<<25|m.getMonth()+1<<21|m.getDate()<<16|m.getHours()<<11|m.getMinutes()<<5|m.getSeconds()>>1),n+=4,i!=-1&&(G(e,n,s.crc),G(e,n+4,i<0?-i-2:i),G(e,n+8,s.size)),G(e,n+12,p),G(e,n+14,u),n+=16,o!=null&&(G(e,n,l),G(e,n+6,s.attrs),G(e,n+10,o),n+=14),e.set(a,n),n+=p,u)for(var f in c){var h=c[f],g=h.length;G(e,n,+f),G(e,n+2,g),e.set(h,n+4),n+=4+g}return l&&(e.set(d,n),n+=l),n},Wr=function(e,n,s,a,r){G(e,n,101010256),G(e,n+8,s),G(e,n+10,s),G(e,n+12,a),G(e,n+16,r)};function Vr(e,n){n||(n={});var s={},a=[];ps(e,"",s,n);var r=0,i=0;for(var o in s){var d=s[o],p=d[0],c=d[1],l=c.level==0?0:8,u=gt(o),m=u.length,y=c.comment,f=y&&gt(y),h=f&&f.length,g=ft(c.extra);m>65535&&Ze(11);var b=l?Ur(p,c):p,w=b.length,k=Mr();k.p(p),a.push(ds(c,{size:p.length,crc:k.d(),c:b,f:u,m:f,u:m!=o.length||f&&y.length!=h,o:r,compression:l})),r+=30+m+g+w,i+=76+2*(m+g)+(h||0)+w}for(var v=new Y(i+22),S=r,D=i-r,O=0;O<a.length;++O){var u=a[O];nn(v,u.o,u,u.f,u.u,u.c.length);var E=30+u.f.length+ft(u.extra);v.set(u.c,u.o+E),nn(v,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+E+(u.m?u.m.length:0)}return Wr(v,r,a.length,D,S),v}function ms(e,n=""){const s={},a=n?`${n.replace(/\/+$/,"")}/`:"";for(const[r,i]of[...e.entries()].sort(([o],[d])=>o.localeCompare(d))){if(r.startsWith("/")||/^[a-zA-Z]:/.test(r)||r.split(/[\\/]/).some(p=>p===".."||p==="."))throw new Error(`Unsafe path in export: ${r}`);const o=typeof i=="string"?gt(i):i,d=/\.(png|jpe?g|webp|avif|woff2?|zip|gz)$/i.test(r)?0:9;s[a+r]=[o,{level:d,mtime:new Date("2026-01-01T00:00:00Z")}]}return Vr(s)}function zt(e,n,s){const a=$e(e);if(a.length)throw new Cn(a);switch(n){case"html":return{files:ns(e,s),secrets:[],notes:[]};case"php":return _r(e,s);case"next":return Ar(e,s)}}function Gr(e,n,s,qaErrors){const a=zt(e,n,s),r=`${Tn(e.meta.name)}-${n}`;addExportPassport(a.files,{target:n,language:et()?"ru":"en",qaErrors});return{...a,zip:ms(a.files,r),fileName:`${r}.zip`}}function Jr(e,n,qaErrors){const s=zt(e,"php",n);s.files.delete("data/config.php"),s.files.set("README.md",`# PHP site update

Apply only to an existing Baddyy PHP site generated from this same project.
Back up the live site and its data directory before applying the update.
Extract this ZIP over the existing installation, without deleting existing files.
Keep data/config.php, the database or JSON store, and backups on the server.
The update replaces data/build-config.php with the settings of the new build.
On older installs this file takes precedence over the generated settings in
data/config.php. Credentials and live overrides stay on the server.
Reload the PHP workers (for example, PHP-FPM or Apache with mod_php) after
extraction to clear OPcache and load the new build.
This updates generated pages, assets and form definitions. Live collection items
and content overrides remain in the existing store. It does not migrate them or
remove files for deleted or renamed pages. Review those routes separately.
`);addExportPassport(s.files,{target:"php",language:et()?"ru":"en",qaErrors,update:true});const a=`${Tn(e.meta.name)}-php-update`;return{...s,secrets:[],zip:ms(s.files,a),fileName:`${a}.zip`}}const Xr=/^(?!-)[a-z0-9-]{1,63}(?<!-)$/,Yr=["co.uk","org.uk","ac.uk","com.au","net.au","co.id","or.id","com.br","co.jp","co.kr","com.cn","com.tr","com.mx","co.za","com.sg","co.in","com.ua","msk.ru","spb.ru"];function Kr(e){return e.trim().toLowerCase().replace(/^https?:\/\//,"").replace(/\/.*$/,"").replace(/:\d+$/,"").replace(/\.$/,"")}function us(e){const n=Kr(e),s=c=>({ok:!1,domain:n,apex:"",www:"",isSubdomain:!1,error:c});if(!n)return s("empty");if(n.length>253)return s("too_long");let a=n;try{a=new URL(`http://${n}`).hostname}catch{return s("invalid")}const r=a.split(".");if(r.length<2||!r.every(c=>Xr.test(c)))return s("invalid");if(/^\d+$/.test(r.at(-1)))return s("ip_not_allowed");const i=Yr.some(c=>a.endsWith(`.${c}`))?3:2,o=r.slice(-i).join("."),d=a.startsWith("www.")?a.slice(4):a,p=d!==o;return{ok:!0,domain:a,apex:o,www:p?d:`www.${o}`,isSubdomain:p}}const xt={"static-generic":{label:"Static hosting (any)",needsIp:!0},netlify:{label:"Netlify",apexA:["75.2.60.5"],cname:"<your-site>.netlify.app"},"cloudflare-pages":{label:"Cloudflare Pages",cname:"<your-project>.pages.dev"},"github-pages":{label:"GitHub Pages",apexA:["185.199.108.153","185.199.109.153","185.199.110.153","185.199.111.153"],cname:"<user>.github.io"},vercel:{label:"Vercel",apexA:["76.76.21.21"],cname:"cname.vercel-dns.com"},"shared-php":{label:"Shared PHP hosting (cPanel, Plesk…)",needsIp:!0},vps:{label:"VPS / own server (nginx, Docker)",needsIp:!0}};function Zr(e,n,s={}){const a=xt[n],r=[],i=[],o=(s.canonical??"www")==="www"&&!e.isSubdomain;if(e.isSubdomain){const p=e.domain.slice(0,-e.apex.length-1);return a.cname?i.push({type:"CNAME",name:p,value:a.cname}):s.ip&&i.push({type:"A",name:p,value:s.ip}),{records:i,canonical:`https://${e.domain}`,redirectFrom:"",notes:r}}const d=a.apexA??(s.ip?[s.ip]:[]);d.length||r.push("ip_required");for(const p of d)i.push({type:"A",name:"@",value:p});return s.ipv6&&a.needsIp&&i.push({type:"AAAA",name:"@",value:s.ipv6}),i.push(a.cname?{type:"CNAME",name:"www",value:a.cname}:{type:"CNAME",name:"www",value:`${e.apex}.`}),n==="cloudflare-pages"&&r.push("cloudflare_apex_flattening"),r.push("remove_conflicting_records","ttl_300_while_testing"),{records:i,canonical:o?`https://${e.www}`:`https://${e.apex}`,redirectFrom:o?e.apex:e.www,notes:r}}function Qr(e){const n=e.trim().split(".");return n.length===4&&n.every(s=>/^\d{1,3}$/.test(s)&&Number(s)<=255)}const hs={A:1,AAAA:28,CNAME:5,TXT:16};async function eo(e,n,s){const a=await e(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(n)}&type=${s}`,{headers:{Accept:"application/dns-json"}});if(!a.ok)throw new Error(`DoH HTTP ${a.status}`);const r=await a.json();return r.Status===3?[]:(r.Answer??[]).filter(i=>i.type===hs[s]||s==="A"&&i.type===5)}const sn=e=>e.replace(/\.$/,"").toLowerCase();async function to(e,n,s){return Promise.all(s.records.map(async a=>{const r=a.name==="@"?n:`${a.name}.${n}`;try{const o=(await eo(e,r,a.type)).filter(c=>c.type===hs[a.type]).map(c=>sn(c.data));if(!o.length)return{record:a,fqdn:r,found:o,status:"missing"};const d=sn(a.value),p=d.includes("<")?o.some(c=>c.endsWith(d.slice(d.indexOf(">")+1))):o.includes(d);return{record:a,fqdn:r,found:o,status:p?"ok":"mismatch"}}catch(i){return{record:a,fqdn:r,found:[],status:"error",error:i.message}}}))}async function an(e,n,s){const a=`https://${n}/`;try{const r=await e(a,s?{method:"GET",redirect:"manual"}:{method:"GET",mode:"no-cors"}),i=r.headers.get("location")??void 0;return{url:a,reachable:!0,status:r.status||void 0,redirectedTo:i}}catch(r){return{url:a,reachable:!1,error:r.message}}}const rt={html:["static-generic","netlify","cloudflare-pages","github-pages","vercel","shared-php","vps"],php:["shared-php","vps"],next:["vercel","vps"]};function no(e){const n=e.canonical.replace("https://","");return`# HTTPS + canonical host (${n}) — add to the top of .htaccess
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^${n.replace(/\./g,"\\.")}$ [NC]
RewriteRule ^ https://${n}%{REQUEST_URI} [L,R=301]
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"`}function so(e,n,s){const a=n.canonical.replace("https://",""),r=n.redirectFrom,i=s==="next"?"  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; proxy_set_header X-Forwarded-For $remote_addr; proxy_set_header X-Forwarded-Proto https; }":s==="php"?`  root /var/www/site;
  index index.php index.html;
  location ~ ^/(data|inc)/ { deny all; }
  location = /sitemap.xml { rewrite ^ /sitemap.php last; }
  location / { try_files $uri $uri/ @items; }
  location @items { rewrite ^/(?:([a-z]{2})/)?([a-z0-9-]+)/([a-z0-9-]+)/?$ /$1/$2/item.php?slug=$3 last; }
  location ~ \\.php$ { include fastcgi_params; fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name; fastcgi_pass unix:/run/php/php8.3-fpm.sock; }`:`  root /var/www/site;
  index index.html;
  error_page 404 /404.html;
  location / { try_files $uri $uri/ =404; }`;return`server { listen 80; server_name ${a}${r?" "+r:""}; return 301 https://${a}$request_uri; }
${r?`server { listen 443 ssl http2; server_name ${r}; ssl_certificate /etc/letsencrypt/live/${e.apex}/fullchain.pem; ssl_certificate_key /etc/letsencrypt/live/${e.apex}/privkey.pem; return 301 https://${a}$request_uri; }
`:""}server {
  listen 443 ssl http2;
  server_name ${a};
  ssl_certificate /etc/letsencrypt/live/${e.apex}/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/${e.apex}/privkey.pem;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
${i}
}
# Certificate: sudo certbot --nginx -d ${e.apex}${e.isSubdomain?"":` -d ${e.www}`}`}function ao(e,n,s,a){const r=rt[e].includes(n),i=a.canonical,o=[],d=[],p={ru:"В панели регистратора домена создайте DNS-записи из таблицы ниже и удалите старые A/AAAA/CNAME для этих имён.",en:"At your domain registrar create the DNS records from the table below and remove old A/AAAA/CNAME records for these names."};switch(n){case"netlify":case"cloudflare-pages":case"vercel":case"github-pages":d.push({ru:`Распакуйте ZIP и загрузите содержимое в ${n} (перетащите папку в панель или подключите Git-репозиторий).`,en:`Unzip and upload the contents to ${n} (drag the folder into the dashboard or connect a Git repository).`},{ru:`В настройках проекта добавьте домены ${s.apex}${s.isSubdomain?"":` и ${s.www}`}; основным сделайте ${i.replace("https://","")}.`,en:`In project settings add ${s.apex}${s.isSubdomain?"":` and ${s.www}`}; make ${i.replace("https://","")} primary.`},p,{ru:"Сертификат HTTPS выпускается автоматически (Let’s Encrypt) после проверки DNS — обычно 5–30 минут. Включите «Force HTTPS».",en:"The HTTPS certificate is issued automatically (Let’s Encrypt) once DNS verifies — usually 5–30 minutes. Enable “Force HTTPS”."}),(n==="netlify"||n==="cloudflare-pages")&&o.push({file:"_redirects",lang:"text",code:a.redirectFrom?`https://${a.redirectFrom}/* ${i}/:splat 301!`:""}),n==="vercel"&&e!=="next"&&o.push({file:"vercel.json",lang:"json",code:JSON.stringify({cleanUrls:!1,trailingSlash:!0},null,2)});break;case"shared-php":case"static-generic":d.push(p,{ru:"Через файловый менеджер или FTP загрузите содержимое ZIP в корневую папку сайта (public_html / httpdocs).",en:"Upload the ZIP contents to the web root (public_html / httpdocs) via the file manager or FTP."},{ru:"В панели хостинга включите бесплатный SSL (Let’s Encrypt / AutoSSL) для обоих имён.",en:"Enable free SSL (Let’s Encrypt / AutoSSL) for both names in the hosting panel."},{ru:"Когда https:// открывается без предупреждений — добавьте правила редиректа ниже в начало .htaccess.",en:"When https:// opens without warnings, add the redirect rules below to the top of .htaccess."}),e==="php"&&d.push({ru:"Убедитесь, что версия PHP ≥ 8.1 и папка data/ доступна PHP для записи. Откройте /admin/ и введите код установки.",en:"Make sure PHP ≥ 8.1 and data/ is writable by PHP. Open /admin/ and enter the setup token."}),o.push({file:".htaccess",lang:"apache",code:no(a)});break;case"vps":d.push(p,{ru:e==="next"?"Скопируйте проект на сервер, выполните npm install && npm run build и запустите npm start через systemd или Docker (Dockerfile в архиве). Папку data/ смонтируйте как постоянный том.":"Скопируйте файлы в /var/www/site.",en:e==="next"?"Copy the project, run npm install && npm run build and start it with systemd or Docker (Dockerfile included). Mount data/ as a persistent volume.":"Copy the files to /var/www/site."},{ru:"Установите nginx и certbot, вставьте конфигурацию ниже и выпустите сертификат.",en:"Install nginx and certbot, paste the config below and issue the certificate."}),o.push({file:`/etc/nginx/sites-available/${s.apex}`,lang:"nginx",code:so(s,a,e)});break}return{steps:d,snippets:o.filter(c=>c.code),compatible:r,warning:r?void 0:{ru:`Экспорт «${e}» не работает на этом хостинге. Подходят: ${rt[e].join(", ")}.`,en:`The "${e}" export does not run on this hosting. Compatible: ${rt[e].join(", ")}.`}}}const io=new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]),ro=new Set(["script","style","textarea","title"]),rn=new Set(["p","li","dt","dd","option","tr","td","th","thead","tbody","tfoot","colgroup"]),We=e=>e.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g,(n,s)=>({amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",apos:"'",nbsp:" "})[s]);function oo(e){const n={},s=/([^\s"'=<>`/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;let a;for(;a=s.exec(e);)n[a[1].toLowerCase()]=We(a[2]??a[3]??a[4]??"");return n}function lo(e){return e.replace(/<\?(php|=)[\s\S]*?\?>/g,n=>n.replace(/[^\n]/g,""))}function co(e){const n=lo(e),s={tag:"#root",attrs:{},children:[],text:"",line:1},a=[],r=[s];let i=0,o=1;const d=/^\s*<!doctype html>/i.test(n),p=l=>{for(let u=i;u<l;u++)n.charCodeAt(u)===10&&o++;i=l},c=()=>r[r.length-1];for(;i<n.length;){const l=n.indexOf("<",i);if(l===-1){c().text+=We(n.slice(i));break}if(l>i&&(c().text+=We(n.slice(i,l)),p(l)),n.startsWith("<!--",i)){const h=n.indexOf("-->",i);p(h===-1?n.length:h+3);continue}if(n.startsWith("<!",i)){const h=n.indexOf(">",i);p(h===-1?n.length:h+1);continue}const u=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(n.slice(i,i+200));if(u){const h=u[1].toLowerCase(),g=r.map(b=>b.tag).lastIndexOf(h);if(g<=0)a.push({line:o,message:`Stray closing tag </${h}>`});else{for(let b=r.length-1;b>g;b--)rn.has(r[b].tag)||a.push({line:o,message:`<${r[b].tag}> (line ${r[b].line}) not closed before </${h}>`});r.length=g}p(i+u[0].length);continue}const m=/^<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/.exec(n.slice(i));if(!m){c().text+="<",p(i+1);continue}const y=m[1].toLowerCase(),f={tag:y,attrs:oo(m[2]??""),children:[],text:"",line:o,parent:c()};if((y==="li"&&c().tag==="li"||y==="p"&&c().tag==="p"||(y==="dt"||y==="dd")&&(c().tag==="dt"||c().tag==="dd"))&&r.pop(),f.parent=c(),c().children.push(f),p(i+m[0].length),!(io.has(y)||m[3]==="/")){if(ro.has(y)){const h=n.toLowerCase().indexOf(`</${y}`,i),g=h===-1?n.length:h;f.text=y==="title"||y==="textarea"?We(n.slice(i,g)):n.slice(i,g),h===-1&&a.push({line:f.line,message:`<${y}> is never closed`}),p(g);const b=n.indexOf(">",i);p(b===-1?n.length:b+1);continue}r.push(f)}}for(let l=r.length-1;l>0;l--)!rn.has(r[l].tag)&&!["html","body","head"].includes(r[l].tag)&&a.push({line:r[l].line,message:`<${r[l].tag}> is never closed`});return{root:s,doctype:d,errors:a}}function me(e,n,s=[]){for(const a of e.children)n(a)&&s.push(a),me(a,n,s);return s}const B=(e,...n)=>me(e,s=>n.includes(s.tag)),Le=(e,n)=>B(e,n)[0];function we(e){return e.tag==="script"||e.tag==="style"?"":(e.text+e.children.map(we).join(" ")).replace(/\s+/g," ").trim()}function Me(e,n){for(let s=e.parent;s;s=s.parent)if(s.tag===n)return s}const _=(e,n)=>({en:e,ru:n}),ye=e=>String(e??"");function po(e){return e==="index.html"?"/":e.endsWith("/index.html")?"/"+e.slice(0,-10):"/"+e}function mo(e,n){const s=decodeURIComponent(e.split("#")[0].split("?")[0]);if(s===""||s==="/")return n.has("index.html")?"index.html":null;const a=s.replace(/^\//,"");for(const r of[a,a.endsWith("/")?`${a}index.html`:`${a}/index.html`])if(n.has(r))return r;return null}function uo(e){const n=[];for(const[s,a]of e){if(!s.endsWith(".html")||s.startsWith("src/"))continue;const r=typeof a=="string"?a:new TextDecoder().decode(a),i=co(r),o=Le(i.root,"html")??i.root;n.push({file:s,url:po(s),html:r,doc:i,head:Le(o,"head")??o,body:Le(o,"body")??o,main:Le(o,"main")})}return n}const Ye=(e,n)=>B(e.head,"meta").find(s=>s.attrs.name===n||s.attrs.property===n)?.attrs.content,He=e=>/noindex/.test(Ye(e,"robots")??"");function ho(e,n){const s=[],a=new Map(e.map(r=>[r.file,new Set(me(r.doc.root,i=>!!i.attrs.id).map(i=>i.attrs.id))]));for(const r of e){for(const i of B(r.body,"a")){const o=i.attrs.href;if(o===void 0||o.trim()===""){s.push({rule:"link-empty",category:"links",severity:"error",file:r.file,message:_(`Link without href (line ${i.line})`,`Ссылка без href (строка ${i.line})`),fix:"links"});continue}if(/^javascript:/i.test(o)){s.push({rule:"link-javascript",category:"security",severity:"error",file:r.file,message:_("javascript: URL in a link","Ссылка с javascript:"),fix:"links"});continue}if(i.attrs.target==="_blank"&&!/noopener/.test(i.attrs.rel??"")&&s.push({rule:"link-noopener",category:"security",severity:"warning",file:r.file,message:_(`target=_blank without rel="noopener" → ${o}`,`target=_blank без rel="noopener" → ${o}`)}),o==="#"){Me(i,"form")||s.push({rule:"link-placeholder",category:"links",severity:"warning",file:r.file,message:_(`Placeholder link "#": "${we(i).slice(0,40)}"`,`Ссылка-заглушка «#»: «${we(i).slice(0,40)}»`),fix:"links"});continue}if(o.startsWith("#")){a.get(r.file)?.has(o.slice(1))||s.push({rule:"anchor-missing",category:"links",severity:"error",file:r.file,message:_(`Anchor ${o} does not exist on the page`,`Якорь ${o} отсутствует на странице`),fix:"links",data:{href:o}});continue}if(!/^(https?:|mailto:|tel:)/.test(o))if(o.startsWith("/")){const d=mo(o,n);if(!d){s.push({rule:"link-broken",category:"links",severity:"error",file:r.file,message:_(`Broken internal link ${o}`,`Битая внутренняя ссылка ${o}`),fix:"links",data:{href:o}});continue}const p=o.split("#")[1];p&&d.endsWith(".html")&&!a.get(d)?.has(p)&&s.push({rule:"anchor-missing",category:"links",severity:"error",file:r.file,message:_(`Anchor #${p} missing on ${d}`,`Якорь #${p} отсутствует на ${d}`),fix:"links",data:{href:o}})}else s.push({rule:"link-relative",category:"links",severity:"warning",file:r.file,message:_(`Relative link "${o}" — use a root-relative path`,`Относительная ссылка «${o}» — используйте путь от корня`)})}for(const i of me(r.doc.root,o=>o.tag==="img"||o.tag==="video"||o.tag==="script"||o.tag==="link"&&(o.attrs.rel==="stylesheet"||o.attrs.rel==="preload"||o.attrs.rel==="icon"||o.attrs.rel==="manifest"))){const o=i.attrs.src??i.attrs.href;!o||/^(https?:|data:)/.test(o)||n.has(o.replace(/^\//,""))||s.push({rule:"asset-missing",category:"links",severity:"error",file:r.file,message:_(`Missing file ${o}`,`Отсутствует файл ${o}`),fix:"assets",data:{src:o}})}}return s}function go(e){const n=[];for(const s of e){s.doc.doctype||n.push({rule:"doctype",category:"markup",severity:"error",file:s.file,message:_("Missing <!doctype html>","Нет <!doctype html>")}),Le(s.doc.root,"html")?.attrs.lang||n.push({rule:"html-lang",category:"a11y",severity:"error",file:s.file,message:_("<html> has no lang attribute","У <html> нет атрибута lang")}),B(s.head,"meta").some(i=>"charset"in i.attrs)||n.push({rule:"charset",category:"markup",severity:"error",file:s.file,message:_("Missing <meta charset>","Нет <meta charset>")});for(const i of s.doc.errors.slice(0,10))n.push({rule:"html-structure",category:"markup",severity:"error",file:s.file,message:_(`Line ${i.line}: ${i.message}`,`Строка ${i.line}: ${i.message}`)});const r=new Map;for(const i of me(s.doc.root,o=>!!o.attrs.id))r.set(i.attrs.id,(r.get(i.attrs.id)??0)+1);for(const[i,o]of r)o>1&&n.push({rule:"duplicate-id",category:"markup",severity:"error",file:s.file,message:_(`id="${i}" is used ${o} times`,`id="${i}" повторяется ${o} раз`),fix:"ids",data:{id:i}});for(const i of B(s.body,"a"))me(i,o=>o.tag==="a"||o.tag==="button").length&&n.push({rule:"nested-interactive",category:"markup",severity:"error",file:s.file,message:_(`Interactive element inside a link (line ${i.line})`,`Интерактивный элемент внутри ссылки (строка ${i.line})`)})}return n}function fo(e,n,s){const a=[],r=e.filter(m=>!He(m)&&m.file!=="404.html"),i=new Map,o=new Map,d=new Map;for(const m of e){const y=B(m.head,"title"),f=y[0]?.text.trim()??"",h=Ye(m,"description")?.trim()??"";if(y.length!==1&&a.push({rule:"title-count",category:"seo",severity:"error",file:m.file,message:_(`${y.length} <title> elements (must be exactly 1)`,`${y.length} тегов <title> (нужен ровно 1)`),fix:"title"}),m.file==="404.html")continue;if(f?(f.length<10||f.length>60)&&a.push({rule:"title-length",category:"seo",severity:f.length>70||f.length<10?"error":"warning",file:m.file,message:_(`Title is ${f.length} characters (must be 10–60, 30–60 recommended)`,`Title — ${f.length} символов (допустимо 10–60, рекомендуется 30–60)`),fix:"title",ref:"https://developers.google.com/search/docs/appearance/title-link"}):a.push({rule:"title-missing",category:"seo",severity:"error",file:m.file,message:_("Empty <title>","Пустой <title>"),fix:"title"}),h?(h.length<50||h.length>160)&&a.push({rule:"description-length",category:"seo",severity:"warning",file:m.file,message:_(`Description is ${h.length} characters (must be 50–160, 120–160 recommended)`,`Description — ${h.length} символов (допустимо 50–160, рекомендуется 120–160)`),fix:"description"}):a.push({rule:"description-missing",category:"seo",severity:"error",file:m.file,message:_("Missing meta description","Нет meta description"),fix:"description",ref:"https://developers.google.com/search/docs/appearance/snippet"}),!He(m)){const v=Le(m.doc.root,"html")?.attrs.lang??"";f&&i.set(`${v}\0${f}`,[...i.get(`${v}\0${f}`)??[],m.file]),h&&o.set(`${v}\0${h}`,[...o.get(`${v}\0${h}`)??[],m.file]),f&&d.set(f,new Set([...d.get(f)??[],v]))}const g=m.main??m.body,b=B(m.body,"h1");b.length!==1&&a.push({rule:"h1-count",category:"seo",severity:"error",file:m.file,message:_(`${b.length} <h1> on the page (must be exactly 1)`,`${b.length} <h1> на странице (нужен ровно 1)`),fix:"headings"});let w=0;for(const v of B(g,"h1","h2","h3","h4","h5","h6")){const S=Number(v.tag[1]);w&&S>w+1&&a.push({rule:"heading-order",category:"seo",severity:"warning",file:m.file,message:_(`Heading level skipped: h${w} → h${S} ("${we(v).slice(0,40)}")`,`Пропущен уровень заголовка: h${w} → h${S} («${we(v).slice(0,40)}»)`)}),we(v)||a.push({rule:"heading-empty",category:"seo",severity:"error",file:m.file,message:_(`Empty <${v.tag}>`,`Пустой <${v.tag}>`)}),w=S}const k=B(m.head,"link").find(v=>v.attrs.rel==="canonical")?.attrs.href;He(m)||(k?/^https:\/\//.test(k)?k.endsWith(m.url)||a.push({rule:"canonical-self",category:"seo",severity:"warning",file:m.file,message:_(`Canonical ${k} does not point to this page (${m.url})`,`Canonical ${k} не указывает на эту страницу (${m.url})`)}):a.push({rule:"canonical-absolute",category:"seo",severity:"error",file:m.file,message:_(`Canonical must be an absolute https URL: ${k}`,`Canonical должен быть абсолютным https-адресом: ${k}`),fix:"input:domain"}):a.push({rule:"canonical-missing",category:"seo",severity:"error",file:m.file,message:_("No canonical URL — set the site domain","Нет canonical — укажите домен сайта"),fix:"input:domain",ref:"https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"}),s.meta.locales.length>1&&s.meta.baseUrl&&!B(m.head,"link").some(v=>v.attrs.rel==="alternate"&&v.attrs.hreflang)&&a.push({rule:"hreflang",category:"seo",severity:"error",file:m.file,message:_("Multilingual site without hreflang links","Многоязычный сайт без hreflang"),fix:"input:domain"})),Ye(m,"og:title")||a.push({rule:"og-title",category:"seo",severity:"warning",file:m.file,message:_("Missing og:title","Нет og:title")});for(const v of B(m.doc.root,"script").filter(S=>S.attrs.type==="application/ld+json"))try{const S=JSON.parse(v.text),D=Array.isArray(S)?S:[S];for(const O of D)/schema\.org/.test(ye(O["@context"]))||a.push({rule:"jsonld-context",category:"seo",severity:"error",file:m.file,message:_("JSON-LD without @context schema.org","JSON-LD без @context schema.org")}),O["@type"]||a.push({rule:"jsonld-type",category:"seo",severity:"error",file:m.file,message:_("JSON-LD without @type","JSON-LD без @type")})}catch{a.push({rule:"jsonld-invalid",category:"seo",severity:"error",file:m.file,message:_("Invalid JSON-LD (not parseable)","Некорректный JSON-LD (не разбирается)")})}}const p=m=>m.slice(m.indexOf("\0")+1);for(const[m,y]of i)y.length>1&&a.push({rule:"title-duplicate",category:"seo",severity:"error",file:y.join(", "),message:_(`Same title on ${y.length} pages: "${p(m)}"`,`Одинаковый title на ${y.length} страницах: «${p(m)}»`),fix:"title"});for(const[m,y]of o)y.length>1&&a.push({rule:"description-duplicate",category:"seo",severity:"error",file:y.join(", "),message:_(`Same description on ${y.length} pages: "${p(m).slice(0,50)}…"`,`Одинаковый description на ${y.length} страницах: «${p(m).slice(0,50)}…»`),fix:"description"});for(const[m,y]of d)y.size>1&&a.push({rule:"title-untranslated",category:"seo",severity:"warning",file:[...y].join(", "),message:_(`Title "${m}" is identical in ${[...y].join(" / ")} — translate it (AI → Translate)`,`Title «${m}» одинаковый в ${[...y].join(" / ")} — переведите его (ИИ → Перевод)`)});const c=s.seo.organization.email;/@example\.(com|org|net)$/i.test(c)&&a.push({rule:"contact-placeholder",category:"seo",severity:"warning",file:"site",message:_(`Contact e-mail is a placeholder (${c}) — enter your real address (SEO → Site)`,`E-mail для связи — заглушка (${c}) — укажите настоящий адрес (SEO → Сайт)`),fix:"input:contact"});const l=n.get("robots.txt");if(!l)a.push({rule:"robots-missing",category:"seo",severity:"error",file:"robots.txt",message:_("robots.txt is missing","Нет robots.txt")});else{const m=ye(l);/^Disallow:\s*\/admin/m.test(m)||a.push({rule:"robots-admin",category:"security",severity:"error",file:"robots.txt",message:_("/admin is not closed in robots.txt","/admin не закрыт в robots.txt")}),/^Sitemap:\s*https:\/\//m.test(m)||a.push({rule:"robots-sitemap",category:"seo",severity:"error",file:"robots.txt",message:_("robots.txt has no absolute Sitemap: line","В robots.txt нет абсолютной строки Sitemap:"),fix:"input:domain"}),/^Disallow:\s*\/\s*$/m.test(m)&&a.push({rule:"robots-blocks-all",category:"seo",severity:"error",file:"robots.txt",message:_("robots.txt blocks the whole site","robots.txt закрывает весь сайт")})}const u=n.get("sitemap.xml");if(!u)a.push({rule:"sitemap-missing",category:"seo",severity:"error",file:"sitemap.xml",message:_("sitemap.xml is missing","Нет sitemap.xml")});else{const m=ye(u),y=new Set([...m.matchAll(/<loc>([^<]+)<\/loc>/g)].map(f=>f[1].replace(/&amp;/g,"&").replace(/^https?:\/\/[^/]+/,"")));for(const f of r)y.has(f.url)||a.push({rule:"sitemap-incomplete",category:"seo",severity:"error",file:"sitemap.xml",message:_(`Page ${f.url} is not in sitemap.xml`,`Страницы ${f.url} нет в sitemap.xml`),fix:"input:domain"});for(const f of e.filter(He))y.has(f.url)&&a.push({rule:"sitemap-noindex",category:"seo",severity:"error",file:"sitemap.xml",message:_(`noindex page ${f.url} is listed in sitemap.xml`,`Страница noindex ${f.url} есть в sitemap.xml`)});/<loc>\//.test(m)&&a.push({rule:"sitemap-absolute",category:"seo",severity:"error",file:"sitemap.xml",message:_("sitemap.xml contains relative URLs — set the domain","В sitemap.xml относительные адреса — укажите домен"),fix:"input:domain"})}return a}function xo(e,n){const s=[],a=r=>{const i=n.get(r.replace(/^\//,""));return i===void 0?0:typeof i=="string"?new TextEncoder().encode(i).length:i.length};for(const r of e){const o=B(r.main??r.body,"img")[0];o&&Me(o,"section")?.attrs.class?.includes("wb-hero")&&(o.attrs.loading==="lazy"&&s.push({rule:"lcp-lazy",category:"cwv",severity:"error",file:r.file,message:_("LCP (hero) image is lazy-loaded — slows LCP","Изображение LCP (первый экран) загружается лениво — ухудшает LCP"),fix:"lcp",ref:"https://web.dev/articles/lcp"}),o.attrs.fetchpriority!=="high"&&s.push({rule:"lcp-priority",category:"cwv",severity:"warning",file:r.file,message:_('LCP image without fetchpriority="high"','Изображение LCP без fetchpriority="high"'),fix:"lcp"}));for(const l of B(r.body,"img"))(!l.attrs.width||!l.attrs.height)&&s.push({rule:"img-dimensions",category:"cwv",severity:"error",file:r.file,message:_(`<img src="${l.attrs.src}"> without width/height — causes layout shift (CLS)`,`<img src="${l.attrs.src}"> без width/height — сдвиг макета (CLS)`),fix:"images",ref:"https://web.dev/articles/cls"}),"alt"in l.attrs?!l.attrs.alt&&!Me(l,"a")&&s.push({rule:"img-alt-empty",category:"a11y",severity:"warning",file:r.file,message:_(`Empty alt on ${l.attrs.src} (fine only for decorative images)`,`Пустой alt у ${l.attrs.src} (допустимо только для декоративных)`),fix:"alt",data:{src:l.attrs.src??""}}):s.push({rule:"img-alt",category:"a11y",severity:"error",file:r.file,message:_(`<img src="${l.attrs.src}"> has no alt`,`<img src="${l.attrs.src}"> без alt`),fix:"alt"});for(const l of B(r.head,"script").filter(u=>u.attrs.src))!("defer"in l.attrs)&&!("async"in l.attrs)&&l.attrs.type!=="module"&&s.push({rule:"render-blocking-js",category:"cwv",severity:"error",file:r.file,message:_(`Render-blocking script ${l.attrs.src}`,`Блокирующий отрисовку скрипт ${l.attrs.src}`),ref:"https://web.dev/articles/inp"});const d=B(r.doc.root,"script").filter(l=>l.attrs.src&&!/^https?:/.test(l.attrs.src)).reduce((l,u)=>l+a(u.attrs.src),0);d>15e4&&s.push({rule:"js-budget",category:"cwv",severity:"warning",file:r.file,message:_(`${Math.round(d/1024)} KB of JavaScript (budget 150 KB) — risk for INP`,`${Math.round(d/1024)} КБ JavaScript (бюджет 150 КБ) — риск для INP`)});const p=new TextEncoder().encode(r.html).length;p>3e5&&s.push({rule:"html-weight",category:"cwv",severity:"warning",file:r.file,message:_(`HTML is ${Math.round(p/1024)} KB`,`HTML весит ${Math.round(p/1024)} КБ`)});const c=B(r.head,"link").filter(l=>l.attrs.rel==="stylesheet").reduce((l,u)=>l+a(u.attrs.href??""),0);c>2e5&&s.push({rule:"css-weight",category:"cwv",severity:"warning",file:r.file,message:_(`${Math.round(c/1024)} KB of CSS`,`${Math.round(c/1024)} КБ CSS`)})}return s}function bo(e){const n=[];for(const s of e){const a=Ye(s,"viewport");(!a||!/width=device-width/.test(a))&&n.push({rule:"viewport",category:"responsive",severity:"error",file:s.file,message:_("Missing responsive viewport meta","Нет адаптивного meta viewport"),ref:"https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing"}),/user-scalable=no|maximum-scale=1(\.0)?\b/.test(a??"")&&n.push({rule:"viewport-zoom",category:"a11y",severity:"error",file:s.file,message:_("Zoom is disabled in the viewport","Масштабирование запрещено во viewport")});for(const i of me(s.body,o=>/(^|\s)grid(\s|$)/.test(o.attrs.class??""))){const o=i.attrs.class??"",d=/(^|\s)grid-cols-(\d+)/.exec(o);d&&Number(d[2])>2&&n.push({rule:"grid-mobile",category:"responsive",severity:"error",file:s.file,message:_(`Grid with ${d[2]} columns on phones (line ${i.line})`,`Сетка в ${d[2]} колонок на телефонах (строка ${i.line})`),fix:"grid"})}for(const i of me(s.body,o=>/width\s*:\s*(\d{3,})px/.test(o.attrs.style??""))){const o=Number(/width\s*:\s*(\d{3,})px/.exec(i.attrs.style)[1]);o>360&&n.push({rule:"fixed-width",category:"responsive",severity:"warning",file:s.file,message:_(`Fixed width ${o}px (line ${i.line}) overflows phones`,`Фиксированная ширина ${o}px (строка ${i.line}) не помещается на телефоне`)})}const r=me(s.body,i=>(i.tag==="a"||i.tag==="button")&&/(^|\s)(h-[1-8]|py-0\.5)(\s|$)/.test(i.attrs.class??""));r.length&&n.push({rule:"tap-target",category:"responsive",severity:"warning",file:s.file,message:_(`${r.length} tap targets smaller than 44px`,`${r.length} элементов меньше 44px для касания`)})}return n}function yo(e,n){const s=[];for(const a of Et(n.theme))s.push({rule:"contrast",category:"a11y",severity:"error",file:"theme",message:_(`Contrast ${a.pair}: ${a.ratio}:1 (WCAG AA needs ${a.required}:1)`,`Контраст ${a.pair}: ${a.ratio}:1 (WCAG AA требует ${a.required}:1)`),fix:"contrast",ref:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"});for(const a of e){for(const i of B(a.body,"a","button"))!we(i)&&!i.attrs["aria-label"]&&!B(i,"img").some(o=>o.attrs.alt)&&s.push({rule:"name-missing",category:"a11y",severity:"error",file:a.file,message:_(`<${i.tag}> without an accessible name (line ${i.line})`,`<${i.tag}> без доступного имени (строка ${i.line})`)});const r=new Set(B(a.body,"label").map(i=>i.attrs.for).filter(Boolean));for(const i of B(a.body,"input","select","textarea"))i.attrs.type==="hidden"||Me(i,"div")?.attrs.class?.includes("wb-hp")||!r.has(i.attrs.id??"")&&!i.attrs["aria-label"]&&!Me(i,"label")&&s.push({rule:"label-missing",category:"a11y",severity:"error",file:a.file,message:_(`Form field "${i.attrs.name??i.tag}" without a label`,`Поле формы «${i.attrs.name??i.tag}» без подписи`)});B(a.body,"a").some(i=>i.attrs.class?.includes("wb-skip"))||s.push({rule:"skip-link",category:"a11y",severity:"warning",file:a.file,message:_('No "skip to content" link',"Нет ссылки «перейти к содержанию»")})}return s}function wo(e,n,s){const a=[];for(const r of e)for(const i of B(r.body,"form").filter(o=>o.attrs["data-wb-form"])){const o=B(i,"input");o.some(d=>d.attrs.name==="website")||a.push({rule:"form-honeypot",category:"security",severity:"error",file:r.file,message:_("Form without honeypot field","Форма без поля-ловушки (honeypot)")}),o.some(d=>d.attrs.name==="_ts")||a.push({rule:"form-timetrap",category:"security",severity:"error",file:r.file,message:_("Form without time trap","Форма без защиты по времени")}),s==="html"&&(i.attrs.action??"#")==="#"&&!i.attrs["data-wb-mailto"]&&a.push({rule:"form-destination",category:"links",severity:"error",file:r.file,message:_("Form has no destination (set an endpoint or the organisation e-mail)","У формы нет адресата (укажите endpoint или e-mail организации)"),fix:"input:form-endpoint"})}if(s==="php"){for(const[r,i]of n){if(!r.endsWith(".php")||r.startsWith("admin/")||r.startsWith("inc/")||r.startsWith("api/"))continue;const o=ye(i);o.includes("data-wb-form")&&!o.includes("wb_csrf_token()")&&a.push({rule:"php-csrf",category:"security",severity:"error",file:r,message:_("PHP form page without CSRF token","PHP-страница с формой без CSRF-токена")})}n.has("admin/index.php")&&!ye(n.get("data/.htaccess")).includes("denied")&&a.push({rule:"php-data-exposed",category:"security",severity:"error",file:"data/.htaccess",message:_("data/ is not protected","Папка data/ не защищена")})}return s==="next"&&n.has("app/(admin)/admin/page.tsx")&&(ye(n.get("app/robots.ts")).includes("'/admin'")||a.push({rule:"next-robots-admin",category:"security",severity:"error",file:"app/robots.ts",message:_("/admin is not disallowed","/admin не закрыт")}),ye(n.get("app/(admin)/admin/page.tsx")).includes("index: false")||a.push({rule:"next-admin-noindex",category:"security",severity:"error",file:"app/(admin)/admin/page.tsx",message:_("/admin is indexable","/admin индексируется")})),a}function gs(e,n){const s=e.filter(i=>i.severity==="error").length,a=e.filter(i=>i.severity==="warning").length,r={links:0,markup:0,seo:0,cwv:0,responsive:0,a11y:0,security:0,rights:0};for(const i of e)r[i.category]++;return{issues:e,errors:s,warnings:a,score:Math.max(0,100-s*10-a*2),byCategory:r,pages:n,ready:s===0}}function vo(e,n,s){const a=uo(n),r=[...$o(e),...ko(e),...ho(a,n),...go(a),...fo(a,n,e),...xo(a,n),...bo(a),...yo(a,e),...wo(a,s?.files??n,s?.kind??"html")],i=new Set,o=r.filter(p=>{const c=`${p.rule}|${p.file}|${p.message.en}`;return i.has(c)?!1:(i.add(c),!0)}),d={error:0,warning:1,info:2};return o.sort((p,c)=>d[p.severity]-d[c.severity]||p.category.localeCompare(c.category)),gs(o,a.length)}function $o(e){return $e(e).map(n=>({rule:"withdrawn-material",category:"rights",severity:"error",file:n.where,message:{en:`"${n.match}" — ${n.reason.en}`,ru:`«${n.match}» — ${n.reason.ru}`},fix:"input:withdrawn",data:{match:n.match,rule:n.rule}}))}function ko(e){const n={stats:["figures","цифры"],testimonials:["reviews","отзывы"],logos:["client names","названия клиентов"]};return An(e).map(s=>{const[a,r]=n[s.type]??["content","содержимое"];return{rule:"demo-content",category:"rights",severity:"warning",file:`/${s.slug}`,message:{en:`Demo ${a} in section "${s.type}" on /${s.slug} are fictional — replace them with your own, or mark the section as yours (Properties → "These are my data")`,ru:`Демо-${r} в секции «${s.type}» на /${s.slug} вымышлены — замените своими или отметьте секцию как свою (Свойства → «Это мои данные»)`},fix:"input:demo",ref:s.sectionId}})}function Te(e,n="html",s={badge:!1,admin:e.admin.enabled}){const a=ns(e,s),r=n==="html"||$e(e).length?void 0:{kind:n,files:zt(e,n,{...s,random:()=>"0".repeat(32)}).files};return vo(e,a,r)}const Qe=(e,n)=>({...e,layout:{header:e.layout.header?n(e.layout.header):null,footer:e.layout.footer?n(e.layout.footer):null},pages:e.pages.map(s=>({...s,sections:s.sections.map(a=>n(a,s))}))});function Be(e,n,s=""){const a=n(e,s);return a!==e?a:Array.isArray(e)?e.map((r,i)=>Be(r,n,String(i))):U(e)?Object.fromEntries(Object.entries(e).map(([r,i])=>[r,Be(i,n,r)])):e}function fs(e,n,s,a){const r=e.sections.find(i=>(i.type==="hero"||i.type==="links")&&!i.hidden);return r?M(Z(r.props[n]),s,a):""}function So(e,n,s){for(const a of e.sections)for(const r of["subheading","intro","body","text","bio"]){const i=M(Z(a.props[r]),n,s);if(i&&i.length>30)return i.replace(/\s+/g," ").replace(/##\s*/g,"")}return""}function _o(e){const n=e.meta.defaultLocale,s=new Set,a=e.pages.map(r=>{const i={...r.title};for(const o of e.meta.locales){let d=(i[o]??"").trim();if(!(d.length>=10&&d.length<=60&&!s.has(`${o}|${d}`))){const c=(d.length>=10?d:fs(r,"heading",o,n)||M(r.title,o,n)||r.slug||e.meta.name).replace(/\s+/g," ").trim(),l=c.includes(e.meta.name)?c:`${c} — ${e.meta.name}`;d=l.length<=60?l:re(c,60),d.length<30&&!d.includes(e.meta.name)&&(d=re(`${d} | ${e.meta.name}`,60)),d.length<10&&(d=re(`${e.meta.name} — ${r.slug||"home"}`,60));for(let u=2;s.has(`${o}|${d}`);u++)d=re(`${c} (${r.slug||u})`,60)}s.add(`${o}|${d}`),i[o]=d}return{...r,title:i}});return{...e,pages:a}}function Lo(e){const n=e.meta.defaultLocale,s=new Set,a=e.pages.map(r=>{const i={...r.description};for(const o of e.meta.locales){let d=(i[o]??"").trim();if(!(d.length>=50&&d.length<=160&&!s.has(`${o}|${d}`))){const c=M(r.title,o,n),l=d.length>=20?d:So(r,o,n)||fs(r,"subheading",o,n)||c;d=l.length>155?re(l,155):l,d.length<50&&(d=re(`${d.replace(/[.\s]+$/,"")}. ${c} — ${e.meta.name}.`,155)),s.has(`${o}|${d}`)&&(d=re(`${c}. ${d}`,155)),s.has(`${o}|${d}`)&&(d=re(`${c} — ${e.meta.name}. ${d}`,155))}s.add(`${o}|${d}`),i[o]=d}return{...r,description:i}});return{...e,pages:a}}function jo(e){return{...e,pages:e.pages.map(n=>{const s=n.sections.filter(i=>!i.hidden),a=s.filter(i=>i.type==="hero"||i.type==="links"||i.style.headingLevel===1);let r=n.sections;if(a.length===0){const i=s.find(o=>M(Z(o.props.heading),e.meta.defaultLocale));i&&(r=r.map(o=>o.id===i.id?{...o,style:{...o.style,headingLevel:1}}:o))}else if(a.length>1){const i=a[0].id;r=r.map(o=>o.id!==i&&a.some(d=>d.id===o.id)?{...o,style:{...o.style,headingLevel:2}}:o)}return{...n,sections:r}})}}function To(e){return Qe(e,n=>n.type==="hero"&&U(n.props.image)?{...n,props:{...n.props,image:{...n.props.image,priority:!0}}}:n)}function Co(e){const n=e.meta.defaultLocale,s=i=>(i.split("/").pop()??"").replace(/\.[a-z0-9]+$/i,"").replace(/^wb-/,"").replace(/[-_]+/g," ").replace(/\d+$/,"").trim(),a=(i,o)=>{const d={...Z(i.alt)??{}};let p=!1;for(const c of e.meta.locales)d[c]?.trim()||(d[c]=re(o(c)||s(String(i.src))||e.meta.name,125),p=!0);return p?{...i,alt:d}:i};let r=Qe(e,i=>{const o=p=>M(Z(i.props.heading),p,n)||M(Z(i.props.logoText),p,n),d=Be(i.props,p=>!U(p)||typeof p.src!="string"||!("width"in p||"alt"in p)?p:a(p,o));for(const p of["items","modules"]){const c=d[p];Array.isArray(c)&&(d[p]=c.map(l=>{if(!U(l))return l;const u={...l};for(const m of["image","photo"]){const y=l[m];if(!U(y))continue;const f=Z(y.alt)??{},h=b=>M(Z(l.caption),b,n)||M(Z(l.title),b,n)||M(Z(l.name),b,n)||M(Z(l.label),b,n),g={...f};for(const b of e.meta.locales)if(!g[b]||g[b]===o(b)){const w=h(b);w&&(g[b]=re(m==="photo"?`Portrait: ${w}`:w,125))}u[m]={...y,alt:g}}return u}))}return{...i,props:d}});return r={...r,collections:r.collections.map(i=>({...i,items:i.items.map(o=>In(o.data.image)?{...o,data:{...o.data,image:a(o.data.image,p=>M(Z(o.data.title),p,n))}}:o)}))},r}function Ao(e){const n=new Set(e.pages.map(c=>c.slug));for(const c of yt(e))n.add(c.page.slug);const s=n.has("contact")?"/contact":"/",a=new Map(e.pages.map(c=>[c.id,new Set(c.sections.map(l=>l.attrs.id).filter(Boolean))])),r=new Set(["main"]),i=(c,l)=>{if(!c||c==="#"||/^javascript:/i.test(c))return s;if(/^(https?:|mailto:|tel:)/.test(c))return c;if(c.startsWith("#"))return(l?a.get(l.id):void 0)?.has(c.slice(1))||r.has(c.slice(1))?c:l?s:c;if(c.startsWith("/")){const[u,m]=c.split("#"),y=u.replace(/^\/+|\/+$/g,"");if(!n.has(y))return s;if(m){const f=e.pages.find(h=>h.slug===y);if(f&&!a.get(f.id)?.has(m))return`/${y}`.replace(/^\/$/,"/")}return c}return`/${c}`},o=(c,l)=>Be(c,u=>U(u)&&typeof u.href=="string"&&"label"in u?{...u,href:i(u.href,l)}:u),d=Qe(e,(c,l)=>({...c,props:o(c.props,l)})),p=e.navigation.flatMap(c=>{if(c.external||/^(https?:|mailto:|tel:)/.test(c.href)||c.href.startsWith("/#"))return[c];const l=c.href.split("#")[0].replace(/^\/+|\/+$/g,"");return n.has(l)?[{...c,href:i(c.href)}]:[]});return{...d,navigation:p}}function No(e){return{...e,pages:e.pages.map(n=>{const s=["main"];return{...n,sections:n.sections.map(a=>{if(!a.attrs.id)return a;const r=En(a.attrs.id,s);return s.push(r),r===a.attrs.id?a:{...a,attrs:{...a.attrs,id:r}}})}})}}function Eo(e,n){const s=new Set(n);return Qe(e,a=>({...a,props:Be(a.props,r=>U(r)&&typeof r.src=="string"&&s.has(r.src)?{...r,src:"/assets/img/wb-abstract-1.svg",width:1600,height:1e3}:r)}))}const on={title:e=>_o(e),description:e=>Lo(e),headings:e=>jo(e),lcp:e=>To(e),alt:e=>Co(e),images:e=>lt(e,"beginner").site,grid:e=>lt(e,"beginner").site,contrast:e=>({...e,theme:Nn(e.theme)}),links:e=>Ao(e),ids:e=>No(e),assets:(e,n)=>Eo(e,n.filter(s=>s.rule==="asset-missing").map(s=>s.data?.src??""))};function bt(e,n){const s=[],a=[];let r=e;const i=new Map;for(const o of n){if(!o.fix||o.fix.startsWith("input:")||!on[o.fix]){o.severity!=="info"&&a.push(o);continue}i.set(o.fix,[...i.get(o.fix)??[],o])}for(const[o,d]of i){const p=on[o](r,d);JSON.stringify(p)!==JSON.stringify(r)&&s.push(`${o} (${d.length})`),r=p}return{site:s.length?_t(r):r,applied:s,skipped:a}}function Io(e,n="html",s,a=5){let r=e;const i=[];let o=Te(r,n,s);for(let d=1;;d++){if(o.errors===0){i.push({n:d,errors:0,warnings:o.warnings,score:o.score,fixed:[]});const u=bt(r,o.issues);if(u.applied.length&&d<a){const m=Te(u.site,n,s);m.errors===0&&m.warnings<=o.warnings&&(r=u.site,o=m,i.push({n:d+1,errors:0,warnings:m.warnings,score:m.score,fixed:u.applied}))}return{site:r,status:"ready",rounds:i,final:o,needsInput:[]}}const p=bt(r,o.issues.filter(u=>u.severity==="error"||u.fix));i.push({n:d,errors:o.errors,warnings:o.warnings,score:o.score,fixed:p.applied});const c=o.issues.filter(u=>u.severity==="error"&&u.fix?.startsWith("input:"));if(!p.applied.length)return{site:r,status:c.length?"needs_input":"stalled",rounds:i,final:o,needsInput:c};const l=Rn(p.site);if(!l.ok)return{site:r,status:"stalled",rounds:i,final:o,needsInput:c};if(r=l.site,o=Te(r,n,s),d>=a)return{site:r,status:o.errors?"max_rounds":"ready",rounds:[...i,{n:d+1,errors:o.errors,warnings:o.warnings,score:o.score,fixed:[]}],final:o,needsInput:o.issues.filter(u=>u.severity==="error"&&u.fix?.startsWith("input:"))}}}function Ro({dialog:e,onClose:n}){const s=T(u=>u.site),a=T(u=>u.locale),r=T(u=>u.lang),i=(u,m)=>r==="ru"?u:m,o=s?.pages.find(u=>u.id===e?.pageId);if(!s||!e||!o)return null;if(e.kind==="rename")return t.jsx(Po,{page:o,locale:a,T:i,onClose:n});if(e.kind==="url")return t.jsx(xs,{page:o,T:i,onClose:n});const p=Pn(s,o.slug,a).filter(u=>u.where!=="menu"),c=u=>{if(u.where==="header")return i("Шапка","Header");if(u.where==="footer")return i("Подвал","Footer");if(u.where==="collection")return i("Карточка в коллекции","Collection item");const m=s.pages.find(f=>f.id===u.pageId),y=m?.sections.find(f=>f.id===u.sectionId);return`${M(m?.title,a).split(" — ")[0]||"/"} · ${y?pe[y.type].label[r]:""}`},l=u=>{j(Fn(A().site,o.id,{retargetLinks:u})),Pe(A().site.pages[0].id),q(u&&p.length?i(`Страница удалена; ссылок перенаправлено на главную: ${p.length}`,`Page deleted; ${p.length} links now point to Home`):i("Страница удалена","Page deleted")),n()};return t.jsxs(Ke,{title:i(`Удалить страницу /${o.slug}?`,`Delete page /${o.slug}?`),onClose:n,children:[t.jsx("p",{className:"text-sm text-slate-300",children:i("Пункты меню на эту страницу будут удалены.","Menu items to this page will be removed.")}),p.length?t.jsxs("div",{className:"mt-3",children:[t.jsx("p",{className:"text-sm font-semibold text-amber-200",children:i(`На страницу ведут ещё ссылки: ${p.length}`,`${p.length} other links point to this page:`)}),t.jsx("ul",{className:"mt-2 max-h-48 space-y-1 overflow-y-auto text-xs text-slate-300","aria-label":i("Затронутые ссылки","Affected links"),children:p.map((u,m)=>t.jsxs("li",{className:"rounded bg-slate-950/60 px-2 py-1 ring-1 ring-slate-800",children:["«",u.label||u.href,"» → ",u.href," ",t.jsxs("span",{className:"text-slate-500",children:["(",c(u),")"]})]},m))}),t.jsx("p",{className:"mt-2 text-xs text-slate-400",children:i("Направьте их на главную или исправьте позже — «Проверка» покажет оставшиеся битые ссылки.","Point them to Home, or fix them later — QA will list the remaining broken links.")})]}):t.jsx("p",{className:"mt-2 text-xs text-slate-400",children:i("Других ссылок на страницу нет.","No other links point to this page.")}),t.jsxs("div",{className:"mt-4 flex flex-wrap justify-end gap-2",children:[t.jsx($,{variant:"ghost",onClick:n,children:i("Отмена","Cancel")}),p.length?t.jsx($,{variant:"secondary",onClick:()=>l(!1),children:i("Удалить, ссылки исправлю сам","Delete, I will fix the links")}):null,t.jsx($,{variant:"danger",onClick:()=>l(!0),children:p.length?i("Удалить и направить ссылки на главную","Delete and point links to Home"):i("Удалить страницу","Delete page")})]})]})}function Po({page:e,locale:n,T:s,onClose:a}){const[r,i]=C.useState(e.title[n]??"");return t.jsx(Ke,{title:s("Переименовать страницу","Rename page"),onClose:a,children:t.jsxs("form",{onSubmit:o=>{o.preventDefault(),r.trim()&&(j(Dn(A().site,e.id,n,r)),a())},children:[t.jsx(L,{label:s(`Название (${n})`,`Title (${n})`),hint:s("Пункты меню с прежним названием тоже обновятся.","Menu items with the old title follow the new one."),children:o=>t.jsx(R,{id:o,value:r,onChange:d=>i(d.target.value),autoFocus:!0})}),t.jsxs("div",{className:"flex justify-end gap-2",children:[t.jsx($,{variant:"ghost",type:"button",onClick:a,children:s("Отмена","Cancel")}),t.jsx($,{type:"submit",disabled:!r.trim(),children:s("Сохранить","Save")})]})]})})}function xs({page:e,T:n,onClose:s}){const[a,r]=C.useState(e.slug),[i,o]=C.useState(""),d=St(a);return t.jsx(Ke,{title:n("Адрес (URL) страницы","Page address (URL)"),onClose:s,children:t.jsxs("form",{onSubmit:p=>{p.preventDefault();const c=On(A().site,e.id,a);if(!c.ok){o(c.error==="taken"?n("Такой адрес уже занят.","This address is already used."):c.error==="home"?n("Адрес главной страницы — «/».",'The home page address is "/".'):n("Только латиница, цифры и дефисы.","Latin letters, digits and hyphens only."));return}j(c.site),q(n(`Адрес изменён на /${d}. Обновлено ссылок: ${c.updatedLinks}`,`Address changed to /${d}. Links updated: ${c.updatedLinks}`)),s()},children:[t.jsx(L,{label:"URL",hint:`${n("Будет","Will be")}: /${d||"…"}`,children:p=>t.jsx(R,{id:p,value:a,onChange:c=>{r(c.target.value),o("")},autoFocus:!0,"aria-invalid":!!i})}),i?t.jsx("p",{className:"-mt-2 mb-3 text-xs text-rose-300",role:"alert",children:i}):null,t.jsx("p",{className:"mb-3 text-xs text-slate-400",children:n("Ссылки в меню, кнопках, шапке и подвале будут обновлены автоматически.","Links in the menu, buttons, header and footer are updated automatically.")}),t.jsxs("div",{className:"flex justify-end gap-2",children:[t.jsx($,{variant:"ghost",type:"button",onClick:s,children:n("Отмена","Cancel")}),t.jsx($,{type:"submit",children:n("Применить","Apply")})]})]})})}class bs extends Error{constructor(n,s){super(`Plan limit: ${n} ≤ ${s}`),this.kind=n,this.limit=s,this.name="LimitError"}kind;limit}const Do={html:"export.html",php:"export.php",next:"export.next"};function Oo(e,n){if(e.meta.locales.length>n.limits.locales)throw new bs("locales",n.limits.locales)}function Fo(e,n,s){Cs(n,Do[s]),Oo(e,n);const a=s!=="html"&&e.admin.enabled&&n.can("admin");return{badge:!n.can("branding.remove"),admin:a,adminBrand:a&&n.can("admin.whiteLabel")&&e.admin.brand.trim()?e.admin.brand.trim():void 0}}function zo(e,n,s){return{badge:!n.can("branding.remove"),admin:s!=="html"&&e.admin.enabled&&n.can("admin")}}function ys(e){try{const n=new URL(/^https?:\/\//.test(e)?e:`http://${e}`).hostname;return n==="localhost"||n.endsWith(".local")||/^127\./.test(n)||/^10\./.test(n)||/^192\.168\./.test(n)||/^172\.(1[6-9]|2\d|3[01])\./.test(n)||n==="[::1]"}catch{return!0}}function Mo(e){if(ys(e.baseUrl))return null;let n="";try{n=new URL(/^https?:\/\//.test(e.baseUrl)?e.baseUrl:`http://${e.baseUrl}`).host}catch{return null}return n&&n!==e.consentedHost?n:null}const et=()=>A().lang==="ru",x=(e,n)=>et()?e:n;function Bo(){const e=T(a=>a.site),n=T(a=>a.mode),s=Et(e.theme);return t.jsxs("div",{children:[t.jsx(P,{title:x("Дизайн-темы","Design themes"),children:t.jsx("div",{className:"grid grid-cols-2 gap-2",children:Hn.map(a=>t.jsxs("button",{type:"button",onClick:()=>j(qn(e,a.id)),className:K("rounded-xl p-2 text-left ring-1 transition hover:ring-indigo-400",e.theme.preset===a.id?"ring-2 ring-indigo-500":"ring-slate-800"),style:{background:a.theme.colors.background},children:[t.jsx("span",{className:"flex gap-1",children:["primary","secondary","accent","surface"].map(r=>t.jsx("span",{className:"h-5 w-5 rounded-full ring-1 ring-black/10",style:{background:a.theme.colors[r]}},r))}),t.jsx("span",{className:"mt-1 block text-xs font-semibold",style:{color:a.theme.colors.text},children:a.label})]},a.id))})}),t.jsxs(P,{title:x("Стили всего сайта","Site-wide styles"),children:[["heading","body"].map(a=>t.jsx(L,{label:`font ${a}`,children:r=>t.jsx(F,{id:r,value:e.theme.fonts[a],onChange:i=>j(fe(e,{fonts:{...e.theme.fonts,[a]:i.target.value}})),children:Object.keys(Wn).map(i=>t.jsx("option",{children:i},i))})},a)),t.jsx(L,{label:x("Форма основных кнопок","Main button shape"),children:a=>t.jsxs(F,{id:a,value:e.theme.buttonRadius??"",onChange:r=>j(fe(e,{buttonRadius:r.target.value||void 0})),children:[t.jsx("option",{value:"",children:x("Как в теме","Match theme")}),["none","sm","md","lg","full"].map(r=>t.jsx("option",{children:r},r))]})}),t.jsx(L,{label:"spacing",children:a=>t.jsx(F,{id:a,value:e.theme.spacing,onChange:r=>j(fe(e,{spacing:r.target.value})),children:["compact","comfortable","spacious"].map(r=>t.jsx("option",{children:r},r))})})]}),n==="pro"?t.jsxs(P,{title:x("Токены (Профи)","Tokens (Pro)"),children:[Object.keys(e.theme.colors).map(a=>t.jsx(L,{label:a,children:r=>t.jsxs("div",{className:"flex gap-2",children:[t.jsx("input",{id:r,type:"color",className:"h-10 w-12 rounded border border-slate-700 bg-slate-900",value:e.theme.colors[a],onChange:i=>j(fe(e,{colors:{...e.theme.colors,[a]:i.target.value.toUpperCase()}}))}),t.jsx(R,{"aria-label":`${a} hex`,value:e.theme.colors[a],onChange:i=>/^#[0-9a-fA-F]{6}$/.test(i.target.value)&&j(fe(e,{colors:{...e.theme.colors,[a]:i.target.value.toUpperCase()}}))})]})},a)),t.jsx(L,{label:"radius",children:a=>t.jsx(F,{id:a,value:e.theme.radius,onChange:r=>j(fe(e,{radius:r.target.value})),children:["none","sm","md","lg","full"].map(r=>t.jsx("option",{children:r},r))})}),t.jsx(L,{label:`container: ${e.theme.container}px`,children:a=>t.jsx("input",{id:a,type:"range",min:960,max:1440,step:20,className:"w-full accent-indigo-500",value:e.theme.container,onChange:r=>j(fe(e,{container:Number(r.target.value)}))})})]}):null,t.jsx(P,{title:x("Контраст WCAG AA","WCAG AA contrast"),children:s.length?s.map(a=>t.jsxs("p",{className:"text-xs text-amber-300",children:["! ",a.pair,": ",a.ratio,":1 / ",a.required,":1"]},a.pair)):t.jsxs("p",{className:"text-xs text-emerald-300",children:["✓ ",x("Все пары текст/фон читаемы","All text/background pairs are readable")," (",Vn(e.theme.colors.text,e.theme.colors.background).toFixed(1),":1)"]})})]})}function Uo(){const e=T(u=>u.site),n=T(u=>u.pageId),s=T(u=>u.locale),a=T(u=>u.ai),r=e.pages.find(u=>u.id===n)??e.pages[0],[i,o]=C.useState(!1),[d,p]=C.useState(!1),c=r.title[s]??"",l=r.description[s]??"";return t.jsxs("div",{children:[t.jsxs(P,{title:`SEO · /${r.slug}`,children:[t.jsx(L,{label:"Title",count:{n:Ge(e,c).length,min:30,max:60},hint:`${x("В Google","In Google")}: ${Ge(e,c)}`,children:u=>t.jsx(R,{id:u,value:c,onChange:m=>j(Re(e,r.id,{title:{...r.title,[s]:m.target.value}}))})}),t.jsx(L,{label:"Description",count:{n:l.length,min:120,max:160},children:u=>t.jsx(be,{id:u,value:l,onChange:m=>j(Re(e,r.id,{description:{...r.description,[s]:m.target.value}}))})}),t.jsxs("div",{className:"mb-3 flex items-center justify-between gap-2 text-sm text-slate-200",children:[t.jsxs("span",{children:["URL: ",t.jsxs("code",{className:"text-indigo-200",children:["/",r.slug]})]}),r.slug?t.jsx($,{size:"sm",variant:"secondary",onClick:()=>p(!0),children:x("Изменить URL","Change URL")}):null]}),d?t.jsx(xs,{page:r,T:x,onClose:()=>p(!1)}):null,t.jsxs("label",{className:"mb-3 flex items-center gap-2 text-sm text-slate-200",children:[t.jsx("input",{type:"checkbox",className:"accent-indigo-500",checked:r.noindex,onChange:u=>j(Re(e,r.id,{noindex:u.target.checked}))}),"noindex"]}),t.jsx(Ce,{feature:"ai.basic",children:t.jsxs($,{size:"sm",variant:"secondary",disabled:i,onClick:async()=>{o(!0);try{const u=await Fs(new It(a,A().platform.http),e,r,s),m=A().site;j(Re(m,r.id,{title:{...r.title,[s]:u.title},description:{...r.description,[s]:u.description}}))}catch(u){q(u instanceof Rt?u.hint(et()?"ru":"en"):u.message)}finally{o(!1)}},children:["✨ ",i?"…":x("Сгенерировать ИИ","Generate with AI")]})})]}),t.jsxs(P,{title:x("Сайт","Site"),children:[t.jsx(L,{label:x("Домен (canonical)","Domain (canonical)"),hint:"https://www.example.com",children:u=>t.jsx(R,{id:u,value:e.meta.baseUrl,onChange:m=>j({...e,meta:{...e.meta,baseUrl:m.target.value.trim().replace(/\/+$/,"")}},{guard:!1})})}),t.jsx(L,{label:x("Организация","Organisation"),children:u=>t.jsx(R,{id:u,value:e.seo.organization.name,onChange:m=>j({...e,seo:{...e.seo,organization:{...e.seo.organization,name:m.target.value}}})})}),t.jsx(L,{label:"E-mail",children:u=>t.jsx(R,{id:u,type:"email",value:e.seo.organization.email,onChange:m=>j({...e,seo:{...e.seo,organization:{...e.seo.organization,email:m.target.value}}})})}),t.jsx(L,{label:x("Телефон","Phone"),children:u=>t.jsx(R,{id:u,value:e.seo.organization.phone,onChange:m=>j({...e,seo:{...e.seo,organization:{...e.seo.organization,phone:m.target.value}}})})}),t.jsx(L,{label:x("Адрес","Address"),children:u=>t.jsx(R,{id:u,value:e.seo.organization.address,onChange:m=>j({...e,seo:{...e.seo,organization:{...e.seo.organization,address:m.target.value}}})})}),t.jsx(L,{label:"Open Graph image",hint:"/assets/… or https://…",children:u=>t.jsx(R,{id:u,value:e.seo.ogImage,onChange:m=>j({...e,seo:{...e.seo,ogImage:m.target.value}})})})]})]})}function Ho(){const e=T(d=>d.site),n=T(d=>d.locale),s=T(d=>d.mode),[a,r]=C.useState(e.collections[0]?.id??""),i=e.collections.find(d=>d.id===a),o=d=>j({...e,collections:e.collections.map(p=>p.id===a?d:p)});return t.jsxs("div",{children:[t.jsxs(P,{title:x("Коллекции (каталог, новости)","Collections (catalogue, news)"),children:[e.collections.length?t.jsx(F,{"aria-label":"Collection",value:a,onChange:d=>r(d.target.value),children:e.collections.map(d=>t.jsxs("option",{value:d.id,children:[M(d.label,n)||d.id," (",d.items.length,")"]},d.id))}):t.jsx("p",{className:"text-xs text-slate-500",children:"—"}),i?t.jsxs("div",{className:"mt-3 space-y-2",children:[i.items.map((d,p)=>t.jsxs("details",{className:"rounded-lg bg-slate-950/60 ring-1 ring-slate-800",children:[t.jsxs("summary",{className:"flex cursor-pointer justify-between gap-2 px-3 py-2 text-xs text-slate-200",children:[t.jsx("span",{className:"truncate",children:M(d.data.title,n)||d.slug}),d.draft?t.jsx(ie,{tone:"amber",children:"draft"}):null]}),t.jsxs("div",{className:"px-3 pb-3",children:[i.fields.filter(c=>c.type!=="image").map(c=>{const l=d.data[c.key],u=c.localized?l?.[n]??"":l===void 0?"":String(l),m=y=>o({...i,items:i.items.map((f,h)=>h!==p?f:{...f,data:{...f.data,[c.key]:c.localized?{...f.data[c.key]??{},[n]:y}:c.type==="number"?y===""?void 0:Number(y):y}})});return t.jsx(L,{label:M(c.label,n)||c.key,children:y=>c.type==="richtext"?t.jsx(be,{id:y,rows:5,value:u,onChange:f=>m(f.target.value)}):c.type==="select"?t.jsxs(F,{id:y,value:u,onChange:f=>m(f.target.value),children:[t.jsx("option",{value:""}),(c.options??[]).map(f=>t.jsx("option",{children:f},f))]}):t.jsx(R,{id:y,value:u,onChange:f=>m(f.target.value)})},c.key)}),t.jsxs("div",{className:"flex gap-2",children:[t.jsx($,{size:"sm",variant:"secondary",onClick:()=>o({...i,items:i.items.map((c,l)=>l===p?{...c,draft:!c.draft}:c)}),children:d.draft?x("Опубликовать","Publish"):x("В черновик","To draft")}),t.jsx($,{size:"sm",variant:"danger",onClick:()=>o({...i,items:i.items.filter((c,l)=>l!==p)}),children:x("Удалить","Delete")})]})]})]},d.id)),t.jsxs($,{size:"sm",onClick:()=>o({...i,items:[{id:`it_${Date.now().toString(36)}`,slug:`item-${i.items.length+1}`,draft:!0,publishedAt:new Date().toISOString(),data:{title:{[n]:x("Новая запись","New item")}}},...i.items]}),children:["+ ",x("Добавить запись","Add item")]}),s==="pro"?t.jsx(Go,{json:JSON.stringify(i.fields,null,2),onApply:d=>o({...i,fields:d})},i.id):null]}):null]}),t.jsx(Wo,{}),t.jsx(P,{title:x("Админка /admin","/admin panel"),children:t.jsxs(Ce,{feature:"admin",children:[t.jsxs("label",{className:"mb-3 flex items-center gap-2 text-sm text-slate-200",children:[t.jsx("input",{type:"checkbox",className:"accent-indigo-500",checked:e.admin.enabled,onChange:d=>j({...e,admin:{...e.admin,enabled:d.target.checked}})}),x("Включить /admin в экспорт PHP и Next.js","Include /admin in PHP and Next.js exports")]}),t.jsx(L,{label:x("Пресет админки","Admin preset"),children:d=>t.jsxs(F,{id:d,value:e.admin.preset,onChange:p=>j({...e,admin:{...e.admin,preset:p.target.value}}),children:[t.jsx("option",{value:"landing",children:x("Визитка / Лендинг — тексты, SEO, заявки","Landing — texts, SEO, leads")}),t.jsx("option",{value:"catalog",children:x("Каталог / Магазин — товары, категории, цены, статусы заказов, CSV","Catalogue / Shop — products, categories, prices, order statuses, CSV")}),t.jsx("option",{value:"blog",children:x("Блог / Контент — статьи, рубрики, черновики","Blog / Content — articles, categories, drafts")})]})}),t.jsx(Ce,{feature:"admin.whiteLabel",children:t.jsx(L,{label:x("Название в админке (white-label)","Admin name (white-label)"),hint:x("Показывается клиенту в /admin вместо «webstudio Baddyy».","Shown to your client in /admin instead of “webstudio Baddyy”."),children:d=>t.jsx(R,{id:d,maxLength:60,value:e.admin.brand,placeholder:"Acme CMS",onChange:p=>j({...e,admin:{...e.admin,brand:p.target.value}})})})}),t.jsx(L,{label:x("Хранить бэкапов","Backups to keep"),children:d=>t.jsx(R,{id:d,type:"number",min:1,max:200,value:e.admin.backupsKeep,onChange:p=>j({...e,admin:{...e.admin,backupsKeep:Math.max(1,Math.min(200,Number(p.target.value)||20))}})})}),t.jsx(Jo,{})]})}),t.jsxs(P,{title:x("Интеграции и аналитика","Integrations & analytics"),children:[t.jsx(L,{label:"Google Analytics 4",hint:x("Аналитика ставит cookie — добавьте уведомление и обновите политику.","Analytics sets cookies — add a notice and update the privacy policy."),children:d=>t.jsx(Ve,{id:d,value:e.integrations.gaId,placeholder:"G-XXXXXXX",pattern:/^(G-[A-Z0-9]{4,})?$/,upper:!0,onCommit:p=>j({...A().site,integrations:{...A().site.integrations,gaId:p}},{guard:!1})})}),t.jsx(L,{label:"Google Tag Manager",children:d=>t.jsx(Ve,{id:d,value:e.integrations.gtmId,placeholder:"GTM-XXXXXX",pattern:/^(GTM-[A-Z0-9]{4,})?$/,upper:!0,onCommit:p=>j({...A().site,integrations:{...A().site.integrations,gtmId:p}},{guard:!1})})}),t.jsx(L,{label:"Webhook (HTTPS)",hint:x("Telegram-бот настраивается в /admin → Интеграции (токен не попадает в экспорт).","Telegram bot is configured in /admin → Integrations (the token never enters the export)."),children:d=>t.jsx(Ve,{id:d,value:e.integrations.webhookUrl,placeholder:"https://hooks.example.com/…",pattern:/^(https:\/\/\S+)?$/,onCommit:p=>j({...A().site,integrations:{...A().site.integrations,webhookUrl:p}},{guard:!1})})})]})]})}const qo=["text","email","tel","date","textarea","select","checkbox"];function Wo(){const e=T(i=>i.site),n=T(i=>i.locale),s=i=>j({...A().site,forms:i}),a=i=>Object.fromEntries(e.meta.locales.map(o=>[o,i])),r=(i,o)=>s(e.forms.map((d,p)=>p===i?{...d,...o}:d));return t.jsx(P,{title:x("Формы заявок","Lead forms"),actions:t.jsxs($,{size:"sm",variant:"secondary",onClick:()=>{const i=new Set(e.forms.map(d=>d.id));let o="form";for(let d=2;i.has(o);d++)o=`form-${d}`;s([...e.forms,{id:o,endpoint:"",notifyEmail:"",submitLabel:a(x("Отправить","Send")),successMessage:a(x("Спасибо! Мы скоро ответим.","Thank you! We will reply soon.")),fields:[{name:"name",type:"text",label:a(x("Имя","Name")),required:!0,maxLength:120},{name:"email",type:"email",label:a("Email"),required:!0,maxLength:200},{name:"message",type:"textarea",label:a(x("Сообщение","Message")),required:!1,maxLength:4e3}]}])},children:["+ ",x("Форма","Form")]}),children:e.forms.map((i,o)=>t.jsxs("details",{className:"mb-3 rounded-lg border border-slate-800",open:e.forms.length===1,children:[t.jsxs("summary",{className:"cursor-pointer px-3 py-2 text-xs font-semibold text-slate-200",children:[i.id," · ",i.fields.length," ",x("полей","fields")]}),t.jsxs("div",{className:"px-3 pb-3",children:[t.jsx(L,{label:x("Текст кнопки","Button text"),children:d=>t.jsx(R,{id:d,value:i.submitLabel[n]??"",onChange:p=>r(o,{submitLabel:{...i.submitLabel,[n]:p.target.value}})})}),t.jsx(L,{label:x("Сообщение после отправки","Success message"),children:d=>t.jsx(R,{id:d,value:i.successMessage[n]??"",onChange:p=>r(o,{successMessage:{...i.successMessage,[n]:p.target.value}})})}),i.fields.map((d,p)=>{const c=l=>r(o,{fields:i.fields.map((u,m)=>m===p?{...u,...l}:u)});return t.jsxs("fieldset",{className:"mb-2 rounded-lg bg-slate-950/60 p-2 ring-1 ring-slate-800",children:[t.jsxs("legend",{className:"px-1 text-[11px] text-slate-400",children:[x("Поле","Field")," ",p+1]}),t.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[t.jsx(L,{label:x("Подпись","Label"),children:l=>t.jsx(R,{id:l,value:d.label[n]??"",onChange:u=>c({label:{...d.label,[n]:u.target.value}})})}),t.jsx(L,{label:x("Тип","Type"),children:l=>t.jsx(F,{id:l,value:d.type,onChange:u=>c({type:u.target.value,options:u.target.value==="select"?d.options?.length?d.options:["Option 1","Option 2"]:void 0}),children:qo.map(u=>t.jsx("option",{children:u},u))})})]}),t.jsx(L,{label:x("Имя в заявке (латиница)","Name in the lead (latin)"),children:l=>t.jsx(R,{id:l,value:d.name,onChange:u=>{const m=u.target.value.toLowerCase().replace(/[^a-z0-9_]/g,"");/^[a-z]/.test(m)&&!i.fields.some((y,f)=>f!==p&&y.name===m)&&c({name:m})}})}),d.type==="select"?t.jsx(L,{label:x("Варианты (по строке)","Options (one per line)"),children:l=>t.jsx(be,{id:l,value:(d.options??[]).join(`
`),onChange:u=>c({options:u.target.value.split(`
`).map(m=>m.trim()).filter(Boolean).slice(0,50)})})}):null,t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[t.jsxs("label",{className:"flex items-center gap-1 text-xs text-slate-300",children:[t.jsx("input",{type:"checkbox",className:"accent-indigo-500",checked:d.required,onChange:l=>c({required:l.target.checked})}),x("Обязательное","Required")]}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Up",disabled:p===0,onClick:()=>{const l=[...i.fields];[l[p-1],l[p]]=[l[p],l[p-1]],r(o,{fields:l})},children:"↑"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Remove field",disabled:i.fields.length<=1,onClick:()=>r(o,{fields:i.fields.filter((l,u)=>u!==p)}),children:"✕"})]})]},p)}),t.jsxs($,{size:"sm",variant:"secondary",disabled:i.fields.length>=20,onClick:()=>{let d="field";for(let p=2;i.fields.some(c=>c.name===d);p++)d=`field_${p}`;r(o,{fields:[...i.fields,{name:d,type:"text",label:a(x("Новое поле","New field")),required:!1,maxLength:500}]})},children:["+ ",x("Поле","Field")]}),t.jsx(L,{label:x("Endpoint для HTML-экспорта","Endpoint for HTML export"),hint:x("Пусто — форма откроет почту посетителя (mailto). PHP/Next сохраняют заявки сами.","Empty → visitor’s mail app (mailto). PHP/Next store leads themselves."),children:d=>t.jsx(Ve,{id:d,value:i.endpoint,placeholder:"https://formspree.io/f/…",pattern:/^(https:\/\/\S+)?$/,onCommit:p=>r(o,{endpoint:p})})}),t.jsx(L,{label:x("Дублировать заявки на e-mail","Copy leads to e-mail"),children:d=>t.jsx(R,{id:d,type:"email",value:i.notifyEmail,onChange:p=>r(o,{notifyEmail:p.target.value.trim()})})}),e.forms.length>1?t.jsx($,{size:"sm",variant:"danger",onClick:()=>s(e.forms.filter((d,p)=>p!==o)),children:x("Удалить форму","Delete form")}):null]})]},i.id))})}function Vo(){const e=T(r=>r.site),n=T(r=>r.locale),s=r=>j({...A().site,navigation:r}),a=e.pages.map(r=>r.slug?`/${r.slug}`:"/");return t.jsxs(P,{title:x("Меню сайта","Site menu"),actions:t.jsx($,{size:"sm",variant:"secondary",onClick:()=>s([...e.navigation,{label:Object.fromEntries(e.meta.locales.map(r=>[r,x("Ссылка","Link")])),href:"/"}]),children:"+"}),children:[e.navigation.length===0?t.jsx("p",{className:"text-xs text-slate-500",children:x("Меню пустое — добавьте пункт.","The menu is empty — add an item.")}):null,t.jsx("ul",{className:"space-y-2",children:e.navigation.map((r,i)=>t.jsxs("li",{className:"rounded-lg bg-slate-950/60 p-2 ring-1 ring-slate-800",children:[t.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[t.jsx(R,{"aria-label":x("Текст пункта","Item label"),value:r.label[n]??"",onChange:o=>s(e.navigation.map((d,p)=>p===i?{...d,label:{...d.label,[n]:o.target.value}}:d))}),t.jsx(R,{"aria-label":x("Адрес пункта","Item URL"),list:"wb-nav-pages",value:r.href,onChange:o=>s(e.navigation.map((d,p)=>p===i?{...d,href:o.target.value.trim()}:d))})]}),t.jsxs("div",{className:"mt-1 flex gap-1",children:[t.jsx($,{size:"sm",variant:"ghost","aria-label":"Up",disabled:i===0,onClick:()=>{const o=[...e.navigation];[o[i-1],o[i]]=[o[i],o[i-1]],s(o)},children:"↑"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Down",disabled:i===e.navigation.length-1,onClick:()=>{const o=[...e.navigation];[o[i+1],o[i]]=[o[i],o[i+1]],s(o)},children:"↓"}),t.jsx($,{size:"sm",variant:"ghost","aria-label":"Remove",onClick:()=>s(e.navigation.filter((o,d)=>d!==i)),children:"✕"})]})]},i))}),t.jsx("datalist",{id:"wb-nav-pages",children:a.map(r=>t.jsx("option",{value:r},r))})]})}function Ve({id:e,value:n,placeholder:s,pattern:a,upper:r,onCommit:i}){const[o,d]=C.useState(n),p=a.test(o);return t.jsxs(t.Fragment,{children:[t.jsx(R,{id:e,value:o,placeholder:s,"aria-invalid":!p,onChange:c=>{const l=r?c.target.value.toUpperCase().trim():c.target.value.trim();d(l),a.test(l)&&i(l)}}),p?null:t.jsx("p",{className:"mt-1 text-[11px] text-amber-300",children:x("Формат неверный — значение не сохранено","Invalid format — not saved")})]})}function Go({json:e,onApply:n}){const[s,a]=C.useState(e),[r,i]=C.useState("");return t.jsx(L,{label:x("Схема полей (JSON, Профи)","Field schema (JSON, Pro)"),children:o=>t.jsxs(t.Fragment,{children:[t.jsx(be,{id:o,rows:8,className:"font-mono text-[11px]",value:s,onChange:d=>a(d.target.value)}),r?t.jsx("p",{className:"text-[11px] text-rose-300",children:r}):null,t.jsx($,{size:"sm",className:"mt-2",onClick:async()=>{const{CollectionField:d}=await Ms(async()=>{const{CollectionField:p}=await Promise.resolve().then(()=>Ti);return{CollectionField:p}},void 0,import.meta.url);try{const p=d.array().min(1).safeParse(JSON.parse(s));if(!p.success){i(p.error.issues[0]?.message??"invalid");return}n(p.data),i("")}catch(p){i(p.message)}},children:x("Применить схему","Apply schema")})]})})}function Jo(){const e=T(a=>a.ai),[n,s]=C.useState(!1);return t.jsx(Ce,{feature:"ai.advanced",children:t.jsxs($,{size:"sm",variant:"secondary",disabled:n,onClick:async()=>{s(!0);try{const a=A().site,r=await Bs(new It(e,A().platform.http),a,a.meta.name),i=new Set(a.collections.map(o=>o.id));j({...a,collections:[...a.collections,...r.filter(o=>!i.has(o.id))]}),q(x(`Добавлено коллекций: ${r.filter(o=>!i.has(o.id)).length}`,`Collections added: ${r.filter(o=>!i.has(o.id)).length}`))}catch(a){q(a instanceof Rt?a.hint(et()?"ru":"en"):a.message)}finally{s(!1)}},children:["✨ ",n?"…":x("Схема разделов админки (ИИ)","Admin sections schema (AI)")]})})}function Xo(){const e=T(h=>h.ai),n=T(h=>h.site),s=T(h=>h.sectionId),a=T(h=>h.locale),[r,i]=C.useState(null),[o,d]=C.useState(""),[p,c]=C.useState(""),[l,u]=C.useState("de"),m=()=>new It(e,A().platform.http),y=async(h,g)=>{const b=h==="check"?null:Mo(e);if(b){if(!await workspaceDialog(x(`Тексты вашего сайта будут отправлены на сторонний сервер ${b} и обработаны по его условиям. Отправить?`,`Your site texts will be sent to the third-party server ${b} and processed under its terms. Send them?`)))return;await ge({ai:{...e,consentedHost:b}})}d(h);try{await g()}catch(w){i({ok:!1,text:w instanceof Rt?`${w.hint(et()?"ru":"en")} (${w.message.slice(0,120)})`:w.message})}finally{d("")}},f=s?Ae(n,s)?.section:void 0;return t.jsxs("div",{children:[t.jsxs(P,{title:x("Локальный ИИ-сервер","Local AI server"),children:[t.jsx("div",{className:"mb-3 flex flex-wrap gap-2",children:Ds.map(h=>t.jsx($,{size:"sm",variant:"secondary",onClick:()=>{ge({ai:{...e,baseUrl:h.baseUrl}})},children:h.label},h.id))}),t.jsx(L,{label:x("Адрес (OpenAI-совместимый)","Address (OpenAI-compatible)"),hint:x("Телефон: укажите IP компьютера в Wi-Fi, например http://192.168.1.10:11434/v1","Phone: use the PC’s Wi-Fi IP, e.g. http://192.168.1.10:11434/v1"),children:h=>t.jsx(R,{id:h,value:e.baseUrl,onChange:g=>{ge({ai:{...e,baseUrl:g.target.value}})}})}),ys(e.baseUrl)?null:t.jsx("p",{className:"mb-3 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-200",role:"alert",children:x("Этот адрес не локальный: тексты вашего сайта будут отправляться на сторонний сервер. Убедитесь, что доверяете ему и что это допускают его условия.","This address is not local: your site texts will be sent to a third-party server. Make sure you trust it and its terms allow this.")}),t.jsx(L,{label:x("API-ключ (если нужен)","API key (if required)"),children:h=>t.jsx(R,{id:h,type:"password",autoComplete:"off",value:e.apiKey??"",onChange:g=>{ge({ai:{...e,apiKey:g.target.value}})}})}),t.jsx($,{size:"sm",disabled:!!o,onClick:()=>y("check",async()=>{const h=await m().check();i({ok:!0,text:`${h.server} · ${h.models.length} ${x("моделей","models")} · ${h.latencyMs} ms`,models:h.models}),!e.model&&h.models[0]&&ge({ai:{...e,model:h.models[0]}})}),children:o==="check"?"…":x("Проверить подключение","Check connection")}),r?t.jsxs("p",{className:K("mt-3 rounded-lg px-3 py-2 text-xs",r.ok?"bg-emerald-500/10 text-emerald-200":"bg-rose-500/10 text-rose-200"),role:"status",children:[r.ok?"● ":"○ ",r.text]}):null,t.jsx(L,{label:x("Модель","Model"),children:h=>r?.models?.length?t.jsx(F,{id:h,value:e.model,onChange:g=>{ge({ai:{...e,model:g.target.value}})},children:r.models.map(g=>t.jsx("option",{children:g},g))}):t.jsx(R,{id:h,value:e.model,placeholder:"llama3.1:8b",onChange:g=>{ge({ai:{...e,model:g.target.value}})}})})]}),t.jsx(P,{title:x("Тексты секции","Section texts"),children:t.jsxs(Ce,{feature:"ai.basic",children:[f?t.jsxs(t.Fragment,{children:[t.jsx(L,{label:x("Задание (необязательно)","Instruction (optional)"),children:h=>t.jsx(be,{id:h,value:p,onChange:g=>c(g.target.value),placeholder:x("Короче, деловой тон, упор на сроки…","Shorter, business tone, focus on lead times…")})}),t.jsxs($,{size:"sm",disabled:!!o,onClick:()=>y("texts",async()=>{const h=await Us(m(),n,f,a,p);j(kt(A().site,f.id,{props:h})),q(x("Тексты обновлены — проверьте их","Texts updated — please review"))}),children:["✨ ",o==="texts"?"…":x("Переписать тексты","Rewrite texts")]})]}):t.jsx("p",{className:"text-xs text-slate-500",children:x("Выберите секцию на холсте.","Select a section on the canvas.")}),t.jsxs($,{size:"sm",variant:"secondary",className:"mt-2",disabled:!!o,onClick:()=>y("alt",async()=>{j(await Hs(m(),A().site,a)),q(x("Alt-описания добавлены","Alt texts added"))}),children:["✨ ",o==="alt"?"…":x("Заполнить alt у всех изображений","Fill alt texts for all images")]})]})}),t.jsx(P,{title:x("Перевод всего сайта","Translate the whole site"),children:t.jsxs(Ce,{feature:"ai.advanced",children:[t.jsx(L,{label:x("Язык","Language"),children:h=>t.jsx(F,{id:h,value:l,onChange:g=>u(g.target.value),children:["en","ru","de","fr","es","it","pt","tr","id","zh","ar","uk","kk","hy","ja","ko"].filter(g=>g!==n.meta.defaultLocale).map(g=>t.jsx("option",{value:g,children:Os(g)},g))})}),t.jsxs($,{size:"sm",disabled:!!o,onClick:()=>y("translate",async()=>{const h=A();if(!n.meta.locales.includes(l)&&n.meta.locales.length>=h.ent.limits.locales){ze();return}j(await qs(m(),A().site,n.meta.defaultLocale,l,{onProgress:(g,b)=>i({ok:!0,text:`${g}/${b}`})})),Jn(l),q(x("Перевод готов — проверьте ключевые страницы","Translation done — review key pages"))}),children:["✨ ",o==="translate"?"…":x("Перевести","Translate")]})]})})]})}function Yo(){const e=T(g=>g.site),n=T(g=>g.lang),[s,a]=C.useState("html"),[r,i]=C.useState(null),[o,d]=C.useState(null),[p,c]=C.useState(null),[l,u]=C.useState(""),m=()=>zo(A().site,A().ent,s),y=(o?.final??r)?.issues??[],f=y.filter(g=>!ws(e,g)),h=y.length>f.length;return t.jsxs("div",{children:[t.jsxs(P,{title:x("QA-аудит по правилам Google","Google-rules QA audit"),children:[t.jsx(L,{label:x("Проверять экспорт","Audit export"),children:g=>t.jsxs(F,{id:g,value:s,onChange:b=>a(b.target.value),children:[t.jsx("option",{value:"html",children:"HTML"}),t.jsx("option",{value:"php",children:"PHP"}),t.jsx("option",{value:"next",children:"Next.js"})]})}),t.jsxs("div",{className:"flex flex-wrap gap-2",children:[t.jsx($,{size:"sm",disabled:!!l,onClick:()=>{u("a"),setTimeout(()=>{d(null),i(Te(A().site,s,m())),u("")},10)},children:l==="a"?"…":x("Проверить","Run audit")}),t.jsx($,{size:"sm",variant:"secondary",disabled:!!l,onClick:()=>{ct("qa.autofix")&&(u("f"),setTimeout(()=>{const g=Io(A().site,s,m());g.site!==A().site&&j(g.site,{guard:!1}),d(g),i(null),u("")},10))},children:l==="f"?"…":x("Auto-Fix + перепроверка","Auto-Fix + re-check")}),t.jsx($,{size:"sm",variant:"ghost",disabled:!!l,onClick:async()=>{u("v"),c(await Ri(A().site.pages.map(g=>g.id))),u("")},children:l==="v"?"…":x("Адаптив 360/768/1280","Responsive 360/768/1280")})]}),A().ent.can("qa.autofix")?null:t.jsxs("p",{className:"mt-2 text-[11px] text-slate-500",children:["Auto-Fix: ",Ps["qa.autofix"][n]," — Pro"]})]}),o?t.jsxs(P,{title:x("Цикл перепроверки","Re-check cycle"),children:[t.jsx("p",{className:"mb-2 text-sm",children:t.jsx(ie,{tone:o.status==="ready"?"green":"amber",children:o.status==="ready"?x("Готово: 0 ошибок","Ready: 0 errors"):o.status==="needs_input"?x("Нужны ваши данные","Needs your input"):o.status})}),t.jsx("ol",{className:"space-y-1 text-xs text-slate-300",children:o.rounds.map(g=>t.jsxs("li",{children:["#",g.n,": ",g.errors," ",x("ошибок","errors"),", ",g.warnings," ",x("предупреждений","warnings"),", score ",g.score,g.fixed.length?` → ${x("исправлено","fixed")}: ${g.fixed.join(", ")}`:""]},g.n))}),!h&&o.needsInput.some(g=>g.fix==="input:domain")?t.jsx(Ko,{}):null,o.needsInput.some(g=>g.fix==="input:withdrawn")&&$e(A().site).length?t.jsx($s,{hits:$e(A().site)}):null]}):null,r||o?t.jsxs(P,{title:`${x("Замечания","Findings")} · score ${gs(f,(o?.final??r).pages).score}`,children:[f.length===0?t.jsxs("p",{className:"text-sm text-emerald-300",children:["✓ ",x("Ошибок и предупреждений нет","No errors or warnings")]}):null,h?t.jsx(vs,{}):null,t.jsx("ul",{className:"space-y-2",children:f.slice(0,80).map((g,b)=>t.jsxs("li",{className:"rounded-lg bg-slate-950/60 p-2 text-xs ring-1 ring-slate-800",children:[t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx(ie,{tone:g.severity==="error"?"red":g.severity==="warning"?"amber":"slate",children:g.severity}),t.jsx("span",{className:"text-slate-500",children:g.category}),g.fix&&!g.fix.startsWith("input:")?t.jsx(ie,{tone:"indigo",children:"auto-fix"}):null]}),t.jsx("p",{className:"mt-1 text-slate-200",children:g.message[n]}),t.jsx("p",{className:"text-[10px] text-slate-500",children:g.file})]},b))}),r&&r.issues.some(g=>g.fix&&!g.fix.startsWith("input:"))?t.jsx($,{size:"sm",className:"mt-3",onClick:()=>{if(!ct("qa.autofix"))return;const g=bt(A().site,r.issues);j(g.site,{guard:!1}),i(Te(A().site,s,m())),q(`${x("Исправлено","Fixed")}: ${g.applied.join(", ")||"—"}`)},children:x("Исправить автоматически","Fix automatically")}):null]}):null,p?t.jsx(P,{title:x("Визуальная проверка адаптива","Visual responsive check"),children:p.filter(g=>g.overflow).length===0?t.jsxs("p",{className:"text-sm text-emerald-300",children:["✓ ",x("Нет горизонтальной прокрутки ни на одном экране","No horizontal scrolling at any width")]}):p.filter(g=>g.overflow).map((g,b)=>t.jsxs("p",{className:"text-xs text-rose-300",children:["✗ /",e.pages.find(w=>w.id===g.pageId)?.slug," @ ",g.width,"px — ",x("горизонтальный скролл","horizontal overflow")]},b))}):null]})}function Ko(){const[e,n]=C.useState("");return t.jsxs("div",{className:"mt-3 rounded-lg bg-amber-500/10 p-3",children:[t.jsx(L,{label:x("Домен сайта для canonical, sitemap и hreflang","Site domain for canonical, sitemap and hreflang"),children:s=>t.jsx(R,{id:s,value:e,placeholder:"www.example.com",onChange:a=>n(a.target.value)})}),t.jsx($,{size:"sm",onClick:()=>{const s=us(e);if(!s.ok){q(x("Некорректный домен","Invalid domain"));return}const a=A().site;j({...a,meta:{...a.meta,baseUrl:`https://${s.domain}`}},{guard:!1}),q(x("Домен сохранён — запустите перепроверку","Domain saved — run the re-check"))},children:x("Сохранить домен","Save domain")})]})}const Zo=new Set(["canonical-missing","robots-sitemap","sitemap-absolute"]);function ws(e,n){return!e.meta.baseUrl&&Zo.has(n.rule)}function vs(){return t.jsxs("div",{className:"mb-3 rounded-lg bg-slate-950/60 p-3 ring-1 ring-slate-800",children:[t.jsx("p",{className:"text-sm text-slate-300",children:x("ZIP можно скачать без домена. Перед публикацией укажите домен сайта, чтобы добавить канонические адреса и карту сайта.","You can download the ZIP without a domain. Before publishing, set the site domain to add canonical URLs and a sitemap.")}),t.jsx($,{size:"sm",variant:"secondary",className:"mt-2",onClick:()=>Je("publish"),children:x("Настроить домен","Set site domain")})]})}function $s({hits:e}){const[n,s]=C.useState(!1),a=[...new Map(e.map(i=>[i.rule,i.reason])).values()],r=n?e:e.slice(0,6);return t.jsxs("div",{role:"alert","aria-label":x("Экспорт ограничен","Export restricted"),className:"mb-3 rounded-xl bg-red-500/10 p-3 ring-1 ring-red-500/40",children:[t.jsx("p",{className:"text-sm font-semibold text-red-200",children:x("Экспорт ограничен: в проекте остались материалы снятого шаблона","Export restricted: the project still holds withdrawn template material")}),a.map(i=>t.jsx("p",{className:"mt-1 text-xs text-slate-300",children:x(i.ru,i.en)},i.en)),t.jsx("p",{className:"mt-2 text-xs text-slate-400",children:x(`Где (${e.length}):`,`Where (${e.length}):`)}),t.jsx("ul",{className:"mt-1 space-y-1 text-xs",children:r.map((i,o)=>t.jsxs("li",{className:"flex flex-wrap items-center gap-2",children:[t.jsx("span",{className:"rounded bg-slate-950/60 px-1.5 py-0.5 text-red-200",children:i.match}),t.jsx("span",{className:"min-w-0 break-words text-slate-400",children:i.where}),i.pageId?t.jsx("button",{type:"button",className:"text-indigo-300 underline",onClick:()=>{Pe(i.pageId),i.sectionId&&je(i.sectionId)},children:x("Перейти","Go to")}):null]},o))}),e.length>6&&!n?t.jsx("button",{type:"button",className:"mt-1 text-xs text-indigo-300 underline",onClick:()=>s(!0),children:x(`Показать все (${e.length})`,`Show all (${e.length})`)}):null,t.jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:t.jsx($,{size:"sm",onClick:()=>{j(Gn(A().site),{guard:!1}),q(x("Заменено нейтральным текстом — проверьте и впишите свои данные. Отмена: Ctrl+Z","Replaced with neutral text — review it and add your own details. Undo: Ctrl+Z"))},children:x("Заменить нейтральным текстом","Replace with neutral text")})}),t.jsx("p",{className:"mt-2 text-[11px] text-slate-500",children:x("Меняются только перечисленные места (и цвета темы, если они совпадают со снятой палитрой). Остальные тексты, страницы, изображения и формы остаются как есть. После замены экспорт снова доступен.","Only the places listed change (and the theme colours if they match the withdrawn palette). Other texts, pages, images and forms stay as they are. Export is available again after the replacement.")})]})}function ExportPassportDetails({target}) {
  const language = T(state => state.lang);
  const copy = passportCopy(target, language);
  const ru = language === "ru";
  return t.jsxs("div", {
    className: "mt-2 space-y-1 text-xs text-slate-400",
    children: [
      t.jsx("p", {children: copy.requirements}),
      t.jsx("p", {children: copy.forms}),
      t.jsxs("details", {
        className: "rounded-lg border border-slate-700 px-2 py-1",
        children: [
          t.jsx("summary", {className:"cursor-pointer font-semibold",children:ru?"Паспорт экспорта":"Export passport"}),
          t.jsx("p", {children:ru?"Минимальный тариф: "+copy.plan:"Minimum plan: "+copy.plan}),
          t.jsxs("p", {children:[ru?"Редактируемый проект: ":"Editable project: ",t.jsx("code",{children:copy.projectFile})]}),
          t.jsxs("p", {children:[ru?"Список файлов и результат QA: ":"File inventory and QA result: ",t.jsx("code",{children:"export-report.json"})]})
        ]
      })
    ]
  });
}
function Qo(){const e=T(m=>m.site),n=T(m=>m.ent),s=T(m=>m.platform),[a,r]=C.useState(null),[i,o]=C.useState([]),[d,p]=C.useState(null),c=[{id:"html",feature:"export.html",title:"HTML5 + Tailwind + JS",desc:x("Статический хостинг. Для приёма заявок подключите URL обработчика формы.","Static hosting. Connect a form endpoint to receive submissions.")},{id:"php",feature:"export.php",title:"HTML + PHP / SQLite",desc:x("PHP 8.1+: обработка заявок на сервере, опциональная /admin. При обновлении сохраните рабочую папку data/.","PHP 8.1+: server-side forms and optional /admin. Preserve the live data/ directory when updating.")},{id:"next",feature:"export.next",title:"Next.js (App Router + TS)",desc:x("Node.js или Docker. Для заявок и /admin нужен постоянный диск.","Node.js or Docker. Leads and /admin require persistent storage.")}],l=$e(e);async function u(m,y,f=!1){if(l.length){q(x("Сначала замените материалы снятого шаблона (см. выше)","Replace the withdrawn template material first (see above)"));return}if(ct(y)){r(m);try{let h;try{h=Fo(e,n,m)}catch(v){if(v instanceof bs){ze(),q(x(`Тариф позволяет языков: ${v.limit}. Удалите лишние языки или смените тариф.`,`Your plan allows ${v.limit} languages. Remove some or upgrade.`));return}if(v instanceof zs){ze(v.feature);return}throw v}const b=Te(e,m,h).issues.filter(v=>v.severity==="error"&&!ws(e,v)).length;if(p(b),b>0&&!await workspaceDialog(x(`QA нашёл ошибок: ${b}. Экспортировать всё равно? (Рекомендуем сначала «Проверка» → Auto-Fix.)`,`QA found ${b} errors. Export anyway? (We recommend QA → Auto-Fix first.)`)))return;const w=f?Jr(e,h,b):Gr(e,m,h,b),k=await s.saveFile(w.fileName,w.zip,"application/zip");o(w.secrets),await Bn(`export-${m}`),q(k.how==="cancelled"?x("Отменено","Cancelled"):k.how==="share"?x("ZIP передан в окно «Поделиться»","ZIP handed to the share sheet"):k.how==="file"?`${x("Сохранено","Saved")}: ${k.path}`:x("ZIP скачан","ZIP downloaded"))}catch(h){q(h.message)}finally{r(null)}}}return t.jsxs("div",{children:[t.jsxs(P,{title:x("Мульти-экспорт в ZIP","Multi-export to ZIP"),children:[l.length?t.jsx($s,{hits:l}):null,e.meta.baseUrl?null:t.jsx(vs,{}),t.jsx("div",{className:"space-y-3",children:c.map(m=>t.jsxs("div",{className:"rounded-xl bg-slate-950/60 p-3 ring-1 ring-slate-800",children:[t.jsxs("div",{className:"flex items-center justify-between gap-2",children:[t.jsx("p",{className:"text-sm font-semibold text-white",children:m.title}),n.can(m.feature)?t.jsx(ie,{tone:"green",children:"✓"}):t.jsx(ie,{tone:"indigo",children:m.id==="next"?"Studio":"Pro"})]}),t.jsx(ExportPassportDetails,{target:m.id}),t.jsx($,{size:"sm",className:"mt-2",disabled:!!a||l.length>0,onClick:()=>u(m.id,m.feature),children:a===m.id?"…":n.can(m.feature)?x("Экспортировать ZIP","Export ZIP"):`🔒 ${x("Открыть","Unlock")}`}),m.id==="php"&&n.can(m.feature)?t.jsx($,{size:"sm",variant:"secondary",className:"ml-2 mt-2",disabled:!!a||l.length>0,onClick:()=>u("php","export.php",!0),children:x("ZIP для обновления","Update ZIP")}):null]},m.id))}),n.can("branding.remove")?null:t.jsx("p",{className:"mt-3 text-[11px] text-slate-500",children:x("Бесплатный тариф добавляет пометку «Made with webstudio Baddyy». Pro и выше — без пометки.",'The free plan adds a "Made with webstudio Baddyy" badge. Pro and above remove it.')}),e.admin.enabled&&!n.can("admin")?t.jsx("p",{className:"mt-1 text-[11px] text-amber-300",children:x("/admin включится в экспорт после перехода на Studio.","/admin is included once you are on Studio.")}):null]}),d!==null?t.jsx(P,{title:"QA",children:t.jsx("p",{className:"text-sm",children:d===0?t.jsxs(ie,{tone:"green",children:["✓ 0 ",x("ошибок экспорта","export errors")]}):t.jsxs(ie,{tone:"amber",children:[d," ",x("ошибок — откройте «Проверка»","errors — open QA")]})})}):null,i.length?t.jsxs(P,{title:x("Секреты (показаны один раз)","Secrets (shown once)"),children:[i.map(m=>t.jsxs("div",{className:"mb-2",children:[t.jsx("p",{className:"text-xs text-slate-400",children:m.label}),t.jsxs("div",{className:"flex gap-2",children:[t.jsx("code",{className:"flex-1 truncate rounded bg-slate-950 px-2 py-1.5 text-xs text-amber-200",children:m.value}),t.jsx($,{size:"sm",variant:"secondary",onClick:()=>Un(m.value),children:"Copy"})]})]},m.label)),t.jsx("p",{className:"text-[11px] text-slate-500",children:x("Код нужен для первого входа в /admin. Мы его не храним.","Needed for the first /admin login. We do not store it.")})]}):null,t.jsx(P,{title:"site.json",children:t.jsx($,{size:"sm",variant:"secondary",onClick:()=>s.saveFile(`${e.meta.name.replace(/[^\w.-]+/g,"-")}.site.json`,new TextEncoder().encode(Ue(e)),"application/json"),children:x("Сохранить site.json","Save site.json")})})]})}function el(){const e=T(v=>v.site),n=T(v=>v.platform),s=T(v=>v.lang),[a,r]=C.useState(e.meta.baseUrl.replace(/^https?:\/\//,"")),[i,o]=C.useState("static-generic"),[d,p]=C.useState("html"),[c,l]=C.useState(""),[u,m]=C.useState("www"),[y,f]=C.useState(null),[h,g]=C.useState(""),b=us(a),w=b.ok?Zr(b,i,{ip:Qr(c)?c:void 0,canonical:u}):null,k=b.ok&&w?ao(d,i,b,w):null;return t.jsxs("div",{children:[t.jsxs(P,{title:x("Мастер публикации и домена","Publishing & domain wizard"),children:[t.jsx(L,{label:x("Домен","Domain"),children:v=>t.jsx(R,{id:v,value:a,onChange:S=>r(S.target.value),placeholder:"example.com"})}),a&&!b.ok?t.jsx("p",{className:"mb-2 text-xs text-rose-300",children:x("Некорректный домен","Invalid domain")}):null,t.jsx(L,{label:x("Экспорт","Export"),children:v=>t.jsxs(F,{id:v,value:d,onChange:S=>p(S.target.value),children:[t.jsx("option",{value:"html",children:"HTML"}),t.jsx("option",{value:"php",children:"PHP"}),t.jsx("option",{value:"next",children:"Next.js"})]})}),t.jsx(L,{label:x("Хостинг","Hosting"),children:v=>t.jsx(F,{id:v,value:i,onChange:S=>o(S.target.value),children:Object.entries(xt).map(([S,D])=>t.jsx("option",{value:S,children:D.label},S))})}),xt[i].needsIp?t.jsx(L,{label:x("IP-адрес сервера (из панели хостинга)","Server IP (from the hosting panel)"),children:v=>t.jsx(R,{id:v,value:c,onChange:S=>l(S.target.value.trim()),placeholder:"203.0.113.10"})}):null,b.isSubdomain?null:t.jsx(L,{label:x("Основной адрес","Primary address"),children:v=>t.jsxs(F,{id:v,value:u,onChange:S=>m(S.target.value),children:[t.jsxs("option",{value:"www",children:["www.",b.apex||"example.com"]}),t.jsx("option",{value:"apex",children:b.apex||"example.com"})]})}),b.ok&&w?t.jsx($,{size:"sm",variant:"secondary",onClick:()=>{j({...e,meta:{...e.meta,baseUrl:w.canonical}},{guard:!1}),q(`canonical: ${w.canonical}`)},children:x("Использовать как canonical проекта","Use as project canonical")}):null]}),k&&w?t.jsxs(t.Fragment,{children:[k.warning?t.jsx("p",{className:"mx-4 mt-3 rounded-lg bg-amber-500/10 p-3 text-xs text-amber-200",children:k.warning[s]}):null,t.jsxs(P,{title:x("DNS-записи","DNS records"),actions:t.jsx($,{size:"sm",variant:"secondary",onClick:async()=>{f(await to(n.http,b.apex,w))},children:x("Проверить DNS","Check DNS")}),children:[t.jsxs("table",{className:"w-full text-left text-xs",children:[t.jsx("thead",{className:"text-slate-500",children:t.jsxs("tr",{children:[t.jsx("th",{className:"py-1",children:"Type"}),t.jsx("th",{children:"Name"}),t.jsx("th",{children:"Value"}),t.jsx("th",{})]})}),t.jsx("tbody",{children:w.records.map((v,S)=>{const D=y?.[S];return t.jsxs("tr",{className:"border-t border-slate-800 text-slate-200",children:[t.jsx("td",{className:"py-1.5",children:v.type}),t.jsx("td",{children:v.name}),t.jsx("td",{className:"font-mono",children:v.value}),t.jsx("td",{children:D?t.jsx(ie,{tone:D.status==="ok"?"green":D.status==="missing"?"amber":"red",children:D.status}):null})]},S)})})]}),w.notes.includes("ip_required")?t.jsx("p",{className:"mt-2 text-xs text-amber-300",children:x("Укажите IP-адрес сервера.","Enter the server IP address.")}):null,y?.some(v=>v.status==="mismatch")?t.jsxs("p",{className:"mt-2 text-xs text-rose-300",children:[x("Найдены другие значения:","Different values found:")," ",y.filter(v=>v.status==="mismatch").map(v=>`${v.fqdn} → ${v.found.join(", ")}`).join("; ")]}):null,t.jsx("p",{className:"mt-2 text-[11px] text-slate-500",children:x("Изменения DNS распространяются от нескольких минут до 24–48 часов.","DNS changes take from minutes up to 24–48 hours to propagate.")})]}),t.jsxs(P,{title:"HTTPS / SSL",actions:t.jsx($,{size:"sm",variant:"secondary",onClick:async()=>{const v=await an(n.http,w.canonical.replace("https://",""),n.corsFree),S=w.redirectFrom?await an(n.http,w.redirectFrom,n.corsFree):null;g(`${v.url}: ${v.reachable?`OK${v.status?` (${v.status})`:""}`:`✗ ${v.error}`}${S?`
${S.url}: ${S.reachable?`${S.status??""} ${S.redirectedTo?"→ "+S.redirectedTo:""}`:"✗"}`:""}`)},children:x("Проверить HTTPS","Check HTTPS")}),children:[t.jsxs("p",{className:"text-xs text-slate-300",children:[x("Основной адрес","Primary"),": ",t.jsx("strong",{children:w.canonical}),w.redirectFrom?t.jsxs(t.Fragment,{children:[" · 301 ← ",w.redirectFrom]}):null]}),h?t.jsx("pre",{className:"mt-2 whitespace-pre-wrap rounded bg-slate-950 p-2 text-[11px] text-slate-300",children:h}):null]}),t.jsxs(P,{title:x("Шаги","Steps"),children:[t.jsx("ol",{className:"list-decimal space-y-2 pl-5 text-xs text-slate-200",children:k.steps.map((v,S)=>t.jsx("li",{children:v[s]},S))}),k.snippets.map(v=>t.jsxs("div",{className:"mt-3",children:[t.jsxs("div",{className:"flex items-center justify-between",children:[t.jsx("p",{className:"text-[11px] text-slate-400",children:v.file}),t.jsx($,{size:"sm",variant:"ghost",onClick:()=>Un(v.code),children:"Copy"})]}),t.jsx("pre",{className:"max-h-64 overflow-auto rounded bg-slate-950 p-2 text-[10px] leading-snug text-slate-300",children:v.code})]},v.file))]})]}):null]})}function tl(){const e=T(c=>c.site),n=T(c=>c.ent),s=T(c=>c.lang),a=T(c=>c.snapshots),r=T(c=>c.platform),[i,o]=C.useState(""),[d,p]=C.useState(null);return t.jsxs("div",{children:[t.jsxs(P,{title:x("Проект","Project"),children:[t.jsx(L,{label:x("Название сайта","Site name"),children:c=>t.jsx(R,{id:c,value:e.meta.name,onChange:l=>j({...e,meta:{...e.meta,name:l.target.value||e.meta.name}},{guard:!1})})}),t.jsx(L,{label:x("Языки сайта","Site languages"),hint:`${x("Лимит тарифа","Plan limit")}: ${n.limits.locales===1/0?"∞":n.limits.locales}`,children:()=>t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.meta.locales.map(c=>t.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-1 text-xs",children:[c,c===e.meta.defaultLocale?" ★":t.jsx("button",{type:"button","aria-label":`remove ${c}`,className:"text-slate-400 hover:text-white",onClick:()=>j(zn(e,c)),children:"✕"})]},c)),t.jsx(R,{"aria-label":"locale",className:"w-20",value:i,placeholder:"de",onChange:c=>o(c.target.value.toLowerCase().slice(0,3))}),t.jsx($,{size:"sm",variant:"secondary",onClick:()=>{if(/^[a-z]{2,3}$/.test(i)){if(e.meta.locales.length>=n.limits.locales){ze();return}j(Mn(e,i)),o("")}},children:"+"})]})})]}),t.jsx(Vo,{}),t.jsxs(P,{title:x("Резервные копии и откат","Backups & rollback"),actions:t.jsx($,{size:"sm",variant:"secondary",onClick:()=>Bn("manual"),children:x("Создать","Create")}),children:[a.length===0?t.jsx("p",{className:"text-xs text-slate-500",children:x("Снимки создаются автоматически каждые 5 минут правок и перед экспортом.","Snapshots are made automatically every 5 minutes of editing and before export.")}):null,t.jsx("ul",{className:"space-y-1",children:a.map(c=>t.jsxs("li",{className:"flex items-center justify-between gap-2 text-xs text-slate-300",children:[t.jsxs("span",{children:[new Date(c.at).toLocaleString()," · ",c.label]}),t.jsx($,{size:"sm",variant:"ghost",onClick:()=>As(c.id),children:x("Откатить","Restore")})]},c.id))})]}),t.jsxs(P,{title:x("Тариф","Plan"),children:[t.jsxs("p",{className:"text-sm text-slate-200",children:[Ns.find(c=>c.id===n.plan)?.name[s]," ",n.expiresAt&&n.active?t.jsxs("span",{className:"text-xs text-slate-400",children:["· ",new Date(n.expiresAt).toLocaleDateString()]}):null]}),t.jsxs("div",{className:"mt-2 flex flex-wrap gap-2",children:[t.jsx($,{size:"sm",onClick:()=>ze(),children:x("Тарифы","Plans")}),t.jsx($,{size:"sm",variant:"secondary",onClick:async()=>{const c=await Es?.restore().catch(()=>!1);q(c?x("Покупки восстановлены","Purchases restored"):x("Активных покупок не найдено","No active purchases found"))},children:x("Восстановить покупки","Restore Purchases")}),r.supportsLicenseKeys?t.jsx($,{size:"sm",variant:"secondary",onClick:()=>Is(!0),children:x("Лицензионный ключ","Licence key")}):null]})]}),t.jsxs(P,{title:x("Интерфейс","Interface"),children:[t.jsxs("div",{className:"mb-3 flex flex-wrap gap-2",children:[t.jsx($,{size:"sm",variant:"ghost",onClick:()=>p("terms"),children:x("Условия использования","Terms of Use")}),t.jsx($,{size:"sm",variant:"ghost",onClick:()=>p("privacy"),children:x("Конфиденциальность","Privacy")}),t.jsx($,{size:"sm",variant:"ghost",onClick:()=>p("notices"),children:x("Лицензии открытого ПО","Open-source licences")})]}),d?t.jsx(Rs,{doc:d,onClose:()=>p(null)}):null,t.jsx(L,{label:x("Язык интерфейса","Interface language"),children:c=>t.jsxs(F,{id:c,value:s,onChange:l=>{ge({lang:l.target.value})},children:[t.jsx("option",{value:"ru",children:"Русский"}),t.jsx("option",{value:"en",children:"English"})]})})]})]})}const nl=[{id:"inspector",ru:"Свойства",en:"Properties"},{id:"theme",ru:"Тема",en:"Theme"},{id:"seo",ru:"SEO",en:"SEO"},{id:"data",ru:"Данные",en:"Data"},{id:"ai",ru:"ИИ",en:"AI"},{id:"qa",ru:"Проверка",en:"QA"},{id:"export",ru:"Экспорт",en:"Export"},{id:"publish",ru:"Домен",en:"Domain"},{id:"settings",ru:"Проект",en:"Project"}];function sl({panel:e}){switch(e){case"inspector":return t.jsx(Fi,{});case"theme":return t.jsx(Bo,{});case"seo":return t.jsx(Uo,{});case"data":return t.jsx(Ho,{});case"ai":return t.jsx(Xo,{});case"qa":return t.jsx(Yo,{});case"export":return t.jsx(Qo,{});case"publish":return t.jsx(el,{});default:return t.jsx(tl,{})}}function al(){const e=T(b=>b.site),n=T(b=>b.pageId),s=T(b=>b.sectionId),a=T(b=>b.locale),r=T(b=>b.lang),[i,o]=C.useState(!1),[d,p]=C.useState(null),[c,l]=C.useState(null),[u,m]=C.useState(null),y=e.pages.find(b=>b.id===n)??e.pages[0],f=(b,w)=>r==="ru"?b:w,h=()=>{p(null),l(null)},g=(b,w,k,v,S)=>t.jsxs("li",{className:K("flex items-center gap-1 rounded-lg",c===b&&"ring-2 ring-indigo-400"),onDragOver:S===void 0?void 0:D=>{!d||d===b||(D.preventDefault(),D.dataTransfer.dropEffect="move",l(b))},onDrop:S===void 0?void 0:D=>{if(!d)return;D.preventDefault();const O=y.sections.findIndex(E=>E.id===d);O!==-1&&O!==S&&(j(Oe(e,d,S-O)),je(d)),h()},children:[S!==void 0?t.jsx("span",{className:"cursor-grab select-none px-1 text-slate-500",draggable:!0,title:f("Перетащить секцию","Drag section"),"aria-hidden":"true",onDragStart:D=>{D.dataTransfer.setData("text/plain",b),D.dataTransfer.effectAllowed="move",p(b)},onDragEnd:h,children:"⠿"}):null,t.jsxs("button",{type:"button",onClick:()=>je(b),className:K("min-w-0 flex-1 rounded-lg px-3 py-2 text-left text-sm transition",s===b?"bg-indigo-600/25 text-white ring-1 ring-indigo-500/60":"text-slate-300 hover:bg-slate-800",v&&"opacity-50"),children:[t.jsx("span",{className:"block truncate",children:w}),t.jsx("span",{className:"block truncate text-[11px] text-slate-500",children:k})]})]},b);return t.jsxs("div",{className:"flex h-full flex-col",children:[t.jsxs("div",{className:"border-b border-slate-800 p-3",children:[t.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-wider text-slate-400",children:f("Страницы","Pages")}),t.jsx("ul",{className:"space-y-1",children:e.pages.map((b,w)=>t.jsxs("li",{className:"rounded-lg",children:[t.jsxs("button",{type:"button",onClick:()=>Pe(b.id),"aria-current":b.id===y.id?"page":void 0,className:K("w-full truncate rounded-lg px-3 py-1.5 text-left text-sm",b.id===y.id?"bg-slate-800 text-white":"text-slate-300 hover:bg-slate-800/60"),children:[M(b.title,a)||"/"," ",t.jsxs("span",{className:"text-[11px] text-slate-500",children:["/",b.slug]})]}),b.id===y.id?t.jsxs("div",{className:"mt-1 flex flex-wrap gap-0.5 pl-2",role:"group","aria-label":f("Действия со страницей","Page actions"),children:[t.jsx($,{size:"sm",variant:"ghost",onClick:()=>m({kind:"rename",pageId:b.id}),"aria-label":f("Переименовать страницу","Rename page"),title:f("Переименовать","Rename"),children:"✎"}),b.slug?t.jsxs(t.Fragment,{children:[t.jsx($,{size:"sm",variant:"ghost",onClick:()=>m({kind:"url",pageId:b.id}),"aria-label":f("Изменить URL","Change URL"),title:"URL",children:"🔗"}),t.jsx($,{size:"sm",variant:"ghost",disabled:w<=1,onClick:()=>j(dt(e,b.id,-1)),"aria-label":f("Страницу выше","Move page up"),children:"↑"}),t.jsx($,{size:"sm",variant:"ghost",disabled:w===e.pages.length-1,onClick:()=>j(dt(e,b.id,1)),"aria-label":f("Страницу ниже","Move page down"),children:"↓"})]}):null,t.jsx($,{size:"sm",variant:"ghost",onClick:()=>{const k=Xn(e,b.id);j(k.site),Pe(k.id)},"aria-label":f("Дублировать страницу","Duplicate page"),title:f("Дублировать","Duplicate"),children:"⧉"}),b.slug?t.jsx($,{size:"sm",variant:"ghost",onClick:()=>m({kind:"delete",pageId:b.id}),"aria-label":f("Удалить страницу","Delete page"),title:f("Удалить","Delete"),children:"✕"}):null]}):null]},b.id))}),t.jsxs($,{size:"sm",variant:"ghost",className:"mt-1",onClick:()=>Je("settings"),title:f("Состав и порядок пунктов меню","Menu items and their order"),children:["☰ ",f("Меню сайта","Site menu")]}),t.jsxs($,{size:"sm",variant:"ghost",className:"mt-1",onClick:async()=>{const b=await workspaceDialog(f("Название страницы","Page name"),{text:true});if(b){const w=Yn(e,b);j(w.site),Pe(w.id)}},children:["+ ",f("Страница","Page")]})]}),t.jsxs("div",{className:"flex-1 overflow-y-auto p-3",children:[t.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-wider text-slate-400",children:f("Секции","Sections")}),t.jsxs("ul",{className:"space-y-1",children:[e.layout.header?g(e.layout.header.id,pe.header.label[r],f("общая для всех страниц","shared on all pages")):null,y.sections.map((b,w)=>g(b.id,pe[b.type].label[r],`${$t(b)?`⚑ ${f("демо","demo")} · `:""}${M(b.props.heading,a)||b.variant}`,b.hidden,w)),e.layout.footer?g(e.layout.footer.id,pe.footer.label[r],f("общая для всех страниц","shared on all pages")):null]}),y.sections.length===0?t.jsx("p",{className:"mt-2 rounded-lg bg-indigo-500/10 p-3 text-xs text-indigo-100",children:f("Страница пустая. Начните с секции «Первый экран» — она даёт заголовок H1 и главную кнопку.","This page is empty. Start with a “Hero” section — it provides the H1 and the main button.")}):null,t.jsxs($,{size:"sm",className:"mt-3 w-full",onClick:()=>o(!0),children:["+ ",f("Добавить секцию","Add section")]})]}),i?t.jsxs(Ke,{title:f("Библиотека секций","Section library"),onClose:()=>o(!1),wide:!0,children:[t.jsx("p",{className:"mb-3 text-xs text-slate-400",children:f("Все секции совместимы со всеми шаблонами и адаптивны.","Every section works in every template and is responsive.")}),t.jsx("ul",{className:"grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",children:Kn.filter(b=>!(b==="header"&&e.layout.header)&&!(b==="footer"&&e.layout.footer)).map(b=>t.jsx("li",{children:t.jsxs("button",{type:"button",className:"w-full rounded-xl bg-slate-950 p-3 text-left ring-1 ring-slate-800 hover:ring-indigo-400",onClick:()=>{const w=Zn(e,y.id,b);j(w.site),je(w.id),o(!1)},children:[t.jsx("span",{className:"block text-sm font-semibold text-white",children:pe[b].label[r]}),t.jsx("span",{className:"text-[11px] text-slate-500",children:pe[b].category})]})},b))})]}):null,t.jsx(Ro,{dialog:u,onClose:()=>m(null)})]})}function rl(){const e=T(l=>l.site),n=T(l=>l.mode),s=T(l=>l.panel),a=T(l=>l.device),r=T(l=>l.locale),i=T(l=>l.lang),o=T(l=>l.saving),[d,p]=C.useState("canvas"),c=(l,u)=>i==="ru"?l:u;return C.useEffect(()=>{window.innerWidth<768&&A().device===1280&&qt(390)},[]),C.useEffect(()=>{const l=u=>{if(u.defaultPrevented||u.target?.closest?.("input,textarea,select,[contenteditable]"))return;const m=u.key.toLowerCase(),y=u.ctrlKey||u.metaKey,f=u.altKey&&!y&&(m==="arrowup"||m==="arrowdown");if(y&&!u.altKey&&(m==="z"||m==="y")&&(u.preventDefault(),m==="y"||u.shiftKey?Gt():Vt()),!f&&!(y&&!u.altKey&&!u.shiftKey&&m==="d"))return;const{site:h,sectionId:g}=A();!h||!g||Ae(h,g)?.loc.where!=="page"||(u.preventDefault(),u.repeat||j(f?Oe(h,g,m==="arrowup"?-1:1):vt(h,g)))};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[]),t.jsxs("div",{className:"flex h-dvh flex-col bg-slate-950 text-slate-100",children:[t.jsxs("header",{className:"flex flex-wrap items-center gap-2 border-b border-slate-800 px-3 py-2",style:{paddingTop:"max(0.5rem, env(safe-area-inset-top))"},children:[t.jsx($,{size:"sm",variant:"ghost",onClick:Ws,"aria-label":c("К проектам","Projects"),children:"←"}),t.jsx("p",{className:"max-w-[40vw] truncate text-sm font-semibold",children:e.meta.name}),o==="error"?t.jsx($,{size:"sm",variant:"danger",onClick:()=>{Vs()},title:c("Изменения остаются в редакторе. Повторите сохранение.","Your changes stay in the editor. Retry saving."),children:c("Не сохранено — повторить","Not saved — retry")}):t.jsx(ie,{tone:"slate",children:t.jsx("span",{role:"status","aria-live":"polite",children:o==="saving"?c("сохранение…","saving…"):c("сохранено","saved")})}),t.jsx("span",{className:"flex-1"}),t.jsxs("div",{className:"flex rounded-lg bg-slate-900 p-0.5 ring-1 ring-slate-800",role:"group","aria-label":"Mode",children:[t.jsx("button",{type:"button",className:K("rounded-md px-3 py-1 text-xs font-semibold",n==="beginner"?"bg-indigo-600 text-white":"text-slate-300"),onClick:()=>Wt("beginner"),"aria-pressed":n==="beginner",children:c("Новичок","Beginner")}),t.jsx("button",{type:"button",className:K("rounded-md px-3 py-1 text-xs font-semibold",n==="pro"?"bg-indigo-600 text-white":"text-slate-300"),onClick:()=>Wt("pro"),"aria-pressed":n==="pro",children:c("Профи","Pro")})]}),t.jsx("select",{"aria-label":"Locale",className:"rounded-lg bg-slate-900 px-2 py-1 text-xs ring-1 ring-slate-800",value:r,onChange:l=>Jn(l.target.value),children:e.meta.locales.map(l=>t.jsx("option",{children:l},l))}),t.jsx("div",{className:"flex gap-0.5",role:"group","aria-label":"Device",children:[390,768,1280].map(l=>t.jsx($,{size:"sm",variant:a===l?"secondary":"ghost",onClick:()=>qt(l),"aria-pressed":a===l,"aria-label":`${l===390?c("Телефон","Phone"):l===768?c("Планшет","Tablet"):c("Компьютер","Desktop")} ${l}px`,title:`${l}px`,children:l===390?"📱":l===768?"▭":"🖥"},l))}),t.jsx($,{size:"sm",variant:"ghost",onClick:Vt,disabled:!Gs(),"aria-label":c("Отменить","Undo"),children:"↶"}),t.jsx($,{size:"sm",variant:"ghost",onClick:Gt,disabled:!Js(),"aria-label":c("Повторить","Redo"),children:"↷"}),t.jsx($,{size:"sm",onClick:()=>{Je("export"),p("panel")},children:c("Экспорт","Export")})]}),t.jsxs("div",{className:"flex min-h-0 flex-1",children:[t.jsx("aside",{className:K("w-full shrink-0 border-r border-slate-800 bg-slate-900/40 md:block md:w-64",d==="structure"?"block":"hidden"),children:t.jsx(al,{})}),t.jsx("main",{className:K("min-w-0 flex-1 md:block",d==="canvas"?"block":"hidden"),children:t.jsx(Ii,{})}),t.jsxs("aside",{className:K("w-full shrink-0 flex-col border-l border-slate-800 bg-slate-900/40 md:flex md:w-[360px]",d==="panel"?"flex":"hidden"),children:[t.jsx("nav",{className:"flex flex-wrap gap-1 border-b border-slate-800 p-2","aria-label":"Panels",children:nl.map(l=>t.jsx("button",{type:"button",onClick:()=>Je(l.id),className:K("rounded-md px-2 py-1 text-xs font-medium",s===l.id?"bg-slate-800 text-white":"text-slate-400 hover:text-white"),"aria-current":s===l.id?"page":void 0,children:l[i]},l.id))}),t.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto",children:t.jsx(sl,{panel:s})})]})]}),t.jsx("nav",{className:"grid grid-cols-3 border-t border-slate-800 bg-slate-900 md:hidden",style:{paddingBottom:"env(safe-area-inset-bottom)"},"aria-label":"Editor",children:[["structure",c("Структура","Structure")],["canvas",c("Холст","Canvas")],["panel",c("Панели","Panels")]].map(([l,u])=>t.jsx("button",{type:"button",className:K("py-3 text-xs font-semibold",d===l?"text-indigo-300":"text-slate-400"),onClick:()=>p(l),children:u},l))})]})}export{rl as Editor};
