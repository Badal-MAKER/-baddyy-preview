import {makeCommerceRenderer} from './render.js';
import {commerceCSS} from './styles.js';
import {commerceScript} from './template.js';

export function addCommerceToNext(files,site) {
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant==='commerce')))return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook))throw new Error('Next.js renderer is incompatible with storefronts.');
  files.set(path,"import { renderCommerce } from './commerce.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'commerce') return renderCommerce(s, ctx);"));
  files.set('lib/core/sections/commerce.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeCommerceRenderer.toString()+"\nexport const renderCommerce = makeCommerceRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/commerce.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderCommerce(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+commerceCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+commerceScript+'\n');
}
