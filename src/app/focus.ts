/**
 * "Show me where to change this": a tap on a photo in the canvas opens the panel that edits it
 * (section properties or a collection record in Data), scrolls to the field and highlights it.
 * On phones the editor also switches to the Panels tab.
 */
export type FocusTarget =
  | { panel: 'inspector'; path: string }
  | { panel: 'data'; collection: string; item: string; path: string };

let pending: FocusTarget | null = null;

export const FOCUS_EVENT = 'baddyy:focus';

export function requestFocus(target: FocusTarget): void {
  pending = target;
  window.dispatchEvent(new CustomEvent(FOCUS_EVENT, { detail: target }));
}

export function peekFocus(): FocusTarget | null {
  return pending;
}

/** The field for a path, or for its nearest parent (a canvas `cta.label` lives in the `cta` link field). */
function fieldFor(path: string): HTMLElement | null {
  for (let p = path; p; p = p.includes('.') ? p.slice(0, p.lastIndexOf('.')) : '') {
    const el = document.querySelector<HTMLElement>(`[data-wb-path="${CSS.escape(p)}"]`);
    if (el) return el;
  }
  return null;
}

/** Scroll the field into view once its panel has rendered; opens collapsed parents and flashes a ring.
 *  `focus: false` only shows it (used while the person types on the canvas, which must keep the caret). */
export function revealPath(path: string, tries = 12, opts: { focus?: boolean } = {}): void {
  const el = fieldFor(path);
  if (!el) { if (tries > 0) setTimeout(() => revealPath(path, tries - 1, opts), 80); return; }
  pending = null;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details') ?? null) d.open = true;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.remove('wb-focus-flash'); void el.offsetWidth;
  el.classList.add('wb-focus-flash');
  setTimeout(() => el.classList.remove('wb-focus-flash'), 2200);
  if (opts.focus !== false) el.querySelector<HTMLElement>('button, input, textarea, select')?.focus({ preventScroll: true });
}

// Two-way link between the panel and the canvas: hovering a field outlines what it changes on the page.
export const HIGHLIGHT_EVENT = 'baddyy:highlight';
/** `field` is `sectionId|path` (as on the canvas), or null to clear. */
export function highlightOnCanvas(field: string | null): void {
  window.dispatchEvent(new CustomEvent(HIGHLIGHT_EVENT, { detail: field }));
}
/** The canvas shows a field the person is editing there: the panel scrolls to it without taking focus. */
export const PEEK_EVENT = 'baddyy:peek';
export function peekField(path: string): void {
  window.dispatchEvent(new CustomEvent(PEEK_EVENT, { detail: path }));
}

// Proportions of each photo's frame as laid out on the canvas (reported by the preview), so cropping
// can offer «Fit the block». Keyed by the rendered src (data: URIs are long, so length + tail).
const aspects = new Map<string, number>();
const keyOf = (src: string) => `${src.length}:${src.slice(-96)}`;
/** Entries come from the canvas as { k: length + ':' + last 96 chars of src, w, h } (see Canvas EDITOR_JS). */
export function setSlotAspects(list: { k: string; w: number; h: number }[]): void {
  for (const x of list) if (x.w > 20 && x.h > 20 && typeof x.k === 'string') aspects.set(x.k, x.w / x.h);
}
export function slotAspect(src: string): number | undefined { return aspects.get(keyOf(src)); }
