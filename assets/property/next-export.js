import { addSprintToNext } from '../sprint/next-export.js';
import { addOrbitToNext } from '../orbit-pulse/next-export.js';
import { addPopArcadeToNext } from '../pop-arcade/next-export.js';
import { addVortexToNext } from '../vortex/next-export.js';
import { addPhaseLimeToNext } from '../phase-lime/next-export.js';
import { addApprovedToNext } from '../approved-studios/next-export.js';
import { addLandingsToNext } from '../landing-studios/next-export.js';
import {makePropertyRenderer} from './render.js';
import {propertyCSS} from './styles.js';
import {propertyScript} from './template.js';

export function addPropertyToNext(files,site) {
  addSprintToNext(files,site);
  addLandingsToNext(files,site);
  addApprovedToNext(files,site);
  addPhaseLimeToNext(files,site);
  addVortexToNext(files,site);
  addPopArcadeToNext(files,site);
  addOrbitToNext(files,site);
  if (!site.pages.some(page=>page.sections.some(section=>section.type==='hero' && section.variant==='property-showcase'))) return;
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if (typeof library!=='string' || !library.includes(hook)) throw new Error('Next.js renderer is incompatible with property templates.');
  files.set(path,"import { renderProperty } from './property.mjs';\n"+library.replace(hook,
    hook+"\n  if (s.type === 'hero' && s.variant === 'property-showcase') return renderProperty(s, ctx);"));
  files.set('lib/core/sections/property.mjs',
    "import { h, raw } from '../render/vnode';\n"+makePropertyRenderer.toString()+"\nexport const renderProperty = makePropertyRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/property.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderProperty(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',files.get('app/globals.css')+'\n'+propertyCSS);
  files.set('public/site.js',files.get('public/site.js')+'\n;'+propertyScript+'\n');
}
