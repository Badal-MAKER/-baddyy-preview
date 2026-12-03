import {makeHorecaRenderer} from './render.js';
import {horecaCSS} from './styles.js';
import {horecaScript} from './template.js';

export function addHorecaToNext(files,site) {
  if (!site.pages.some(page=>page.sections.some(section=>section.type==='hero' && section.variant==='horeca-service'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if (typeof library!=='string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with HoReCa templates.');
  files.set(path,"import { renderHoreca } from './horeca.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'horeca-service') return renderHoreca(s, ctx);"));
  files.set('lib/core/sections/horeca.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeHorecaRenderer.toString()+"\nexport const renderHoreca = makeHorecaRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/horeca.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderHoreca(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+horecaCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+horecaScript+'\n');
}
