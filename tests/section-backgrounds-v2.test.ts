import { describe, expect, it } from 'vitest';
import { applyGuardrails, renderDocument, TEMPLATES, updateSection } from '../src/core';
import { isDarkBg, sectionBgStyle } from '../src/core/sections/kit';
import '../src/catalogue';

const procedural = () => {
  for (const t of TEMPLATES) {
    const site = t.build({ locales: ['en', 'ru'] });
    const sec = site.pages[0]?.sections.find((x) => x.type === 'features' && x.variant === 'cards');
    if (sec) return { site, sec };
  }
  throw new Error('No procedural template with features:cards section found');
};

describe('Section Backgrounds v2 (zero-diff + Beginner/Pro)', () => {
  it('emits zero-diff output when custom background fields are unset', () => {
    const { site, sec } = procedural();
    const page = site.pages[0]!;
    expect(sec.style.bgColor).toBeUndefined();
    expect(sec.style.bgGradient).toBeUndefined();
    expect(sec.style.bgImage).toBeUndefined();
    const html = renderDocument(site, page, { target: 'html', locale: 'en' });
    expect(html).not.toContain('background:linear-gradient');
  });

  it('renders custom solid bgColor with auto-contrast text', () => {
    const { site: base, sec } = procedural();

    const darkSite = updateSection(base, sec.id, { style: { ...sec.style, bgColor: '#0F172A' } });
    const darkSec = darkSite.pages[0]!.sections.find((x) => x.id === sec.id)!;
    expect(isDarkBg(darkSec)).toBe(true);
    const darkHtml = renderDocument(darkSite, darkSite.pages[0]!, { target: 'html', locale: 'en' });
    expect(darkHtml).toContain('background-color:#0F172A;color:#ffffff');

    const lightSite = updateSection(base, sec.id, { style: { ...sec.style, bgColor: '#FEFCE8' } });
    const lightSec = lightSite.pages[0]!.sections.find((x) => x.id === sec.id)!;
    expect(isDarkBg(lightSec)).toBe(false);
    const lightHtml = renderDocument(lightSite, lightSite.pages[0]!, { target: 'html', locale: 'en' });
    expect(lightHtml).toContain('background-color:#FEFCE8;color:#111111');
  });

  it('renders custom bgGradient and bgImage with overlay, focus, and XSS protection', () => {
    const { site: base, sec } = procedural();

    const gradSite = updateSection(base, sec.id, {
      style: { ...sec.style, bgGradient: { from: '#1E3A8A', to: '#7C3AED', angle: 90 } },
    });
    const gradHtml = renderDocument(gradSite, gradSite.pages[0]!, { target: 'html', locale: 'en' });
    expect(gradHtml).toContain('background:linear-gradient(90deg,#1E3A8A,#7C3AED);color:#ffffff');

    const imgSite = updateSection(base, sec.id, {
      style: { ...sec.style, bgImage: { src: '/assets/uploads/hero.webp', overlay: 0.6, focus: { x: 30, y: 70 } } },
    });
    const imgHtml = renderDocument(imgSite, imgSite.pages[0]!, { target: 'html', locale: 'en' });
    expect(imgHtml).toContain('rgba(0,0,0,0.6)');
    expect(imgHtml).toContain('url(&quot;/assets/uploads/hero.webp&quot;) 30% 70%/cover no-repeat');

    const xssSec = { ...sec, style: { ...sec.style, bgImage: { src: 'javascript:alert(1)', overlay: 0.5 } } };
    expect(sectionBgStyle(xssSec, { asset: (p: string) => p } as never)).toBeUndefined();
  });

  it('preserves Section Backgrounds v2 when switching Pro -> Beginner (safe policy)', () => {
    const { site: base, sec } = procedural();
    const edited = updateSection(base, sec.id, {
      style: { ...sec.style, bgGradient: { from: '#1E293B', to: '#0F172A', angle: 120 } },
    });
    const after = applyGuardrails(edited, 'beginner', { policy: 'safe' }).site;
    expect(after.pages[0]!.sections.find((x) => x.id === sec.id)!.style.bgGradient).toEqual({ from: '#1E293B', to: '#0F172A', angle: 120 });
  });
});
