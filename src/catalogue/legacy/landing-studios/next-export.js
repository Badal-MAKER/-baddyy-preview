import { makeLandingRenderer } from './render.js';
import { landingCSS } from './styles.js';
import { landingScript } from './template.js';

export function addLandingsToNext(files,site){
  const hasLanding=site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant.startsWith('landing-')));
  if(!hasLanding)return;
  const path='lib/core/sections/library.ts';
  const code=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof code!=='string'||!code.includes(hook))throw new Error('Next.js renderer is incompatible with landing templates.');
  files.set(path,"import { renderLanding } from './landing.mjs';\n"+code.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant.startsWith('landing-')) return renderLanding(s, ctx);"));
  files.set('lib/core/sections/landing.mjs',"import { h, raw } from '../render/vnode';\n"+makeLandingRenderer.toString()+
    "\nexport const renderLanding = makeLandingRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/landing.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderLanding(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+landingCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+landingScript+'\n');
}
