/** Corvane price request: product page action → contact form with the product selected, in every format. */
import { describe, expect, it } from 'vitest';
import { changePageSlug, detailPages, linksToPage, pageHref, renderPage, templateById, toHtml } from '../src/core';
import { exportSite } from '../src/export';

const site = () => templateById('b2b-commodities')!.build();

describe('price request (RFQ)', () => {
  it('every product page has a real description and a "Request a price" link that keeps its query', () => {
    const s = site();
    const details = detailPages(s).filter((d) => d.collection.id === 'products');
    expect(details.length).toBe(6);
    for (const d of details) {
      for (const target of ['html', 'php', 'next'] as const) {
        const html = toHtml(renderPage(s, d.page, { target }, d).body);
        const href = target === 'next' ? '/contact?product=' : '/contact/?product=';
        expect(html, `${d.item.slug} ${target}`).toContain(`href="${href}`);
        expect(html).toContain('Request a price');
        expect(html).toContain('Typical specification');
        expect(html).toContain('Delivery terms');
      }
      // the query value is an option of the form's product select
      const v = decodeURIComponent(String((d.item.data.cta as { href: string }).href).split('product=')[1]!);
      expect(s.forms[0]!.fields.find((f) => f.name === 'product')!.options).toContain(v);
    }
  });
  it('the form asks for product, quantity and delivery; message is optional', () => {
    const f = site().forms[0]!;
    const req = Object.fromEntries(f.fields.map((x) => [x.name, x.required]));
    expect(req).toMatchObject({ name: true, email: true, company: true, product: true, quantity: true, delivery: true, message: false, consent: true });
    expect(f.submitLabel.en).toBe('Request a price');
  });
  it('a link with a query counts as a link to the page; changing the contact URL updates product actions too', () => {
    expect(pageHref('/contact?product=Steel%20billets', 'contact')).toBe(true);
    expect(pageHref('/contact/?a=1#form', 'contact')).toBe(true);
    expect(pageHref('/contacts?x', 'contact')).toBe(false);
    const s = site();
    expect(linksToPage(s, 'contact').filter((l) => l.where === 'collection').length).toBe(6);
    const r = changePageSlug(s, s.pages.find((p) => p.slug === 'contact')!.id, 'rfq');
    if (!r.ok) throw new Error(r.error);
    const cta = r.site.collections.find((c) => c.id === 'products')!.items.map((i) => (i.data.cta as { href: string }).href);
    expect(cta.every((h) => h.startsWith('/rfq?product='))).toBe(true);
  });
  it('the shared site script pre-fills fields from the query in all three exports', () => {
    for (const kind of ['html', 'php', 'next'] as const) {
      const files = exportSite(site(), kind, { badge: false, admin: kind !== 'html' }).files;
      const js = String(files.get(kind === 'next' ? 'public/site.js' : 'assets/site.js') ?? '');
      expect(js, kind).toContain('URLSearchParams(location.search)');
    }
  });
});
