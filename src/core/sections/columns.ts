/**
 * "Columns & blocks" section: free composition inside a grid. Each column holds a stack of blocks
 * (heading, text, image, button, link, list); blocks move up/down inside a column and left/right
 * between columns — the columns are the positions the grid offers. Nothing is ever dropped: removing
 * a column moves its blocks into the neighbouring one.
 */
import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import { cx, h, type VNode } from '../render/vnode';
import { asArr, asImg, asL, asLink, has, heading, image, isDarkBg, isObj, mutedCls, para, shell } from './kit';

export type BlockKind = 'heading' | 'text' | 'image' | 'button' | 'link' | 'list';
export const BLOCK_KINDS: BlockKind[] = ['heading', 'text', 'image', 'button', 'link', 'list'];
export interface GridPosition { column: number; row: number; width: number }
export interface Block { position?: GridPosition; kind: BlockKind; text?: Record<string, string>; image?: Record<string, unknown>; link?: { label: Record<string, string>; href: string } }
export interface Column { blocks: Block[] }

export const MAX_COLUMNS = 4;

export function readGridPosition(value: unknown): GridPosition | undefined {
  if (!isObj(value)) return undefined;
  const { column, row, width } = value;
  if (typeof column !== 'number' || !Number.isInteger(column) || column < 1 || column > 12
    || typeof row !== 'number' || !Number.isInteger(row) || row < 1 || row > 48
    || typeof width !== 'number' || !Number.isInteger(width) || width < 1 || width > 13 - column) return undefined;
  return { column, row, width };
}

/** Columns as stored in props (tolerates partial / old data). */
export function readColumns(props: Record<string, unknown>): Column[] {
  return asArr(props.cols).map((c) => ({ blocks: asArr(c.blocks).filter((b) => typeof b.kind === 'string') as unknown as Block[] }));
}

const clone = (cols: Column[]) => cols.map((c) => ({ blocks: [...c.blocks] }));

export function addBlock(cols: Column[], col: number, block: Block): Column[] {
  const next = clone(cols);
  next[col]?.blocks.push(block);
  return next;
}

export function removeBlock(cols: Column[], col: number, index: number): Column[] {
  const next = clone(cols);
  next[col]?.blocks.splice(index, 1);
  return next;
}

/** Move a block inside its column (delta ±1). */
export function moveBlockInColumn(cols: Column[], col: number, index: number, delta: number): Column[] {
  const list = cols[col]?.blocks;
  const j = index + delta;
  if (!list || j < 0 || j >= list.length) return cols;
  const next = clone(cols);
  const b = next[col]!.blocks;
  [b[index], b[j]] = [b[j]!, b[index]!];
  return next;
}

/** Move a block to another column (appended at the end of the target column). */
export function moveBlockToColumn(cols: Column[], col: number, index: number, target: number): Column[] {
  if (target < 0 || target >= cols.length || target === col || !cols[col]?.blocks[index]) return cols;
  const next = clone(cols);
  const [b] = next[col]!.blocks.splice(index, 1);
  next[target]!.blocks.push(b!);
  return next;
}

export function addColumn(cols: Column[]): Column[] {
  return cols.length >= MAX_COLUMNS ? cols : [...clone(cols), { blocks: [] }];
}

/** Remove a column; its blocks move to the previous column (or the next one for the first column). */
export function removeColumn(cols: Column[], col: number): Column[] {
  if (cols.length <= 1 || !cols[col]) return cols;
  const next = clone(cols);
  const [gone] = next.splice(col, 1);
  next[Math.max(0, col - 1)]!.blocks.push(...gone!.blocks);
  return next;
}

// ---------------------------------------------------------------- renderer

/** Desktop grids per variant and column count (literal classes for the CSS build). */
const GRID: Record<string, Record<number, string>> = {
  equal: { 1: 'grid grid-cols-1 gap-10', 2: 'grid grid-cols-1 gap-10 md:grid-cols-2', 3: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3', 4: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4' },
  wide: { 1: 'grid grid-cols-1 gap-10', 2: 'grid grid-cols-1 gap-10 md:grid-cols-3', 3: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4', 4: 'grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5' },
};

function renderBlock(s: Section, ctx: RenderCtx, b: Record<string, unknown>, path: string, hLevel: 2 | 3): VNode {
  const text = asL(b.text);
  switch (b.kind) {
    case 'heading':
      return has(ctx, text) ? h(`h${hLevel}`, { class: cx('font-heading font-semibold leading-snug text-balance', hLevel === 2 ? 'text-3xl' : 'text-2xl'), ...ctx.field(s, `${path}.text`) }, ctx.text(s, `${path}.text`, text!)) : null;
    case 'text':
      return has(ctx, text) ? h('p', { class: cx('whitespace-pre-line leading-relaxed', mutedCls(s)), ...ctx.field(s, `${path}.text`) }, ctx.text(s, `${path}.text`, text!)) : null;
    case 'list': {
      const lines = ctx.str(text).split('\n').map((l) => l.trim()).filter(Boolean);
      return lines.length ? h('ul', { class: cx('list-disc space-y-1.5 pl-5 leading-relaxed', mutedCls(s)) }, lines.map((l) => h('li', null, l))) : null;
    }
    case 'image': {
      const img = asImg(b.image);
      return img ? image(ctx, s, img, `${path}.image`, 'h-auto w-full rounded-(--wb-radius) object-cover', '(min-width: 1024px) 40vw, 100vw') : null;
    }
    case 'button':
    case 'link': {
      const l = asLink(b.link);
      if (!l || !ctx.str(l.label)) return null;
      const cls = b.kind === 'button'
        ? isDarkBg(s)
          ? 'inline-flex min-h-11 items-center justify-center rounded-(--wb-button-radius) bg-background px-6 py-3 font-semibold text-text shadow-sm transition hover:opacity-90'
          : 'inline-flex min-h-11 items-center justify-center rounded-(--wb-button-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110'
        : 'inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline';
      return h('div', null, h('a', { class: cls, href: ctx.href(l.href), ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...ctx.field(s, `${path}.link.label`) }, ctx.text(s, `${path}.link.label`, l.label)));
    }
    default:
      return null;
  }
}

export function columnsSection(s: Section, ctx: RenderCtx): VNode {
  const cols = asArr(s.props.cols);
  const n = Math.min(Math.max(cols.length, 1), MAX_COLUMNS);
  const wide = s.variant === 'wide-left' || s.variant === 'wide-right';
  const grid = (wide ? GRID.wide : GRID.equal)![n]!;
  // Section heading is H2; block headings are H3 below it, or H2 when the section has no heading (no skipped levels).
  const head = heading(s, ctx);
  const hLevel: 2 | 3 = head ? 3 : 2;
  const spanAt = s.variant === 'wide-left' ? 0 : s.variant === 'wide-right' ? n - 1 : -1;
  const center = s.style.align === 'center';
  return shell(s, ctx, [
    head || has(ctx, s.props.intro) || has(ctx, s.props.eyebrow)
      ? h('div', { class: cx('mb-10 max-w-3xl', center && 'mx-auto text-center') }, para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent'), head, para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s))))
      : null,
    s.variant === 'freeform' ? h('div', { class: 'wb-freeform', 'data-wb-columns': '12' },
      cols.slice(0, n).flatMap((column, i) => asArr(column.blocks).map((block, j) => {
        const position = readGridPosition(block.position);
        const content = renderBlock(s, ctx, block, `cols.${i}.blocks.${j}`, hLevel);
        if (!content) return null;
        return h('div', { class: 'wb-freeform-block', 'data-wb-column': String(i + 1), style: position
          ? `--wb-grid-column:${position.column};--wb-grid-row:${position.row};--wb-grid-width:${position.width}`
          : undefined }, content);
      }))) : h('div', { class: grid, 'data-wb-columns': String(n) },
      cols.slice(0, n).map((c, i) =>
        h('div', { class: cx('flex flex-col gap-5', i === spanAt && (n === 2 ? 'md:col-span-2' : 'lg:col-span-2')), 'data-wb-column': String(i + 1) },
          asArr(isObj(c) ? c.blocks : []).map((b, j) => renderBlock(s, ctx, b, `cols.${i}.blocks.${j}`, hLevel))))),
  ]);
}
