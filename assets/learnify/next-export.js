import { createLearnifyRenderer } from './render.js';
import { runLearnify } from './browser.js';
import { css } from './styles.js';
const id = 'learnify';
const learnifyScript = '(' + runLearnify.toString() + ')();';
export function addLearnifyToNext(files, site) {
    if (!site.pages.some(page => page.sections.some(section => section.type === 'hero' && section.variant === id)))
        return;
    const path = 'lib/core/sections/library.ts';
    const library = files.get(path);
    const hook = '  if (s.hidden) return null;';
    if (typeof library !== 'string' || !library.includes(hook))
        throw new Error('Next.js renderer is incompatible with Learnify');
    files.set(path, "import { renderLearnify } from './learnify.mjs';\n" + library.replace(hook, hook + "\n  if (s.type === 'hero' && s.variant === 'learnify') return renderLearnify(s, ctx);"));
    files.set('lib/core/sections/learnify.mjs', "import { h, raw } from '../render/vnode';\nexport const renderLearnify = (" +
        createLearnifyRenderer.toString() + ")(h, raw, '', '');\n");
    files.set('lib/core/sections/learnify.d.mts', "import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderLearnify(section: Section, context: RenderCtx): VNode;\n");
    files.set('app/globals.css', String(files.get('app/globals.css')) + '\n' + css);
    files.set('public/site.js', String(files.get('public/site.js')) + '\n;' + learnifyScript);
}
