// Shared RAF-coalesced MutationObserver dispatcher for catalogue cover updates.
// Replaces per-template document.body / documentElement observers with 2 guarded observers.
const listeners = new Set();
let started = false;
let scheduled = false;
let flushing = false;

function flush() {
  scheduled = false;
  if (flushing) return;
  flushing = true;
  try {
    for (const fn of listeners) {
      try { fn(); } catch {}
    }
  } finally {
    flushing = false;
  }
}

function schedule() {
  if (flushing || scheduled) return;
  scheduled = true;
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(flush);
  else queueMicrotask(flush);
}

function ensureStarted() {
  if (started || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  started = true;
  const target = document.getElementById('root') || document.body || document.documentElement;
  new MutationObserver(schedule).observe(target, { childList: true, subtree: true });
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

export function onCatalogueChange(fn) {
  listeners.add(fn);
  ensureStarted();
  if (typeof document !== 'undefined') {
    flushing = true;
    try { fn(); } finally { flushing = false; }
  }
}
