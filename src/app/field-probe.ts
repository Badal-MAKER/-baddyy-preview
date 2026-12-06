/**
 * Which content fields actually reach the page for a section's current layout.
 *
 * Some templates draw a section with their own layout and read only part of the shared field list
 * (a template hero may ignore «Eyebrow» or «Secondary button»). Showing such fields makes people type
 * into a box that changes nothing. Each text, link and image field is rendered once with a unique
 * marker; a field whose marker never appears in the section's HTML is left out of the inspector.
 * Any render error keeps every field (the safe direction).
 */
import { createCtx, defaultAssetUrl, isObj, renderSection, toHtml, type FieldDef, type Page, type Section, type Site } from '../core';

const PROBED = new Set<FieldDef['kind']>(['text', 'textarea', 'link', 'image']);

function probeValue(def: FieldDef, marker: string, locale: string, current: unknown): unknown {
  if (def.kind === 'link') return { ...(isObj(current) ? current : {}), label: { [locale]: marker }, href: `/${marker}` };
  if (def.kind === 'image') return { ...(isObj(current) ? current : {}), src: `/assets/uploads/${marker}.png`, width: 1200, height: 800, alt: { [locale]: marker } };
  return { [locale]: marker };
}

export function unusedFields(site: Site, page: Page, section: Section, fields: readonly FieldDef[], locale: string): Set<string> {
  const unused = new Set<string>();
  try {
    const ctx = createCtx(site, page, { target: 'preview', locale, assetUrl: defaultAssetUrl(site, 'preview') });
    fields.forEach((def, i) => {
      if (!PROBED.has(def.kind) || def.key.includes('.')) return;
      const marker = `wbprobe${i}q${def.key.length}z`;
      const probe = { ...section, hidden: false, props: { ...section.props, [def.key]: probeValue(def, marker, locale, section.props[def.key]) } };
      if (!toHtml(renderSection(probe, ctx)).includes(marker)) unused.add(def.key);
    });
  } catch {
    return new Set();
  }
  return unused;
}
