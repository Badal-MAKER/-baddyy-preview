import { useEffect, useRef, useState } from 'react';
import { TEMPLATES, type TemplateInfo } from '../core';

type Filter = TemplateInfo['category'] | '';
type RoutePatch = Partial<Record<'view' | 'niche' | 'q' | 'page' | 'demo', string>>;

const legacyDemos: Partial<Record<TemplateInfo['category'], string>> = {
  medical: 'IVA CLINIC', horeca: 'ATELIER TABLE', agency: 'WAYWORD',
  b2b: 'MERIDIAN COMMODITIES', saas: 'SWITCHYARD', ecommerce: 'SIGNAL FORM',
  realestate: 'VARENNE RESIDENCES', landing: 'OUTPOUR', education: 'PENCIL CITY',
  media: 'AFTERSHIFT JOURNAL', events: 'LIGHT CIRCUIT', portfolio: 'SOFT STRUCTURE',
  linkinbio: 'ROUTE / MIRA',
};

export function useCatalogueRoute() {
  const [href, setHref] = useState(() => location.href);
  const scrollReturn = useRef<{ element: HTMLElement; y: number } | null>(null);
  const params = new URL(href).searchParams;
  const demoParam = params.get('demo') ?? '';
  const demoId = demoParam.replace(/^template:/, '');
  const legacyName = Object.hasOwn(legacyDemos, demoParam) ? legacyDemos[demoParam as TemplateInfo['category']] : undefined;
  const demo = TEMPLATES.find(t => t.id === demoId || (legacyName && Object.values(t.name).includes(legacyName)));

  useEffect(() => {
    const sync = () => setHref(location.href);
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    const back = scrollReturn.current;
    if (demo || !back) return;
    scrollReturn.current = null;
    const before = location.href;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (location.href !== before || !back.element.isConnected) return;
      back.element.focus({ preventScroll: true });
      window.scrollTo(0, back.y);
    }));
  }, [demo]);

  function navigate(patch: RoutePatch, replace = false, state: unknown = null) {
    const next = new URL(location.href);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.searchParams.set(key, value);
      else next.searchParams.delete(key);
    }
    if (patch.demo === '') next.searchParams.delete('demoPage');
    if (next.hash === '#templates') next.hash = '';
    if (next.href === location.href) return;
    if (replace) history.replaceState(state, '', next);
    else history.pushState(state, '', next);
    setHref(next.href);
  }

  return {
    catalogue: params.get('view') === 'templates' || params.has('niche') || params.has('q'),
    niche: params.get('niche') ?? '',
    query: params.get('q') ?? '',
    page: Math.max(1, Number.parseInt(params.get('page') ?? '', 10) || 1),
    demo,
    demoPage: params.get('demoPage') ?? '',
    openCatalogue: () => navigate({ view: 'templates' }),
    select: (niche: Filter) => navigate({ view: 'templates', niche, page: '' }),
    search: (q: string) => navigate({ view: 'templates', q, page: '' }, true),
    paginate: (page: number) => navigate({ view: 'templates', page: page === 1 ? '' : String(page) }),
    openDemo(template: TemplateInfo, element: HTMLElement) {
      scrollReturn.current = { element, y: window.scrollY };
      navigate({ demo: `template:${template.id}` }, false, { baddyyDemo: true });
    },
    closeDemo() {
      if (history.state?.baddyyDemo) history.back();
      else navigate({ demo: '', view: 'templates', niche: demo?.category ?? '', page: '', q: '' }, true);
    },
    finishCreation() { navigate({ demo: '' }, true); },
  };
}

export type CatalogueRoute = ReturnType<typeof useCatalogueRoute>;
