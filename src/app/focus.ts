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

/** Scroll the field into view once its panel has rendered; opens collapsed parents and flashes a ring. */
export function revealPath(path: string, tries = 12): void {
  const el = document.querySelector<HTMLElement>(`[data-wb-path="${CSS.escape(path)}"]`);
  if (!el) { if (tries > 0) setTimeout(() => revealPath(path, tries - 1), 80); return; }
  pending = null;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details') ?? null) d.open = true;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.add('wb-focus-flash');
  setTimeout(() => el.classList.remove('wb-focus-flash'), 2200);
  el.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
}
