import { markup } from './markup.js';
import { renderer } from './render.js';
import { studioCSS } from './styles.js';
import { studioScript } from './template.js';
import { withLeadClient } from '../../lead-script';
import { en } from './dict.js';

export function addPhaseLimeToNext(files,site) {
  const variants = ['phase-shift','lime-current'];
  const present = site.pages.some(page => page.sections.some(section => section.type === 'hero' && variants.includes(section.variant)));
  if (!present) return;
  const path = 'lib/core/sections/library.ts';
  const code = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof code !== 'string' || !code.includes(hook)) throw new Error('Next.js renderer is incompatible with these templates.');
  files.set(path,"import { renderPhaseLime } from './phase-lime.mjs';\n" + code.replace(hook,hook +
    "\n  if (s.type === 'hero' && ['phase-shift','lime-current'].includes(s.variant)) return renderPhaseLime(s, ctx);"));
  files.set('lib/core/sections/phase-lime.mjs',"import { h, raw } from '../render/vnode';\n"+renderer.toString()+
    "\nexport const renderPhaseLime = renderer(h, raw, "+JSON.stringify(markup)+", '', '', "+JSON.stringify(en)+");\n");
  files.set('lib/core/sections/phase-lime.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderPhaseLime(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+studioCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+withLeadClient(studioScript)+'\n');
}
