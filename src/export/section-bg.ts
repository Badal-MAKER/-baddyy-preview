import { defaultAssetUrl, type Section, type Site } from '../core';

export interface SectionBgGradient {
  from: string;
  to: string;
  angle?: number;
}

export interface SectionBgImage {
  src: string;
  overlay?: number;
  focus?: { x: number; y: number };
}

export interface SectionBgV2 {
  bgColor?: string;
  bgGradient?: SectionBgGradient;
  bgImage?: SectionBgImage;
}

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function isDarkHex(hex: string): boolean {
  if (!HEX_RE.test(hex)) return false;
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! < 0.32;
}

export function readSectionBg(s: Section): SectionBgV2 {
  const d = s.attrs.data ?? {};
  const out: SectionBgV2 = {};
  if (d['bg-color'] && HEX_RE.test(d['bg-color'])) out.bgColor = d['bg-color'];
  if (d['bg-from'] && d['bg-to'] && HEX_RE.test(d['bg-from']) && HEX_RE.test(d['bg-to'])) {
    const angle = Number.parseInt(d['bg-angle'] ?? '135', 10);
    out.bgGradient = { from: d['bg-from'], to: d['bg-to'], angle: Number.isFinite(angle) ? Math.max(0, Math.min(360, angle)) : 135 };
  }
  if (d['bg-image']) {
    const ov = Number.parseFloat(d['bg-overlay'] ?? '0.45');
    out.bgImage = { src: d['bg-image'], overlay: Number.isFinite(ov) ? Math.max(0, Math.min(0.85, ov)) : 0.45 };
  }
  return out;
}

export function writeSectionBg(s: Section, next: SectionBgV2 | null): Record<string, string> {
  const d: Record<string, string> = { ...(s.attrs.data ?? {}) };
  for (const k of ['bg-id', 'bg-color', 'bg-from', 'bg-to', 'bg-angle', 'bg-image', 'bg-overlay']) delete d[k];
  if (!next) return d;
  const hasAny = Boolean(next.bgImage?.src || next.bgGradient || next.bgColor);
  if (!hasAny) return d;
  d['bg-id'] = s.id;
  if (next.bgImage?.src) {
    d['bg-image'] = next.bgImage.src;
    d['bg-overlay'] = String(Math.max(0, Math.min(0.85, next.bgImage.overlay ?? 0.45)));
  } else if (next.bgGradient && HEX_RE.test(next.bgGradient.from) && HEX_RE.test(next.bgGradient.to)) {
    d['bg-from'] = next.bgGradient.from;
    d['bg-to'] = next.bgGradient.to;
    d['bg-angle'] = String(Math.max(0, Math.min(360, Math.round(next.bgGradient.angle ?? 135))));
  } else if (next.bgColor && HEX_RE.test(next.bgColor)) {
    d['bg-color'] = next.bgColor;
  }
  return d;
}

export function hasCustomSectionBg(s: Section): boolean {
  const bg = readSectionBg(s);
  return Boolean(bg.bgImage?.src || bg.bgGradient || bg.bgColor);
}

/**
 * Generates scoped CSS rules for sections with v2 custom backgrounds (`attrs.data['bg-*']`).
 * Returns an empty string when no section uses v2 backgrounds (100% zero-diff on untouched sites).
 */
export function sectionBgCss(site: Site, assetUrl?: (path: string) => string): string {
  const rules: string[] = [];
  const seen = new Set<string>();
  const resolveAsset = assetUrl ?? defaultAssetUrl(site, 'html');

  for (const page of site.pages) {
    for (const s of page.sections) {
      const bg = readSectionBg(s);
      if (!bg.bgImage?.src && !bg.bgGradient && !bg.bgColor) continue;
      const bgId = s.attrs.data?.['bg-id'] || s.id;
      const safeId = bgId.replace(/[^A-Za-z0-9_-]/g, '');
      if (!safeId || seen.has(safeId)) continue;
      seen.add(safeId);

      const sel = `[data-bg-id="${safeId}"]`;
      if (bg.bgImage?.src) {
        if (/^\s*(?:javascript|vbscript):/i.test(bg.bgImage.src)) continue;
        const resolved = resolveAsset(bg.bgImage.src);
        if (/^\s*(?:javascript|vbscript):/i.test(resolved)) continue;
        const safeUrl = resolved.replace(/["\\\r\n)]/g, encodeURIComponent);
        const ov = Math.max(0, Math.min(0.85, bg.bgImage.overlay ?? 0.45));
        rules.push(
          `${sel}{background:linear-gradient(rgba(0,0,0,${ov}),rgba(0,0,0,${ov})),url("${safeUrl}") center/cover no-repeat!important;color:#ffffff!important}`,
          `${sel} .text-muted{color:rgba(255,255,255,.82)!important}`,
        );
      } else if (bg.bgGradient) {
        const dark = isDarkHex(bg.bgGradient.from) || isDarkHex(bg.bgGradient.to);
        const fg = dark ? '#ffffff' : '#111111';
        const muted = dark ? 'rgba(255,255,255,.82)' : 'rgba(17,17,17,.72)';
        const angle = bg.bgGradient.angle ?? 135;
        rules.push(
          `${sel}{background:linear-gradient(${angle}deg,${bg.bgGradient.from},${bg.bgGradient.to})!important;color:${fg}!important}`,
          `${sel} .text-muted{color:${muted}!important}`,
        );
      } else if (bg.bgColor) {
        const dark = isDarkHex(bg.bgColor);
        const fg = dark ? '#ffffff' : '#111111';
        const muted = dark ? 'rgba(255,255,255,.82)' : 'rgba(17,17,17,.72)';
        rules.push(
          `${sel}{background-color:${bg.bgColor}!important;color:${fg}!important}`,
          `${sel} .text-muted{color:${muted}!important}`,
        );
      }
    }
  }

  return rules.length ? `\n/* wb:section-bg-v2 */\n${rules.join('\n')}\n` : '';
}
