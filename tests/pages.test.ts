/** Part 3: page management — rename, duplicate, reorder, URL change with link updates, delete with link report. */
import { describe, expect, it } from 'vitest';
import { addPage, changePageSlug, duplicatePage, emptyCanvas, linksToPage, movePage, pageHref, removePage, renamePage, createSection, type Site } from '../src/core';

function fourPages(): Site {
  let s = emptyCanvas(['en', 'ru'], 'Studio');
  for (const t of ['Services', 'Portfolio', 'Contact']) s = addPage(s, t).site;
  // A button on the home page and a footer link that point to /portfolio, plus an anchor link.
  const cta = createSection('cta', s.meta.locales, { props: { heading: { en: 'See our work' }, cta: { label: { en: 'Portfolio' }, href: '/portfolio' }, secondaryCta: { label: { en: 'Contact' }, href: '/contact#form' } } });
  s.pages[0]!.sections.push(cta);
  s.layout.footer!.props.columns = [{ title: { en: 'Pages' }, links: [{ label: { en: 'Work' }, href: '/portfolio/' }] }];
  return s;
}

describe('page management', () => {
  it('pageHref matches /slug, /slug/, /slug#anchor only', () => {
    expect(pageHref('/portfolio', 'portfolio')).toBe(true);
    expect(pageHref('/portfolio/', 'portfolio')).toBe(true);
    expect(pageHref('/portfolio#top', 'portfolio')).toBe(true);
    expect(pageHref('/portfolio-old', 'portfolio')).toBe(false);
    expect(pageHref('https://x.test/portfolio', 'portfolio')).toBe(false);
  });

  it('lists every link to a page (menu, sections, footer)', () => {
    const s = fourPages();
    const l = linksToPage(s, 'portfolio', 'en');
    expect(l.map((x) => x.where).sort()).toEqual(['footer', 'menu', 'page']);
  });

  it('changing a URL updates the menu, buttons, footer links and keeps anchors', () => {
    const s = fourPages();
    const r = changePageSlug(s, s.pages.find((p) => p.slug === 'portfolio')!.id, 'Our Work');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.updatedLinks).toBe(3);
    expect(r.site.pages.map((p) => p.slug)).toContain('our-work');
    expect(linksToPage(r.site, 'portfolio')).toEqual([]);
    expect(linksToPage(r.site, 'our-work').length).toBe(3);
    const c = changePageSlug(r.site, r.site.pages.find((p) => p.slug === 'contact')!.id, 'get-in-touch');
    expect(c.ok && JSON.stringify(c.site)).toContain('"/get-in-touch#form"');
  });

  it('rejects taken, empty or home URLs without changing anything', () => {
    const s = fourPages();
    const id = s.pages.find((p) => p.slug === 'services')!.id;
    expect(changePageSlug(s, id, 'contact')).toEqual({ ok: false, error: 'taken' });
    expect(changePageSlug(s, id, '!!!')).toEqual({ ok: false, error: 'format' });
    expect(changePageSlug(s, s.pages[0]!.id, 'start')).toEqual({ ok: false, error: 'home' });
  });

  it('deleting a page removes it from the menu; other links are reported, then kept or pointed home', () => {
    const s = fourPages();
    const id = s.pages.find((p) => p.slug === 'portfolio')!.id;
    const kept = removePage(s, id);
    expect(kept.navigation.some((n) => n.href === '/portfolio')).toBe(false);
    expect(linksToPage(kept, 'portfolio').map((x) => x.where).sort()).toEqual(['footer', 'page']); // QA will report them
    const home = removePage(s, id, { retargetLinks: true });
    expect(linksToPage(home, 'portfolio')).toEqual([]);
    expect(home.pages.length).toBe(3);
    expect(removePage(s, s.pages[0]!.id)).toBe(s); // home cannot be removed
  });

  it('rename, duplicate and reorder pages', () => {
    let s = fourPages();
    const svc = s.pages.find((p) => p.slug === 'services')!.id;
    s = renamePage(s, svc, 'en', 'What we do');
    expect(s.pages.find((p) => p.id === svc)!.title.en).toBe('What we do');
    expect(s.navigation.find((n) => n.href === '/services')!.label.en).toBe('What we do');
    const d = duplicatePage(s, svc);
    const copy = d.site.pages.find((p) => p.id === d.id)!;
    expect(copy.slug).toBe('services-copy');
    expect(new Set(d.site.pages.flatMap((p) => p.sections.map((x) => x.id))).size).toBe(d.site.pages.flatMap((p) => p.sections).length);
    expect(d.site.navigation.length).toBe(s.navigation.length); // menu unchanged
    const moved = movePage(d.site, d.id, 1);
    expect(moved.pages.findIndex((p) => p.id === d.id)).toBe(d.site.pages.findIndex((p) => p.id === d.id) + 1);
    expect(movePage(moved, moved.pages[0]!.id, 1)).toBe(moved); // home stays first
    expect(movePage(moved, moved.pages[1]!.id, -1)).toBe(moved);
  });
});
