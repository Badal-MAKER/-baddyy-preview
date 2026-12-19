import { markup } from './markup.js';
import { renderer } from './render.js';
import { markupEn } from './defaults.js';
import { withLeadClient } from '../../lead-script';
import { studioCSS } from './styles.js';
import { studioScript } from './template.js';
import { legacyThemeBridgeCss } from '../theme-bridge.js';

export function addOrbitToNext(files,site) {
  const variants = ['orbit-pulse-explorer'];
  const present = site.pages.some(page => page.sections.some(section => section.type === 'hero' && variants.includes(section.variant)));
  if (!present) return;
  const path = 'lib/core/sections/library.ts';
  const code = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof code !== 'string' || !code.includes(hook)) throw new Error('Next.js renderer is incompatible with these templates.');
  files.set(path,"import { renderOrbit } from './orbit-pulse.mjs';\n" + code.replace(hook,hook +
    "\n  if (s.type === 'hero' && ['orbit-pulse-explorer'].includes(s.variant)) return renderOrbit(s, ctx);"));
  files.set('lib/core/sections/orbit-pulse.mjs',"import { h, raw } from '../render/vnode';\n"+renderer.toString()+
    "\nexport const renderOrbit = renderer(h, raw, "+JSON.stringify(markup)+", '', '', "+JSON.stringify(markupEn)+");\n");
  files.set('lib/core/sections/orbit-pulse.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderOrbit(section: Section, context: RenderCtx): VNode;\n");
  const themeOverride = legacyThemeBridgeCss('orbit-pulse-explorer', site.theme);
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+studioCSS+(themeOverride?'\n'+themeOverride:''));
  files.set('public/site.js',files.get('public/site.js')+'\n;'+withLeadClient(studioScript)+'\n');
}
