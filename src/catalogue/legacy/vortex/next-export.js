import { markup } from './markup.js';
import { renderer } from './render.js';
import { ru } from './dict.js';
import { studioCSS } from './styles.js';
import { studioScript } from './template.js';
import { withLeadClient } from '../../lead-script';
import { legacyThemeBridgeCss } from '../theme-bridge.js';

export function addVortexToNext(files,site) {
  const variants = ['vortex-labs'];
  const present = site.pages.some(page => page.sections.some(section => section.type === 'hero' && variants.includes(section.variant)));
  if (!present) return;
  const path = 'lib/core/sections/library.ts';
  const code = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof code !== 'string' || !code.includes(hook)) throw new Error('Next.js renderer is incompatible with these templates.');
  files.set(path,"import { renderVortex } from './vortex.mjs';\n" + code.replace(hook,hook +
    "\n  if (s.type === 'hero' && ['vortex-labs'].includes(s.variant)) return renderVortex(s, ctx);"));
  files.set('lib/core/sections/vortex.mjs',"import { h, raw } from '../render/vnode';\n"+renderer.toString()+
    "\nexport const renderVortex = renderer(h, raw, "+JSON.stringify(markup)+", '', '', "+JSON.stringify(ru)+");\n");
  files.set('lib/core/sections/vortex.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderVortex(section: Section, context: RenderCtx): VNode;\n");
  const themeOverride = legacyThemeBridgeCss('vortex-labs', site.theme);
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+studioCSS+(themeOverride?'\n'+themeOverride:''));
  files.set('public/site.js',files.get('public/site.js')+'\n;'+withLeadClient(studioScript)+'\n');
}
