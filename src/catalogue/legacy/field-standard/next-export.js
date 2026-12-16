import { withLeadClient } from '../../lead-script';
import { makeFieldRenderer } from './render.js';
import { fieldScript } from './template.js';
import { fieldCSS } from './styles.js';
import { legacyThemeBridgeCss } from '../theme-bridge.js';

export function addFieldStandardToNext(files,site) {
  if(!site.pages.some(page=>page.sections.some(section=>section.type==='hero'&&section.variant==='field-standard'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('Next.js renderer is incompatible with FIELD STANDARD');
  files.set(path,"import { renderFieldStandard } from './field-standard.mjs';\n"+library.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'field-standard') return renderFieldStandard(s, ctx);"));
  files.set('lib/core/sections/field-standard.mjs',"import { h, raw } from '../render/vnode';\nexport const renderFieldStandard = ("+makeFieldRenderer.toString()+")(h,raw,'','');\n");
  files.set('lib/core/sections/field-standard.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderFieldStandard(section: Section, context: RenderCtx): VNode;\n");
  const themeOverride=legacyThemeBridgeCss('field-standard',site.theme);
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+fieldCSS+(themeOverride?'\n'+themeOverride:''));
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+withLeadClient(fieldScript));
}
