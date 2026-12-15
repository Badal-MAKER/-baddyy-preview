export const recentTemplateIds = [
  // AURA SKYLINE and SOLARIS RIVIERA (main's luxury hook) keep the top of the real estate niche.
  'aura-skyline', 'solaris-riviera', 'urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse', 'archive-objects',
  'botanical-alchemy', 'neo-labs', 'vibe-cart', 'aether-peak', 'vela-nila',
  // AURA STUDIO keeps the top of the agency niche; MONO // VOLT follows it.
  'aura-studio', 'mono-volt',
  // AZULEJO MAR opens the HoReCa niche; KOJI follows it.
  'azulejo-mar', 'koji',
  // AURELIA MEDICAL is the newest Medical template and leads its niche.
  'aurelia-medical',
  // ARCLINE is the newest B2B template and leads its niche.
  'arcline',
] as const;

/** Keep releases newest first in their own category without changing inventory. */
export function prioritizeRecentTemplates<T extends { id: string; category: string }>(templates: T[]): T[] {
  const rank = new Map<string, number>(recentTemplateIds.map((id, index) => [id, index]));
  const groups = new Map<string, T[]>();
  for (const template of templates) {
    if (!groups.has(template.category)) groups.set(template.category, []);
    groups.get(template.category)!.push(template);
  }
  for (const group of groups.values())
    group.sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity));
  const offsets = new Map<string, number>();
  const ordered = templates.map(template => {
    const offset = offsets.get(template.category) ?? 0;
    offsets.set(template.category, offset + 1);
    return groups.get(template.category)![offset]!;
  });
  templates.splice(0, templates.length, ...ordered);
  return templates;
}
