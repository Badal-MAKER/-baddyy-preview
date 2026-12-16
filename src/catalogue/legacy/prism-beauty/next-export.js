import {actions,nav,pages} from './catalogue.js';
import {makeRenderer} from './render.js';
import {css} from './styles.js';
import {script} from './template.js';
import { legacyThemeBridgeCss } from '../theme-bridge.js';

export function addPrismToNext(files,site){
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant==='prism-beauty')))return;
  const path='lib/core/sections/library.ts';
  const code=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof code!=='string'||!code.includes(hook))throw new Error('Next.js renderer is incompatible with PRISM BEAUTY');
  files.set(path,"import { renderPrism } from './prism-beauty.mjs';\n"+code.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'prism-beauty') return renderPrism(s, ctx);"));
  const data=[['actions',actions],['nav',nav],['pages',pages]].map(([key,value])=>'const '+key+'='+JSON.stringify(value)+';').join('\n');
  files.set('lib/core/sections/prism-beauty.mjs',"import { h, raw } from '../render/vnode';\n"+data+'\nexport const renderPrism=('+makeRenderer.toString()+")(h,raw,'','');\n");
  files.set('lib/core/sections/prism-beauty.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderPrism(section: Section, context: RenderCtx): VNode;\n");
  const themeOverride=legacyThemeBridgeCss('prism-beauty',site.theme);
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+css+(themeOverride?'\n'+themeOverride:''));
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+script);
}
