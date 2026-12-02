import {makeMeridianHero, meridianCSS} from './hero.js';

export function addMeridianToNext(files, site) {
  if (!site.pages.some(page => page.sections.some(section => section.type === 'hero' && section.variant === 'meridian'))) return;
  const path = 'lib/core/sections/library.ts';
  const library = files.get(path);
  const hook = '  if (s.hidden) return null;';
  if (typeof library !== 'string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with Meridian.');
  files.set(path,"import { renderMeridian } from './meridian.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'meridian') return renderMeridian(s, ctx);"));
  files.set('lib/core/sections/meridian.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeMeridianHero.toString()+"\nexport const renderMeridian = makeMeridianHero(h, raw, '');\n");
  files.set('lib/core/sections/meridian.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderMeridian(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+meridianCSS);
}
