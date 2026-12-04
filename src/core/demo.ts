/**
 * Demo data: sections whose figures, reviews or client names are invented examples (catalogue
 * templates and fresh sections). They carry `attrs.data['wb-demo']`, are labelled on the canvas and in
 * the template demo, and QA warns until the user replaces them or confirms they are their own.
 * Exports never show the label.
 */
import type { Section, SectionType, Site } from './schema';

export const DEMO_KEY = 'wb-demo';
/** Section types whose example content is figures, testimonials or client names. */
export const DEMO_TYPES: ReadonlySet<SectionType> = new Set(['stats', 'testimonials', 'logos']);

export const isDemo = (s: Section): boolean => s.attrs?.data?.[DEMO_KEY] === 'true';

export function withDemo<T extends Section>(s: T): T {
  return DEMO_TYPES.has(s.type) ? { ...s, attrs: { ...s.attrs, data: { ...s.attrs.data, [DEMO_KEY]: 'true' } } } : s;
}

export interface DemoPlace { pageId: string; slug: string; sectionId: string; type: SectionType }

export function demoSections(site: Site): DemoPlace[] {
  return site.pages.flatMap((p) => p.sections.filter((s) => !s.hidden && isDemo(s)).map((s) => ({ pageId: p.id, slug: p.slug, sectionId: s.id, type: s.type })));
}

/** "These are my real figures / reviews": drop the demo mark from one section. */
export function confirmDemo(site: Site, sectionId: string): Site {
  return {
    ...site,
    pages: site.pages.map((p) => (p.sections.some((s) => s.id === sectionId) ? {
      ...p,
      sections: p.sections.map((s) => {
        if (s.id !== sectionId || !isDemo(s)) return s;
        const data = { ...s.attrs.data };
        delete data[DEMO_KEY];
        return { ...s, attrs: { ...s.attrs, data } };
      }),
    } : p)),
  };
}

export const DEMO_LABEL = {
  en: { stats: 'Demo figures — replace with your own', testimonials: 'Demo reviews — fictional, replace with real ones', logos: 'Demo client names — fictional, replace with real ones' },
  ru: { stats: 'Демо-цифры — замените своими', testimonials: 'Демо-отзывы — вымышленные, замените настоящими', logos: 'Демо-клиенты — вымышленные, замените настоящими' },
} as const;
