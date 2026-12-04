import { makeApprovedRenderer } from './render.js';
import { approvedCSS } from './styles.js';
import { approvedScript } from './template.js';

export function addApprovedToNext(files,site) {
  const variants = ['currents-conference','vesper-shop'];
  const present = site.pages.some(page => page.sections.some(section => section.type === 'hero' && variants.includes(section.variant)));
  if (!present) return;
  const path = 'lib/core/sections/library.ts';
  const code = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof code !== 'string' || !code.includes(hook)) throw new Error('Next.js renderer is incompatible with these templates.');
  files.set(path,"import { renderApproved } from './approved.mjs';\n" + code.replace(hook,hook +
    "\n  if (s.type === 'hero' && ['currents-conference','vesper-shop'].includes(s.variant)) return renderApproved(s, ctx);"));
  files.set('lib/core/sections/approved.mjs',"import { h, raw } from '../render/vnode';\n"+makeApprovedRenderer.toString()+
    "\nexport const renderApproved = makeApprovedRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/approved.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderApproved(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+approvedCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+approvedScript+'\n');
}
