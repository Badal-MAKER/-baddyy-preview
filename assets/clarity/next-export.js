import { createClarityRenderer } from './render.js?release=portal';
import { runClarity } from './browser.js?release=portal';
import { css } from './styles.js?release=portal';
const id = 'clarity-clinic';
const clarityScript = '(' + runClarity.toString() + ')();';
export function addClarityToNext(files, site) {
    if (!site.pages.some(page => page.sections.some(section => section.variant === id && section.type === 'hero')))
        return;
    const libraryPath = 'lib/core/sections/library.ts';
    const library = files.get(libraryPath);
    const hook = '  if (s.hidden) return null;';
    if (typeof library !== 'string' || !library.includes(hook))
        throw new Error('Next.js renderer is incompatible with Clarity Clinic');
    files.set(libraryPath, "import { renderClarity } from './clarity.mjs';\n" + library.replace(hook, hook + "\n  if (s.type === 'hero' && s.variant === 'clarity-clinic') return renderClarity(s, ctx);"));
    files.set('lib/core/sections/clarity.mjs', "import { h, raw } from '../render/vnode';\nexport const renderClarity = (" +
        createClarityRenderer.toString() + ")(h, raw, '', '');\n");
    files.set('lib/core/sections/clarity.d.mts', "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderClarity(section: Section, context: RenderCtx): VNode;\n");
    files.set('app/globals.css', String(files.get('app/globals.css')) + '\n' + css);
    files.set('public/site.js', String(files.get('public/site.js')) + '\n;' + clarityScript);
}
