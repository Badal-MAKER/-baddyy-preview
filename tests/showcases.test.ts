/** Showcase templates (Part 4): actions named by what they do, every pre-filled choice exists, no unbacked claims. */
import { describe, expect, it } from 'vitest';
import { detailPages, templateById, type Site } from '../src/core';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';

/** Every {label, href} in pages and collection items. */
function links(site: Site): { label: string; href: string }[] {
  const out: { label: string; href: string }[] = [];
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== 'object') return;
    const o = v as Record<string, unknown>;
    if (typeof o.href === 'string' && o.label && typeof o.label === 'object') out.push({ label: String((o.label as Record<string, string>).en), href: o.href });
    Object.values(o).forEach(walk);
  };
  site.pages.forEach((p) => walk(p.sections));
  site.collections.forEach((c) => walk(c.items));
  return out;
}

/** Each ?field=value link targets an existing page whose form has that field and (for selects) that option. */
function prefillsResolve(site: Site) {
  for (const l of links(site).filter((x) => x.href.includes('?'))) {
    const [path, query] = l.href.split('?') as [string, string];
    const page = site.pages.find((p) => `/${p.slug}` === path.replace(/\/$/, ''));
    expect(page, l.href).toBeTruthy();
    const formId = page!.sections.find((s) => s.type === 'contact')!.props.form as string;
    const form = site.forms.find((f) => f.id === formId)!;
    for (const [k, v] of new URLSearchParams(query)) {
      const f = form.fields.find((x) => x.name === k);
      expect(f, `${l.href}: field ${k}`).toBeTruthy();
      if (f!.type === 'select') expect(f!.options, `${l.href}: option ${v}`).toContain(v);
    }
  }
}

const PAYMENT = /\b(buy|checkout|add to cart|pay now|book now)\b|купить|оплатить сейчас|в корзину/i;

describe('Sprintvale', () => {
  const s = templateById('saas')!.build();
  it('hero shows the original product-UI illustration', () => {
    const hero = s.pages[0]!.sections.find((x) => x.type === 'hero')!;
    expect((hero.props.image as { src: string }).src).toBe('/assets/img/wb-ui-1.svg');
    expect(exportSite(s, 'html', { badge: false, admin: false }).files.has('assets/img/wb-ui-1.svg')).toBe(true);
  });
  it('no certificates; pricing and contact actions resolve to existing form choices', () => {
    expect(JSON.stringify(s)).not.toMatch(/SOC ?2|Type II|ISO 27001|certified/i);
    prefillsResolve(s);
    const labels = links(s).map((l) => l.label);
    expect(labels).toEqual(expect.arrayContaining(['See plans', 'Book a demo', 'Request free access', 'Request a Pro trial', 'Contact sales']));
    expect(labels).not.toContain('Start free');
  });
});

describe('Emberfold Cookware', () => {
  const s = templateById('shop-dtc-product')!.build();
  it('bundles and items lead to the order form with the choice filled in; no buy/payment wording', () => {
    prefillsResolve(s);
    const bundles = links(s).filter((l) => l.href.startsWith('/order?bundle='));
    expect(bundles.length).toBe(3 + 5); // three bundles + five shop items
    for (const l of links(s)) expect(l.label, l.label).not.toMatch(PAYMENT);
    for (const d of detailPages(s)) expect(d.item.data.cta).toBeTruthy();
    const ru = JSON.stringify(s.pages.map((p) => p.sections));
    expect(ru).not.toMatch(/Купить/);
    expect(ru).toContain('No online payment here');
  });
  it('the order form asks for bundle and delivery address; it is a separate form from Help', () => {
    const order = s.forms.find((f) => f.id === 'order')!;
    expect(order.fields.map((f) => f.name)).toEqual(['name', 'email', 'phone', 'bundle', 'items', 'address', 'message', 'consent']);
    expect(order.submitLabel.en).toBe('Send order request');
    expect(s.forms.map((f) => f.id)).toEqual(['contact', 'order']);
  });
  it('exports pass QA without errors in all formats', () => {
    for (const kind of ['html', 'php', 'next'] as const) {
      const r = audit({ ...s, meta: { ...s.meta, baseUrl: 'https://www.example.org' } }, kind, { badge: false, admin: kind !== 'html' });
      expect(r.issues.filter((i) => i.severity === 'error').map((i) => i.message.en), kind).toEqual([]);
    }
  });
});
