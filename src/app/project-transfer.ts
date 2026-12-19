import { emptyCanvas, parseSite, upgradeParsedSite, type ParseResult, type Site } from '../core';
import { format, fromSite, maxBytes, pack, parse, sameContent } from './project-transfer-format.js';

export type EditableSite = Site & { portableTransfer?: unknown };
export type EditableProject = Exclude<ParseResult, { ok: true }> |
  (Extract<ParseResult, { ok: true }> & { site: EditableSite });

export function retainTransfer(result: ParseResult, portableTransfer: unknown): EditableProject {
  if (!result.ok || portableTransfer === undefined) return result;
  return { ...result, site: { ...result.site, portableTransfer } };
}

export function isProjectTransfer(value: unknown): boolean {
  return value !== null && typeof value === 'object' && 'format' in value && value.format === format;
}

export function readProjectTransfer(value: unknown) {
  const transfer = parse(value);
  const { content, snapshots } = transfer;
  if (snapshots.main && sameContent(snapshots.main.projection, content)) {
    return retainTransfer(upgradeParsedSite(parseSite(snapshots.main.data)), transfer);
  }
  const { language, name, color, blocks } = content;
  const site = emptyCanvas([language], name);
  site.theme.colors.primary = color;
  const raw = {
    ...site,
    pages: [{
      ...site.pages[0],
      sections: blocks.map(({ title, body }, i) => ({
        id: `portable-${i}`,
        type: 'hero',
        variant: 'centered',
        props: { heading: { [language]: title }, subheading: { [language]: body } },
      })),
    }],
  };
  return retainTransfer(upgradeParsedSite(parseSite(raw)), transfer);
}

export function buildProjectTransfer(site: EditableSite) {
  const { portableTransfer, ...native } = site;
  const inherited = portableTransfer === undefined ? undefined : parse(portableTransfer);
  const transfer = pack('main', native, fromSite(native, inherited), inherited);
  const bytes = new TextEncoder().encode(JSON.stringify(transfer));
  if (bytes.length > maxBytes) throw new Error('Baddyy transfer exceeds 24 MiB');
  return {
    name: (transfer.content.name.replace(/[^\p{L}\p{N}-]+/gu, '-') || 'baddyy') + '.baddyy.json',
    bytes,
  };
}
