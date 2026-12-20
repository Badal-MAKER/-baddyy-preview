/** Stage 6.2 — the editor's AI actions as proposals: validated text patches for the user to review before applying. */
import { addLocale, type Page, type Section, type Site } from '../core';
import type { AiClient } from './client';
import { applyPatches, sectionPrefix, textPatches, type TextPatch } from './review';
import { generateAltTexts, generateSectionTexts, generateSeoMeta, translateSite } from './tasks';

export interface Proposal {
  /** The site the patches apply to (the original, plus a new language for a translation). */
  base: Site;
  patches: TextPatch[];
}

export const applyProposal = (p: Proposal, chosen: TextPatch[] = p.patches): Site => applyPatches(p.base, chosen);

export async function proposeSectionTexts(ai: AiClient, site: Site, section: Section, locale: string, instruction = '', signal?: AbortSignal): Promise<Proposal> {
  const prefix = sectionPrefix(site, section.id);
  if (!prefix) return { base: site, patches: [] };
  const props = await generateSectionTexts(ai, site, section, locale, instruction, signal);
  const after = { ...site, ...rebuild(site, prefix, props) };
  return { base: site, patches: textPatches(site, after, { locale, prefixes: [prefix] }) };
}

export async function proposeAltTexts(ai: AiClient, site: Site, locale: string, signal?: AbortSignal): Promise<Proposal> {
  const after = await generateAltTexts(ai, site, locale, signal);
  return { base: site, patches: textPatches(site, after, { locale, only: /\.alt$/ }) };
}

export async function proposeSeoMeta(ai: AiClient, site: Site, page: Page, locale: string, signal?: AbortSignal): Promise<Proposal> {
  const i = site.pages.findIndex((p) => p.id === page.id);
  if (i < 0) return { base: site, patches: [] };
  const m = await generateSeoMeta(ai, site, page, locale, signal);
  const pages = site.pages.map((p, j) => (j === i ? { ...p, title: { ...p.title, [locale]: m.title }, description: { ...p.description, [locale]: m.description } } : p));
  return { base: site, patches: textPatches(site, { ...site, pages }, { locale, prefixes: [`pages.${i}.title`, `pages.${i}.description`] }) };
}

export async function proposeTranslation(ai: AiClient, site: Site, from: string, to: string, opts: { signal?: AbortSignal; onProgress?: (done: number, total: number) => void } = {}): Promise<Proposal> {
  const base = addLocale(site, to);
  const after = await translateSite(ai, site, from, to, opts);
  return { base, patches: textPatches(base, after, { locale: to }) };
}

/** The site with one section's props replaced (layout or page section, by its prefix). */
function rebuild(site: Site, prefix: string, props: Record<string, unknown>): Partial<Site> {
  const m = /^layout\.(header|footer)\.props$/.exec(prefix);
  if (m) {
    const part = m[1] as 'header' | 'footer';
    return { layout: { ...site.layout, [part]: { ...site.layout[part]!, props } } };
  }
  const [, i, j] = /^pages\.(\d+)\.sections\.(\d+)\.props$/.exec(prefix)!;
  return { pages: site.pages.map((p, pi) => (pi === Number(i) ? { ...p, sections: p.sections.map((s, si) => (si === Number(j) ? { ...s, props } : s)) } : p)) };
}
