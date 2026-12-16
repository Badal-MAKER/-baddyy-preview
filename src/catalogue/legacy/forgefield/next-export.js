import { createForgefieldRenderer } from './render.js';
import { forgefieldScript } from './template.js';
import { withLeadClient } from '../../lead-script';
import { css } from './styles.js';
import { photo } from './photo.js';
import { legacyThemeBridgeCss } from '../theme-bridge.js';

export function addForgefieldToNext(files,site) {
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant==='forgefield'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('Next.js renderer is incompatible with FORGEFIELD');
  files.set(path,"import { renderForgefield } from './forgefield.mjs';\n"+library.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'forgefield') return renderForgefield(s, ctx);"));
  files.set('lib/core/sections/forgefield.mjs',"import { h, raw } from '../render/vnode';\nexport const renderForgefield = ("+createForgefieldRenderer.toString()+")(h,raw,'','',"+JSON.stringify(photo)+");\n");
  files.set('lib/core/sections/forgefield.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderForgefield(section: Section, context: RenderCtx): VNode;\n");
  const themeOverride=legacyThemeBridgeCss('forgefield',site.theme);
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+css+(themeOverride?'\n'+themeOverride:''));
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+withLeadClient(forgefieldScript));
}
