import { createTradeRenderer } from './render.js';
import { runTrade } from './browser.js';
import { css } from './styles.js';
const id='mendeleev-trade';
const tradeScript = '(() => {const run = (' + runTrade.toString() + ');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
export function addTradeToNext(files, site) {
    if (!site.pages.some(page => page.sections.some(section => section.type === 'hero' && section.variant === id)))
        return;
    const path = 'lib/core/sections/library.ts';
    const library = files.get(path);
    const hook = '  if (s.hidden) return null;';
    if (typeof library !== 'string' || !library.includes(hook))
        throw new Error('Next.js renderer is incompatible with Mendeleev Trade');
    files.set(path, "import { renderTrade } from './trade.mjs';\n" + library.replace(hook, hook + "\n  if (s.type === 'hero' && s.variant === 'mendeleev-trade') return renderTrade(s, ctx);"));
    files.set('lib/core/sections/trade.mjs', "import { h, raw } from '../render/vnode';\nexport const renderTrade = (" + createTradeRenderer.toString() + ")(h, raw, '', '');\n");
    files.set('lib/core/sections/trade.d.mts', "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderTrade(section: Section, context: RenderCtx): VNode;\n");
    files.set('app/globals.css', String(files.get('app/globals.css')) + '\n' + css);
    files.set('public/site.js', String(files.get('public/site.js')) + '\n;' + tradeScript);
}
