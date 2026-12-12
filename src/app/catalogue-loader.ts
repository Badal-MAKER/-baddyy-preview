/**
 * The template catalogue (all renderers, ~3 MB) loads in parallel with the first paint instead of before it,
 * so the homepage shows without waiting for it. Everything that builds or lists templates awaits `loadCatalogue()`.
 * Extra module scripts in index.html (template hooks added directly to the published site) run after the catalogue:
 * importing their URL again resolves once they have finished, so the app sees the templates they register.
 */
let loading: Promise<void> | null = null;
let markRequested: () => void = () => {};
/** Resolves when the app starts loading the catalogue (hooks wait for it instead of fetching it earlier). */
export const catalogueRequested = new Promise<void>((resolve) => { markRequested = resolve; });

/**
 * Lets the first screen and its LCP image (the homepage demo cover added by workspace/project-guidance.js) load
 * before the catalogue competes for bandwidth; starts anyway after 4 s. Not tied to window `load`: hook modules that
 * wait for the catalogue keep `load` pending until it arrives.
 */
export function afterFirstScreen(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  return new Promise((resolve) => {
    const start = () => { clearTimeout(deadline); requestAnimationFrame(() => resolve()); };
    const deadline = setTimeout(resolve, 4000);
    const check = () => {
      const cover = document.querySelector<HTMLImageElement>('.baddyy-home-preview img');
      if (!cover) { setTimeout(check, 100); return; }
      if (cover.complete) start();
      else { cover.addEventListener('load', start, { once: true }); cover.addEventListener('error', start, { once: true }); }
    };
    check();
  });
}

export function loadCatalogue(): Promise<void> {
  loading ??= (async () => {
    markRequested();
    await import('../catalogue');
    if (typeof document === 'undefined') return;
    const hooks = [...document.querySelectorAll<HTMLScriptElement>('script[type="module"][src]')]
      .map((script) => script.src)
      .filter((src) => !/\/assets\/index-[\w-]+\.js$/.test(new URL(src).pathname));
    await Promise.all(hooks.map((src) => import(/* @vite-ignore */ src).catch(() => undefined)));
  })();
  return loading;
}

/** The plain homepage can paint before the catalogue; demos, the catalogue and niche links wait for it. */
export function needsCatalogueFirst(search = typeof location === 'undefined' ? '' : location.search): boolean {
  return [...new URLSearchParams(search).keys()].some((key) => key !== 'lang' && !key.startsWith('utm_'));
}
