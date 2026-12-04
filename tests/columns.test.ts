/** Part 3: "Columns & blocks" — blocks move inside and between columns; nothing is lost; renders in every export. */
import { describe, expect, it } from 'vitest';
import {
  addBlock, addColumn, addSection, createSection, emptyCanvas, moveBlockInColumn, moveBlockToColumn, readColumns, removeColumn, renderPage, SECTIONS, toHtml, type Column,
} from '../src/core';
import { audit } from '../src/qa';

const cols = (): Column[] => readColumns(createSection('columns', ['en']).props);
const kinds = (c: Column[]) => c.map((x) => x.blocks.map((b) => b.kind).join(','));

describe('columns & blocks', () => {
  it('default: 2 columns with heading, text, button | image, list', () => {
    expect(kinds(cols())).toEqual(['heading,text,button', 'image,list']);
    expect(SECTIONS.columns.variants.length).toBeGreaterThanOrEqual(3);
  });
  it('moves a block between columns and inside a column; out-of-range moves change nothing', () => {
    const c = cols();
    const moved = moveBlockToColumn(c, 1, 0, 0); // image → left column (appended)
    expect(kinds(moved)).toEqual(['heading,text,button,image', 'list']);
    expect(kinds(moveBlockInColumn(moved, 0, 3, -1))).toEqual(['heading,text,image,button', 'list']);
    expect(moveBlockToColumn(c, 0, 0, 5)).toBe(c);
    expect(moveBlockInColumn(c, 0, 0, -1)).toBe(c);
    expect(kinds(c)).toEqual(['heading,text,button', 'image,list']); // immutable
  });
  it('removing a column moves its blocks to the neighbour; columns capped at 4', () => {
    const c = addColumn(addBlock(cols(), 1, { kind: 'text', text: { en: 'Extra' } }));
    expect(c.length).toBe(3);
    expect(kinds(removeColumn(c, 1))).toEqual(['heading,text,button,image,list,text', '']);
    expect(kinds(removeColumn(c, 0))).toEqual(['image,list,text,heading,text,button', '']);
    expect(addColumn(addColumn(c)).length).toBe(4);
    expect(addColumn(addColumn(addColumn(c))).length).toBe(4);
  });
  it('renders every layout in html / php / next with blocks in their columns and passes the QA audit', () => {
    const s = emptyCanvas(['en'], 'Blocks');
    s.meta.baseUrl = 'https://www.example.com';
    s.seo.organization.email = 'hello@my-company.eu';
    s.pages[0]!.title = { en: 'Blocks demo — a page built from columns' };
    s.pages[0]!.description = { en: 'A page that shows headings, texts, images, buttons, links and lists arranged in grid columns.' };
    // Added the way the editor adds sections (placeholder links are fitted to existing pages).
    let next = addSection(s, s.pages[0]!.id, 'hero').site;
    next = addSection(next, next.pages[0]!.id, 'columns').site;
    Object.assign(s, next);
    s.pages[0]!.sections[0]!.variant = 'centered';
    s.pages[0]!.sections[1]!.props.heading = { en: 'Two columns' };
    expect(JSON.stringify(s.pages[0]!.sections[1]!.props)).toContain('"href":"/"');
    const htmls: string[] = [];
    for (const v of SECTIONS.columns.variants) {
      s.pages[0]!.sections[1]!.variant = v;
      for (const target of ['html', 'php', 'next'] as const) {
        const html = toHtml(renderPage(s, s.pages[0]!, { target }).body);
        expect(html).toContain('data-wb-column="1"');
        expect(html).toContain('data-wb-column="2"');
        if (target === 'html') htmls.push(html);
      }
      for (const kind of ['html', 'php', 'next'] as const) {
        const errs = audit(s, kind, { badge: false, admin: false }).issues.filter((i) => i.severity !== 'info' && i.rule !== 'contact-placeholder' && i.rule !== 'demo-content').map((i) => `${i.rule}: ${i.message.en}`);
        expect(errs, `${v}/${kind}`).toEqual([]);
      }
    }
    expect(new Set(htmls).size).toBe(SECTIONS.columns.variants.length);
    expect(htmls[SECTIONS.columns.variants.indexOf('freeform')]).toContain('data-wb-columns="12"');
    // Block order follows the columns: the image block is rendered inside column 2.
    const col2 = htmls[0]!.split('data-wb-column="2"')[1]!;
    expect(col2).toContain('<img');
  });
});
