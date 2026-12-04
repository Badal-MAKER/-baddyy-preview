import {makeMedicalRenderer} from './render.js';
import {medicalCSS} from './styles.js';
import {medicalScript} from './template.js';

export function addMedicalToNext(files,site) {
  if (!site.pages.some(page=>page.sections.some(section=>section.type==='hero' && section.variant==='medical-clinic'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if (typeof library!=='string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with medical templates.');
  files.set(path,"import { renderMedical } from './medical.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'medical-clinic') return renderMedical(s, ctx);"));
  files.set('lib/core/sections/medical.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeMedicalRenderer.toString()+"\nexport const renderMedical = makeMedicalRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/medical.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderMedical(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+medicalCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+medicalScript+'\n');
}
