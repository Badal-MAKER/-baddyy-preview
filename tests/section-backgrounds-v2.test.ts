import { describe, expect, it } from 'vitest';
import { renderDocument, templateById } from '../src/core';
import { exportHtml, exportNext, siteCss } from '../src/export';
import { readSectionBg, sectionBgCss, writeSectionBg } from '../src/export/section-bg';
import '../src/catalogue';

describe('Section Backgrounds v2', () => {
  const buildWithCardsSection = () => {
    const site = templateById('saas')!.build();
    const sec = site.pages[0]!.sections.find((x) => x.type === 'features' && x.variant === 'cards')!;
    return { site, sec };
  };

  it('produces zero-diff CSS when no section uses v2 backgrounds', () => {
    const { site } = buildWithCardsSection();
    expect(sectionBgCss(site)).toBe('');
  });

  it('emits solid HEX colour with automatic contrast in HTML, siteCss and Next.js export', () => {
    const { site, sec } = buildWithCardsSection();
    sec.attrs.data = writeSectionBg(sec, { bgColor: '#0F172A' });
    expect(readSectionBg(sec)).toEqual({ bgColor: '#0F172A' });

    const html = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', inlineCss: siteCss(site) });
    expect(html).toContain(`data-bg-id="${sec.id}"`);
    expect(html).toContain(`[data-bg-id="${sec.id}"]{background-color:#0F172A!important;color:#ffffff!important}`);

    const exported = exportHtml(site, { badge: false, admin: false });
    expect(String(exported.get('assets/site.css'))).toContain(`background-color:#0F172A!important;color:#ffffff!important`);

    const next = exportNext(site, { badge: false, admin: false });
    expect(String(next.files.get('app/globals.css'))).toContain(`background-color:#0F172A!important;color:#ffffff!important`);
  });

  it('emits 2-stop gradient with angle and light contrast for light palettes', () => {
    const { site, sec } = buildWithCardsSection();
    sec.attrs.data = writeSectionBg(sec, { bgGradient: { from: '#F8FAFC', to: '#E2E8F0', angle: 90 } });
    const css = sectionBgCss(site);
    expect(css).toContain('linear-gradient(90deg,#F8FAFC,#E2E8F0)!important;color:#111111!important');
  });

  it('emits background image with overlay and blocks javascript: URLs', () => {
    const { site, sec } = buildWithCardsSection();
    sec.attrs.data = writeSectionBg(sec, { bgImage: { src: '/assets/art-hero.svg', overlay: 0.6 } });
    const css = sectionBgCss(site);
    expect(css).toContain('rgba(0,0,0,0.6)');
    expect(css).toContain('url("/assets/art-hero.svg")');

    sec.attrs.data = writeSectionBg(sec, { bgImage: { src: 'javascript:alert(1)', overlay: 0.5 } });
    expect(sectionBgCss(site)).toBe('');
  });
});
