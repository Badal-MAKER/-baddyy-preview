/**
 * Zero-diff CSS theme bridge for the 4 legacy store templates (field-standard, forgefield,
 * object-mobile, prism-beauty). Plain ESM so both Vite and Node scripts (build-store-demos.mjs)
 * can import it directly. When the user keeps the template's default theme, the bridge emits an
 * empty string so default rendering and golden baselines stay byte-for-byte identical.
 */

const FONT_STACKS = {
  'system-sans': "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  'system-serif': "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",
  humanist: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', source-sans-pro, sans-serif",
  geometric: "Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif",
  mono: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
};

const PAPER_FONTS = { heading: 'system-serif', body: 'system-sans' };
const PAPER_COLORS = {
  primary: '#1c1a17',
  secondary: '#7a3324',
  accent: '#9a4422',
  background: '#faf7f0',
  surface: '#f0eadf',
  text: '#1c1a17',
  muted: '#5a5348',
};

export const LEGACY_STORE_DEFAULTS = {
  'field-standard': {
    colors: {
      background: '#ffffff',
      surface: '#f2f1ef',
      text: '#111214',
      primary: '#1742f5',
      muted: '#545961',
      secondary: '#edf1ff',
      accent: '#1742f5',
    },
    fonts: PAPER_FONTS,
  },
  forgefield: {
    colors: {
      background: '#112fb6',
      surface: '#1b2737',
      text: '#f5f7ff',
      primary: '#ff7324',
      muted: '#bbc9db',
      secondary: '#101e61',
      accent: '#ff7324',
    },
    fonts: PAPER_FONTS,
  },
  'object-mobile': {
    colors: {
      background: '#ffffff',
      surface: '#f2f1ef',
      text: '#111214',
      primary: '#783de8',
      muted: '#545961',
      secondary: '#edf1ff',
      accent: '#783de8',
    },
    fonts: PAPER_FONTS,
  },
  'prism-beauty': {
    colors: {
      background: '#ffffff',
      surface: '#faf7ff',
      text: '#14151d',
      primary: '#02cfcd',
      muted: '#484756',
      secondary: '#e2c5fd',
      accent: '#02cfcd',
    },
    fonts: PAPER_FONTS,
  },
  'pop-arcade-studio': {
    colors: PAPER_COLORS,
    fonts: PAPER_FONTS,
  },
  'orbit-pulse-explorer': {
    colors: PAPER_COLORS,
    fonts: PAPER_FONTS,
  },
  'vortex-labs': {
    colors: PAPER_COLORS,
    fonts: PAPER_FONTS,
  },
};

const HEX_RE = /^#[0-9a-f]{6}$/i;
const safeHex = (value, fallback) =>
  typeof value === 'string' && HEX_RE.test(value) ? value.toLowerCase() : fallback.toLowerCase();

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function onColor(bg) {
  return contrastRatio('#ffffff', bg) >= contrastRatio('#111111', bg) ? '#ffffff' : '#111111';
}

function shade(hex, amount) {
  const [r, g, b] = hexToRgb(hex);
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}

function colorsDiffer(a, b) {
  return (
    safeHex(a.background, b.background) !== b.background.toLowerCase() ||
    safeHex(a.surface, b.surface) !== b.surface.toLowerCase() ||
    safeHex(a.text, b.text) !== b.text.toLowerCase() ||
    safeHex(a.primary, b.primary) !== b.primary.toLowerCase() ||
    safeHex(a.muted, b.muted) !== b.muted.toLowerCase() ||
    safeHex(a.secondary, b.secondary) !== b.secondary.toLowerCase() ||
    safeHex(a.accent, b.accent) !== b.accent.toLowerCase()
  );
}

export function legacyThemeBridgeCss(id, theme) {
  const defaults = LEGACY_STORE_DEFAULTS[id];
  if (!defaults || !theme?.colors) return '';

  const colorsChanged = colorsDiffer(theme.colors, defaults.colors);
  const headingId = theme.fonts?.heading ?? defaults.fonts.heading;
  const bodyId = theme.fonts?.body ?? defaults.fonts.body;
  const fontsChanged = headingId !== defaults.fonts.heading || bodyId !== defaults.fonts.body;
  if (!colorsChanged && !fontsChanged) return '';

  const c = {
    background: safeHex(theme.colors.background, defaults.colors.background),
    surface: safeHex(theme.colors.surface, defaults.colors.surface),
    text: safeHex(theme.colors.text, defaults.colors.text),
    primary: safeHex(theme.colors.primary, defaults.colors.primary),
    muted: safeHex(theme.colors.muted, defaults.colors.muted),
    secondary: safeHex(theme.colors.secondary, defaults.colors.secondary),
    accent: safeHex(theme.colors.accent, defaults.colors.accent),
  };

  const onPrimary = onColor(c.primary);
  const onSecondary = onColor(c.secondary);
  const onAccent = onColor(c.accent);
  const onSurface = onColor(c.surface);
  const onBg = onColor(c.background);
  const onText = onColor(c.text);
  const rules = [];

  if (colorsChanged) {
    if (id === 'field-standard') {
      rules.push(
        `.field-standard{--fs-ink:${c.text};--fs-blue:${c.primary};--fs-tile:${c.surface};--fs-line:color-mix(in srgb,${c.text} 16%,${c.background});background:${c.background};color:${c.text}}`,
        `.field-standard :focus-visible{outline-color:${c.primary}}`,
        `.field-standard .fs-home-copy{background:${c.primary};color:${onPrimary}}`,
        `.field-standard .fs-home-cta{color:${onPrimary};border-bottom-color:${onPrimary}}`,
        `.field-standard .fs-primary{background:${c.primary};border-color:${c.primary};color:${onPrimary}}`,
        `.field-standard .fs-quiet,.field-standard .fs-option{background:${c.background};color:${c.text}}`,
        `.field-standard .fs-quiet[aria-pressed=true],.field-standard .fs-option[aria-pressed=true]{background:${c.secondary};color:${onSecondary};border-color:${c.primary}}`,
        `.field-standard .fs-filter-drawer{background:${c.surface};color:${onSurface}}`,
        `.field-standard .fs-release{color:${c.accent}}`,
      );
    } else if (id === 'object-mobile') {
      rules.push(
        `.object-mobile{--fs-ink:${c.text};--fs-blue:${c.primary};--fs-tile:${c.surface};--fs-line:color-mix(in srgb,${c.text} 16%,${c.background});background:${c.background};color:${c.text}}`,
        `.object-mobile :focus-visible{outline-color:${c.primary}}`,
        `.object-mobile .fs-home-copy{background:${c.background};color:${c.text}}`,
        `.object-mobile .fs-home-copy:after{background:${c.primary}}`,
        `.object-mobile .fs-home-cta,.object-mobile .fs-primary{background:${c.primary};border-color:${c.primary};color:${onPrimary}}`,
        `.object-mobile .fs-quiet,.object-mobile .fs-option{background:${c.background};color:${c.text}}`,
        `.object-mobile .fs-quiet[aria-pressed=true],.object-mobile .fs-option[aria-pressed=true]{background:${c.secondary};color:${onSecondary};border-color:${c.primary}}`,
        `.object-mobile .om-hero-caption,.object-mobile .fs-filter-drawer{background:${c.surface};color:${onSurface}}`,
        `.object-mobile .fs-release{color:${c.accent}}`,
      );
    } else if (id === 'forgefield') {
      const darkInput = shade(c.surface, -0.25);
      rules.push(
        `.forgefield{--ff-blue:${c.background};--ff-dark:${darkInput};--ff-panel:${c.surface};--ff-accent:${c.primary};--ff-text:${c.text};--ff-line:color-mix(in srgb,${c.text} 28%,${c.surface});background:${c.background};color:${c.text}}`,
        `.forgefield .ff-header,.forgefield .ff-footer{background:${c.secondary};color:${onSecondary}}`,
        `.forgefield .ff-header a,.forgefield .ff-footer a{color:${onSecondary}}`,
        `.forgefield a{color:${c.text}}`,
        `.forgefield .ff-kicker{color:${c.accent}}`,
        `.forgefield .ff-panel{background:${c.surface};color:${onSurface};border-top-color:${c.primary}}`,
        `.forgefield .ff-btn{background:${c.primary};color:${onPrimary}}`,
        `.forgefield input:not([type=checkbox]),.forgefield select,.forgefield textarea{background:${darkInput};color:${onColor(darkInput)}}`,
      );
    } else if (id === 'prism-beauty') {
      rules.push(
        `.prism-beauty{--pb-ink:${c.text};--pb-paper:${c.background};--pb-action:${c.primary};--pb-soft-action:${c.secondary};--pb-lilac:${c.secondary};--pb-purple:${c.accent};--pb-border:color-mix(in srgb,${c.text} 14%,${c.background});--pb-gradient:linear-gradient(105deg,${c.primary} 0%,${c.accent} 55%,${c.secondary} 100%);background:${c.background};color:${c.text}}`,
        `.prism-beauty .pb-primary{background:${c.primary};color:${onPrimary}}`,
        `.prism-beauty .pb-card-actions .pb-primary{background:${c.secondary};color:${onSecondary}}`,
        `.prism-beauty .pb-card,.prism-beauty .pb-filters,.prism-beauty .pb-directory article{background:${c.surface};color:${onSurface}}`,
        `.prism-beauty .pb-chips a{background:${c.background};color:${c.text}}`,
        `.prism-beauty .pb-chips a:first-child{background:${c.secondary};border-color:${c.secondary};color:${onSecondary}}`,
        `.prism-beauty .pb-hero-copy p,.prism-beauty .pb-title p,.prism-beauty .pb-card-copy small{color:${c.muted}}`,
        `.prism-beauty .pb-tag{color:${onSecondary}}`,
      );
    } else if (id === 'pop-arcade-studio') {
      const darkConsole = shade(c.text, luminance(c.text) < 0.2 ? 0.08 : -0.75);
      rules.push(
        `.pop-arcade{--pop-yellow:${c.primary};--pop-cyan:${c.accent};--pop-pink:${c.secondary};--pop-ink:${c.text};--pop-paper:${c.background};background:radial-gradient(color-mix(in srgb,${c.background} 20%,transparent) 1px,transparent 2px) 0 0/15px 15px,${c.text};color:${c.text}}`,
        `.pop-arcade .bar,.pop-arcade .panel,.pop-arcade .hud,.pop-arcade .release,.pop-arcade .bubble,.pop-arcade dialog{background:${c.surface};color:${onSurface}}`,
        `.pop-arcade button,.pop-arcade a.jump,.pop-arcade .strip,.pop-arcade .mast,.pop-arcade .halftone{background:${c.primary};color:${onPrimary}}`,
        `.pop-arcade button[aria-pressed=true],.pop-arcade .cyan,.pop-arcade .comic button{background:${c.accent};color:${onAccent}}`,
        `.pop-arcade .comic button:nth-child(even){background:${c.primary};color:${onPrimary}}`,
        `.pop-arcade .pink{background:${c.secondary};color:${onSecondary}}`,
        `.pop-arcade .deck,.pop-arcade .stage{background:${c.text};color:${onText}}`,
        `.pop-arcade .console,.pop-arcade .screen{background:${darkConsole};color:${onColor(darkConsole)}}`,
        `.pop-arcade .deck input,.pop-arcade .deck textarea{background:${c.background};color:${onBg}}`,
      );
    } else if (id === 'orbit-pulse-explorer') {
      const line = `color-mix(in srgb,${c.text} 22%,${c.surface})`;
      const ctrlBg = shade(c.surface, luminance(c.surface) < 0.35 ? 0.08 : -0.06);
      rules.push(
        `.orbit-pulse{--bg-deep:${c.background};--surface:${c.surface};--emerald:${c.primary};--cobalt:${c.secondary};--amber:${c.accent};--text-main:${c.text};--muted:${c.muted};--line:${line};background:${c.background};color:${c.text}}`,
        `.orbit-pulse .viewport{background:radial-gradient(ellipse at 52% 45%,${c.surface} 0,${c.background} 76%)}`,
        `.orbit-pulse .controls,.orbit-pulse .control,.orbit-pulse .node{background:${ctrlBg};color:${onColor(ctrlBg)};border-color:${line}}`,
        `.orbit-pulse .beacon{background:${c.primary};color:${onPrimary}}`,
        `.orbit-pulse .head h1 span{color:${c.secondary}}`,
        `.orbit-pulse .selected{background:${c.surface};border-color:${c.accent};color:${onSurface}}`,
        `.orbit-pulse .selected strong{color:${c.accent}}`,
        `.orbit-pulse .rail,.orbit-pulse .dialog{background:${c.surface};color:${onSurface}}`,
      );
    } else if (id === 'vortex-labs') {
      const line = `color-mix(in srgb,${c.text} 22%,${c.surface})`;
      const btnBg = shade(c.surface, luminance(c.surface) < 0.35 ? 0.08 : -0.06);
      rules.push(
        `.vortex-store{--bg:${c.background};--panel:${c.surface};--ink:${c.text};--muted:${c.muted};--accent:${c.primary};--light:${c.accent};background:${c.background};color:${c.text}}`,
        `.vortex-store header,.vortex-store .config,.vortex-store .tabs,.vortex-store .tile,.vortex-store .panel,.vortex-store dialog{background:${c.surface};color:${onSurface};border-color:${line}}`,
        `.vortex-store button{background:${btnBg};color:${onColor(btnBg)};border-color:${line}}`,
        `.vortex-store .cta{background:${c.primary};color:${onPrimary};border-color:transparent}`,
        `.vortex-store input,.vortex-store select,.vortex-store textarea{background:${c.background};color:${onBg};border-color:${line}}`,
      );
    }
  }

  if (fontsChanged) {
    const bodyFont = FONT_STACKS[bodyId] ?? FONT_STACKS['system-sans'];
    const headingFont = FONT_STACKS[headingId] ?? FONT_STACKS['system-serif'];
    const scope =
      id === 'pop-arcade-studio'
        ? '.pop-arcade'
        : id === 'orbit-pulse-explorer'
          ? '.orbit-pulse'
          : id === 'vortex-labs'
            ? '.vortex-store'
            : `.${id}`;
    const brandSel =
      id === 'forgefield'
        ? `${scope} .ff-brand`
        : id === 'prism-beauty'
          ? `${scope} .pb-logo`
          : id === 'pop-arcade-studio' || id === 'orbit-pulse-explorer' || id === 'vortex-labs'
            ? `${scope} .brand`
            : `${scope} .fs-logo`;
    rules.push(
      `${scope}{font-family:${bodyFont}}`,
      `${scope} h1,${scope} h2,${scope} h3,${brandSel}{font-family:${headingFont}}`,
    );
  }

  return rules.join('\n');
}

export function withLegacyThemeStyle(node, h, raw, id, theme) {
  const override = legacyThemeBridgeCss(id, theme);
  if (!override) return node;
  if (node && typeof node === 'object' && !Array.isArray(node) && 't' in node && Array.isArray(node.c)) {
    return { ...node, c: [...node.c, h('style', { 'data-wb-theme-bridge': id }, raw(override))] };
  }
  return [node, h('style', { 'data-wb-theme-bridge': id }, raw(override))];
}
