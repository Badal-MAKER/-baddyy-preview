import { addPrismToNext } from '../prism-beauty/next-export.js';
import { addObjectMobileToNext } from '../object-mobile/next-export.js';
import { addFieldStandardToNext } from '../field-standard/next-export.js';
import { addForgefieldToNext } from '../forgefield/next-export.js';
import { addTradeToNext } from '../trade/next-export.js';
import { addLearnifyToNext } from '../learnify/next-export.js';
import { addClarityToNext } from '../clarity/next-export.js?release=portal';
import { addHorecaToNext } from '../horeca/next-export.js';
import { addPropertyToNext } from '../property/next-export.js';
import { addMedicalToNext } from '../medical/next-export.js';
import { addCommerceToNext } from '../commerce/next-export.js';
import { addMeridianToNext } from '../meridian/next-export.js';
import { addFlagshipsToNext } from '../flagship/next-export.js';
import { makeAetherRenderer } from './render.js';
import { aetherCSS } from './styles.js';
import { runAether } from './browser.js';

const libraryPath='lib/core/sections/library.ts';
const docStyles='app/globals.css';
const clientPath='public/site.js';

// Next projects ship a copy of the constructor's TypeScript renderer.
export function addAetherToNext(files, site) {
  const hasAether = [site.layout.header,site.layout.footer,...site.pages.flatMap(page=>page.sections)]
    .some(section=>section?.variant==='aether');
  addFlagshipsToNext(files,site);
  addMeridianToNext(files,site);
  addCommerceToNext(files,site);
  addMedicalToNext(files,site);
  addPropertyToNext(files,site);
  addHorecaToNext(files,site);
  addClarityToNext(files,site);
  addLearnifyToNext(files,site);
  addTradeToNext(files,site);
  addForgefieldToNext(files,site);
  addFieldStandardToNext(files,site);
  addObjectMobileToNext(files,site);
  addPrismToNext(files,site);
  if(!hasAether) return;
  const library=files.get(libraryPath);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('The Next.js renderer is incompatible with AETHER.');
  files.set(libraryPath,"import { renderAether } from './aether.mjs';\n"+library.replace(hook,
    "  if (s.hidden) return null;\n  if (s.variant === 'aether' && (s.type === 'header' || s.type === 'hero' || s.type === 'footer')) return renderAether(s, ctx);"));
  files.set('lib/core/sections/aether.mjs',
    "import { h, raw } from '../render/vnode';\n"+makeAetherRenderer.toString()+"\nexport const renderAether = makeAetherRenderer(h, raw, '', '');\n");
  files.set('lib/core/sections/aether.d.mts',
    "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderAether(section: Section, context: RenderCtx): VNode;\n");
  files.set(docStyles,files.get(docStyles)+'\n'+aetherCSS);
  files.set(clientPath,files.get(clientPath)+'\n;('+runAether.toString()+')();\n');
}
