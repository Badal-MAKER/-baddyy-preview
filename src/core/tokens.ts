/** Design tokens: theme presets, font stacks, CSS variables and WCAG contrast maths. */
import type { ColorTokens, FontId, Theme } from './schema';

export const FONT_STACKS: Record<FontId, string> = {
  'system-sans': "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  'system-serif': "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",
  humanist: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', source-sans-pro, sans-serif",
  geometric: "Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif",
  mono: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
};

export const RADIUS: Record<Theme['radius'], string> = { none: '0px', sm: '4px', md: '10px', lg: '18px', full: '9999px' };

/** Section vertical padding (rem) per density. */
export const SPACING: Record<Theme['spacing'], Record<'none' | 'sm' | 'md' | 'lg' | 'xl', number>> = {
  compact: { none: 0, sm: 1.5, md: 2.5, lg: 3.5, xl: 5 },
  comfortable: { none: 0, sm: 2, md: 3.5, lg: 5, xl: 7 },
  spacious: { none: 0, sm: 2.5, md: 4.5, lg: 6.5, xl: 9 },
};

export interface ThemePreset { id: string; label: string; theme: Theme }

const preset = (id: string, label: string, colors: ColorTokens, extra: Partial<Theme> = {}): ThemePreset => ({
  id,
  label,
  theme: { preset: id, colors, fonts: { heading: 'system-sans', body: 'system-sans' }, radius: 'md', spacing: 'comfortable', container: 1200, ...extra },
});

export const THEME_PRESETS: ThemePreset[] = [
  preset('emerald', 'Emerald', { primary: '#2E7D4F', secondary: '#1F5C3A', accent: '#E0B040', background: '#FFFFFF', surface: '#F3F7F4', text: '#13201A', muted: '#4B5B52' }),
  preset('harbor', 'Harbor Industrial', { primary: '#1D4E89', secondary: '#0F2E52', accent: '#E8A33D', background: '#FFFFFF', surface: '#F2F5F9', text: '#0E1A2B', muted: '#4A5668' }, { radius: 'sm' }),
  preset('indigo', 'Indigo SaaS', { primary: '#4F46E5', secondary: '#7C3AED', accent: '#DB2777', background: '#FFFFFF', surface: '#F5F6FF', text: '#111827', muted: '#4B5563' }, { fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'lg' }),
  preset('graphite', 'Graphite', { primary: '#111827', secondary: '#374151', accent: '#F59E0B', background: '#FFFFFF', surface: '#F3F4F6', text: '#111827', muted: '#4B5563' }, { radius: 'sm' }),
  preset('terracotta', 'Terracotta', { primary: '#B4442A', secondary: '#7A2E1F', accent: '#E9B44C', background: '#FFFBF6', surface: '#F6EDE3', text: '#2A1B14', muted: '#6B5246' }, { fonts: { heading: 'system-serif', body: 'humanist' } }),
  preset('ocean', 'Ocean Clinic', { primary: '#0E6BA8', secondary: '#0A4D7A', accent: '#2BB3A3', background: '#FFFFFF', surface: '#EEF6FB', text: '#0B1F2E', muted: '#4A6070' }, { radius: 'lg', spacing: 'spacious' }),
  preset('sand', 'Sand Estate', { primary: '#3F3A34', secondary: '#7C6A55', accent: '#C9A227', background: '#FCFAF7', surface: '#F1ECE4', text: '#1F1B16', muted: '#5F574D' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', container: 1280 }),
  preset('midnight', 'Midnight', { primary: '#7C9CFF', secondary: '#A78BFA', accent: '#34D399', background: '#0B1020', surface: '#141B2F', text: '#E8ECF7', muted: '#A3ADC6' }, { fonts: { heading: 'geometric', body: 'system-sans' } }),
  preset('coral', 'Coral Shop', { primary: '#C2410C', secondary: '#1F2937', accent: '#0CA678', background: '#FFFFFF', surface: '#FFF4EE', text: '#1A1A1A', muted: '#525252' }, { radius: 'lg' }),
  preset('carbon', 'Carbon Developer', { primary: '#C6F432', secondary: '#7DD3FC', accent: '#F9A8D4', background: '#0A0A0B', surface: '#16161A', text: '#F4F4F5', muted: '#A1A1AA' }, { fonts: { heading: 'mono', body: 'system-sans' }, radius: 'sm' }),
  preset('paper', 'Paper Editorial', { primary: '#1C1A17', secondary: '#7A3324', accent: '#9A4422', background: '#FAF7F0', surface: '#F0EADF', text: '#1C1A17', muted: '#5A5348' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', container: 1280 }),
  preset('sage', 'Sage Care', { primary: '#35604D', secondary: '#203F33', accent: '#A24E22', background: '#FFFFFF', surface: '#F0F5F1', text: '#16231D', muted: '#4A5A52' }, { fonts: { heading: 'humanist', body: 'humanist' }, radius: 'lg' }),
  preset('plum', 'Plum Analytics', { primary: '#6B2A55', secondary: '#3A1730', accent: '#A8501C', background: '#FFFCFA', surface: '#F7EEF2', text: '#22121C', muted: '#62505B' }, { fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md' }),
  preset('velvet', 'Velvet Luxe', { primary: '#D2B07A', secondary: '#8C6A43', accent: '#E8D5B5', background: '#14110F', surface: '#1F1A17', text: '#F3EDE4', muted: '#B8AD9E' }, { fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', spacing: 'spacious', container: 1280 }),
  preset('signal', 'Signal Swiss', { primary: '#D42A20', secondary: '#111111', accent: '#0047CC', background: '#FFFFFF', surface: '#F3F3F1', text: '#111111', muted: '#4F4F4F' }, { radius: 'none', container: 1320 }),
];

export function presetTheme(id: string): Theme {
  const p = THEME_PRESETS.find((x) => x.id === id) ?? THEME_PRESETS[0]!;
  return structuredClone(p.theme);
}

// ---------- colour maths (WCAG 2.2) ----------

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Darken (amount<0) or lighten (amount>0) a colour towards black/white. */
export function shade(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}

/** Smallest shift of `fg` that reaches `ratio` against `bg` (keeps hue). */
export function ensureContrast(fg: string, bg: string, ratio = 4.5): string {
  if (contrast(fg, bg) >= ratio) return fg.toUpperCase();
  const darker = luminance(bg) > 0.4;
  for (let i = 1; i <= 20; i++) {
    const c = shade(fg, (darker ? -1 : 1) * i * 0.05);
    if (contrast(c, bg) >= ratio) return c;
  }
  return darker ? '#000000' : '#FFFFFF';
}

/** Readable text colour on a solid background. */
export function onColor(bg: string): string {
  return contrast('#FFFFFF', bg) >= contrast('#111111', bg) ? '#FFFFFF' : '#111111';
}

/** CSS custom properties consumed by the Tailwind theme (`bg-primary`, `text-muted` …). */
export function themeCssVars(theme: Theme): Record<string, string> {
  const c = theme.colors;
  return {
    '--wb-primary': c.primary,
    '--wb-on-primary': onColor(c.primary),
    '--wb-secondary': c.secondary,
    '--wb-on-secondary': onColor(c.secondary),
    '--wb-accent': c.accent,
    '--wb-on-accent': onColor(c.accent),
    '--wb-background': c.background,
    '--wb-surface': c.surface,
    '--wb-text': c.text,
    '--wb-muted': c.muted,
    '--wb-dark': luminance(c.background) > 0.5 ? '#0B0F19' : shade(c.background, 0.08),
    '--wb-on-dark': '#F5F7FB',
    '--wb-radius': RADIUS[theme.radius],
    '--wb-button-radius': RADIUS[theme.buttonRadius ?? theme.radius],
    '--wb-container': `${theme.container}px`,
    '--wb-font-heading': FONT_STACKS[theme.fonts.heading],
    '--wb-font-body': FONT_STACKS[theme.fonts.body],
    ...Object.fromEntries(Object.entries(SPACING[theme.spacing]).map(([k, v]) => [`--wb-space-${k}`, `${v}rem`])),
  };
}

export function themeCss(theme: Theme): string {
  const vars = Object.entries(themeCssVars(theme)).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `:root {\n${vars}\n}\n`;
}

export interface ContrastIssue { pair: string; ratio: number; required: number }

/** WCAG AA checks for every text/background pair the section library uses. */
export function themeContrastIssues(theme: Theme): ContrastIssue[] {
  const c = theme.colors;
  const pairs: [string, string, string, number][] = [
    ['text / background', c.text, c.background, 4.5],
    ['text / surface', c.text, c.surface, 4.5],
    ['muted / background', c.muted, c.background, 4.5],
    ['muted / surface', c.muted, c.surface, 4.5],
    ['primary (links) / background', c.primary, c.background, 4.5],
    ['button text / primary', onColor(c.primary), c.primary, 4.5],
  ];
  return pairs
    .map(([pair, a, b, required]) => ({ pair, ratio: Math.round(contrast(a, b) * 100) / 100, required }))
    .filter((p) => p.ratio < p.required);
}

/** Auto-fix contrast by nudging text-like tokens; brand primary is darkened only if needed for links/buttons. */
export function fixThemeContrast(theme: Theme): Theme {
  const c = { ...theme.colors };
  const darkest = luminance(c.background) < luminance(c.surface) ? c.background : c.surface;
  const lightest = darkest === c.background ? c.surface : c.background;
  const worstBg = luminance(c.background) > 0.4 ? darkest : lightest;
  c.text = ensureContrast(ensureContrast(c.text, c.background), worstBg);
  c.muted = ensureContrast(ensureContrast(c.muted, c.background), worstBg);
  c.primary = ensureContrast(c.primary, c.background);
  if (contrast(onColor(c.primary), c.primary) < 4.5) c.primary = ensureContrast(c.primary, onColor(c.primary));
  return { ...theme, colors: c };
}
