import { makeFlagshipRenderer } from './render.js';
import { flagshipCSS } from './styles.js';
import { runFlagship } from './client.js';

const renderPath='lib/core/sections/library.ts';
export function addFlagshipsToNext(files,site) {
  if(!site.pages.some(page=>page.sections.some(section=>section.variant==='flagship')))return;
  const render=files.get(renderPath);
  const hook='  if (s.hidden) return null;\n  const r = VARIANT_RENDERERS';
  if(!render.includes(hook))throw new Error('Next.js section renderer is incompatible with flagship presets.');
  files.set(renderPath,"import { renderFlagship } from './flagship.mjs';\n"+render.replace(
    hook,"  if (s.hidden) return null;\n  if (s.type === 'hero' && s.variant === 'flagship') return renderFlagship(s, ctx);\n  const r = VARIANT_RENDERERS"));
  files.set('lib/core/sections/flagship.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeFlagshipRenderer.toString()+"\nexport const renderFlagship = makeFlagshipRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/flagship.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderFlagship(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+flagshipCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;('+runFlagship.toString()+')();\n');
}
