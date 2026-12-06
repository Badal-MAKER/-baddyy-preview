import { withLeadClient } from '../../lead-script';
import { makeObjectRenderer } from './render.js';
import { objectScript } from './template.js';
import { objectCSS, objectTheme } from './styles.js';

export function addObjectMobileToNext(files,site) {
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant==='object-mobile'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('Next.js renderer is incompatible with OBJECT MOBILE');
  files.set(path,"import { renderObjectMobile } from './object-mobile.mjs';\n"+library.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'object-mobile') return renderObjectMobile(s, ctx);"));
  files.set('lib/core/sections/object-mobile.mjs',"import { h, raw } from '../render/vnode';\nexport const renderObjectMobile = ("+makeObjectRenderer.toString()+")(h,raw,'','');\n");
  files.set('lib/core/sections/object-mobile.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderObjectMobile(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+objectCSS+objectTheme);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+withLeadClient(objectScript));
}
