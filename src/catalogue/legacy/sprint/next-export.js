import { renderSprint } from './render.js';
import { sprintCSS } from './styles.js';
import { sprintScript } from './template.js';
import { withLeadClient } from '../../lead-script';

export function addSprintToNext(files, site) {
  if (!site.pages.some(page => page.sections.some(section =>
    section.type === 'hero' && section.variant === 'sprint'))) return;
  const libraryPath = 'lib/core/sections/library.ts';
  const library = files.get(libraryPath);
  const hook = '  if (s.hidden) return null;';
  if (typeof library !== 'string' || !library.includes(hook)) {
    throw new Error('The Next.js renderer is incompatible with SPRINT.');
  }
  files.set(libraryPath,"import { renderSprint } from './sprint.mjs';\n" + library.replace(hook,
    hook + "\n  if (s.type === 'hero' && s.variant === 'sprint') return renderSprint(s, ctx);"));
  files.set('lib/core/sections/sprint.mjs',"import { h, raw } from '../render/vnode';\n" +
    "export const renderSprint = (" + renderSprint.toString() + ")(h, raw, '', '', values => values);\n");
  files.set('lib/core/sections/sprint.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderSprint(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+sprintCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+withLeadClient(sprintScript)+'\n');
}
