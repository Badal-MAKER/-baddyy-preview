/**
 * Built-in offline illustrations (/assets/img/wb-<kind>-<n>.svg). They are generated from the
 * site's theme colours, so changing the theme recolours every placeholder image.
 */
import type { Theme } from './schema';
import { shade } from './tokens';

export const ART_RE = /^\/assets\/img\/wb-(abstract|portrait|product|building|food|medical|industry|ui)-(\d+)\.svg$/;

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function isBuiltinArt(path: string): boolean {
  return ART_RE.test(path);
}

export function artSvg(path: string, theme: Theme): string | null {
  const m = ART_RE.exec(path);
  if (!m) return null;
  const kind = m[1]!;
  const n = Number(m[2]);
  const r = rng(n + kind.length * 31);
  const c = theme.colors;
  const pal = [c.primary, c.secondary, c.accent, shade(c.primary, 0.35), shade(c.secondary, -0.25)];
  const pick = () => pal[Math.floor(r() * pal.length)]!;
  const W = kind === 'portrait' ? 400 : 1600;
  const H = kind === 'portrait' ? 400 : 1000;
  let body = '';
  if (kind === 'ui') return uiSvg(n, theme, r);
  if (kind === 'portrait') {
    body = `<rect width="400" height="400" fill="${shade(pick(), 0.55)}"/><circle cx="200" cy="160" r="72" fill="${shade(c.primary, -0.1)}"/><path d="M60 400c10-90 70-140 140-140s130 50 140 140z" fill="${shade(c.secondary, -0.1)}"/>`;
  } else {
    body = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pick()}"/><stop offset="1" stop-color="${shade(pick(), -0.3)}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
    const shapes = 7 + Math.floor(r() * 6);
    for (let i = 0; i < shapes; i++) {
      const x = Math.round(r() * W), y = Math.round(r() * H), s = Math.round(80 + r() * 420), o = (0.12 + r() * 0.35).toFixed(2), col = pick();
      const k = Math.floor(r() * 3);
      body += k === 0
        ? `<circle cx="${x}" cy="${y}" r="${s / 2}" fill="${col}" opacity="${o}"/>`
        : k === 1
          ? `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="${Math.round(s / 8)}" transform="rotate(${Math.round(r() * 90)} ${x} ${y})" fill="${col}" opacity="${o}"/>`
          : `<path d="M${x} ${y - s / 2}L${x + s / 2} ${y + s / 2}H${x - s / 2}z" fill="${col}" opacity="${o}"/>`;
    }
    if (kind !== 'abstract') {
      const glyph: Record<string, string> = {
        product: '<path d="M640 360l160-90 160 90v200l-160 90-160-90z" fill="#fff" opacity=".85"/>',
        building: '<path d="M560 760V330l160-80v510M720 760V250l160 80v430M880 760V420l160 60v280" fill="none" stroke="#fff" stroke-width="18" opacity=".85"/>',
        food: '<circle cx="800" cy="500" r="190" fill="none" stroke="#fff" stroke-width="18" opacity=".85"/><circle cx="800" cy="500" r="120" fill="#fff" opacity=".25"/>',
        medical: '<path d="M760 330h80v130h130v80H840v130h-80V540H630v-80h130z" fill="#fff" opacity=".85"/>',
        industry: '<path d="M520 760V520l140 80v-80l140 80v-80l140 80V340h80v420z" fill="#fff" opacity=".8"/>',
      };
      body += glyph[kind] ?? '';
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-hidden="true">${body}</svg>`;
}

/**
 * Product-interface illustration: an app window with a sidebar, a sprint header with progress and a
 * task board. Drawn from the theme colours only; no text, so it fits every language.
 */
function uiSvg(n: number, theme: Theme, r: () => number): string {
  const c = theme.colors;
  const line = shade(c.text, 0.86);
  const soft = shade(c.text, 0.7);
  const tags = [c.primary, c.secondary, c.accent, shade(c.primary, 0.3)];
  const bar = (x: number, y: number, w: number, h: number, fill: string, rx = h / 2) => `<rect x="${x}" y="${y}" width="${Math.round(w)}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  let b = `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c.primary, 0.82)}"/><stop offset="1" stop-color="${shade(c.secondary, 0.7)}"/></linearGradient>`
    + `<filter id="sh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${shade(c.text, -0.2)}" flood-opacity=".22"/></filter></defs>`
    + `<rect width="1600" height="1000" fill="url(#bg)"/>`
    + `<g filter="url(#sh)"><rect x="90" y="80" width="1420" height="840" rx="26" fill="${c.background}"/></g>`
    // title bar
    + `<path d="M90 106a26 26 0 0 1 26-26h1368a26 26 0 0 1 26 26v38H90z" fill="${shade(c.text, 0.93)}"/>`
    + ['#F87171', '#FBBF24', '#34D399'].map((f, i) => `<circle cx="${124 + i * 28}" cy="112" r="8" fill="${f}"/>`).join('')
    + bar(560, 102, 480, 20, c.background, 10)
    // sidebar
    + `<rect x="90" y="144" width="270" height="776" fill="${shade(c.primary, 0.92)}"/>`
    + bar(122, 176, 36, 36, c.primary, 10) + bar(172, 186, 120, 16, soft);
  for (let i = 0; i < 7; i++) {
    const y = 250 + i * 54;
    if (i === 1) b += bar(110, y - 14, 230, 44, shade(c.primary, 0.75), 12);
    b += bar(130, y, 20, 16, i === 1 ? c.primary : soft, 5) + bar(164, y, 90 + Math.round(r() * 80), 16, i === 1 ? c.primary : soft);
  }
  // header: title, avatars, primary button, sprint progress
  b += bar(410, 180, 340, 30, shade(c.text, 0.25), 10) + bar(410, 226, 220, 16, soft);
  for (let i = 0; i < 4; i++) b += `<circle cx="${1170 + i * 34}" cy="198" r="20" fill="${tags[i % tags.length]}" stroke="${c.background}" stroke-width="5"/>`;
  b += bar(1330, 176, 150, 46, c.primary, 12) + bar(1360, 193, 90, 12, c.background);
  const done = 0.45 + r() * 0.35;
  b += bar(410, 268, 1070, 12, line) + bar(410, 268, 1070 * done, 12, c.accent);
  // board: four columns of task cards
  const colW = 252, gap = 20;
  for (let col = 0; col < 4; col++) {
    const x = 410 + col * (colW + gap);
    b += bar(x, 312, colW, 576, shade(c.text, 0.95), 16) + bar(x + 18, 334, 90 + Math.round(r() * 50), 16, soft) + bar(x + colW - 52, 330, 34, 24, line, 12);
    const cards = 2 + Math.floor(r() * 2) + (col === 1 ? 1 : 0);
    let y = 374;
    for (let k = 0; k < cards && y < 800; k++) {
      const h = 108 + Math.round(r() * 28);
      b += `<rect x="${x + 14}" y="${y}" width="${colW - 28}" height="${h}" rx="12" fill="${c.background}" stroke="${line}" stroke-width="2"/>`;
      b += bar(x + 30, y + 18, 54 + Math.round(r() * 30), 14, tags[Math.floor(r() * tags.length)]!, 7);
      b += bar(x + 30, y + 44, colW - 90 - Math.round(r() * 50), 14, shade(c.text, 0.45)) + bar(x + 30, y + 68, colW - 120 - Math.round(r() * 40), 12, soft);
      b += `<circle cx="${x + colW - 44}" cy="${y + h - 26}" r="13" fill="${tags[(k + col) % tags.length]}"/>`;
      if (col === 3) b += `<path d="M${x + colW - 92} ${y + h - 26}l8 8 16-16" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
      y += h + 16;
    }
  }
  void n;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000" role="img" aria-hidden="true">${b}</svg>`;
}

export function svgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
