/**
 * «Морф» (variant 1, chosen by the owner): the tapped element grows into the next screen.
 *
 * - morphOpen(source, look): a card or tile on the home page grows into the catalogue cover band;
 *   the caller navigates right after, and morphSettle() (called when the catalogue has rendered)
 *   snaps the overlay onto the real cover and fades it out.
 * - morphHome(goHome, niche): the catalogue cover shrinks back into the shelf card it came from.
 *
 * Everything is a fixed overlay above the page, so React keeps rendering normally underneath.
 * With «reduce motion» (or no Web Animations support) nothing animates and navigation is instant.
 */
const EASE = 'cubic-bezier(.3,0,.1,1)';
const coverHeight = () => (innerWidth >= 820 ? 220 : 150);
let overlay = null;
let lastNiche = null;

export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const canAnimate = () => typeof Element !== 'undefined' && 'animate' in Element.prototype && !prefersReducedMotion();
const frames = n => new Promise(done => {
  const step = left => (left ? requestAnimationFrame(() => step(left - 1)) : done());
  step(n);
});
const box = rect => ({ left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' });
const headerBottom = () => Math.max(0, document.querySelector('#root header')?.getBoundingClientRect().bottom || 0);

function makeOverlay(color, image) {
  overlay?.remove();
  const node = document.createElement('div');
  node.className = 'baddyy-morph';
  node.setAttribute('aria-hidden', 'true');
  node.style.background = color;
  if (image) {
    const img = document.createElement('img');
    img.src = image;
    img.alt = '';
    node.append(img);
  }
  document.body.append(node);
  return node;
}

/** Grow `source` toward the cover band. Returns false when it did not animate. */
export function morphOpen(source, { color, image, niche = null }) {
  lastNiche = niche;
  if (!source || !canAnimate()) return false;
  const node = overlay = makeOverlay(color, image);
  const to = { left: '0px', top: headerBottom() + 'px', width: innerWidth + 'px', height: coverHeight() + 'px', borderRadius: '0px' };
  node.animate([{ ...box(source.getBoundingClientRect()), borderRadius: '18px' }, to], { duration: 520, easing: EASE, fill: 'forwards' });
  node.querySelector('img')?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: 'ease-in', fill: 'forwards' });
  return true;
}

/** The catalogue has rendered: land the overlay on the real cover, then dissolve it. */
export async function morphSettle() {
  const node = overlay;
  if (!node) return;
  overlay = null;
  await Promise.all(node.getAnimations().map(animation => animation.finished.catch(() => {})));
  window.scrollTo(0, 0);
  await frames(1);
  const cover = document.querySelector('.baddyy-cat-cover');
  if (cover) {
    const rect = cover.getBoundingClientRect();
    await node.animate([{ ...box(node.getBoundingClientRect()), borderRadius: '0px' }, { ...box(rect), borderRadius: getComputedStyle(cover).borderRadius }],
      { duration: 200, easing: EASE, fill: 'forwards' }).finished.catch(() => {});
  }
  await node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
  node.remove();
}

/** Back to the home page: the cover shrinks into the shelf card of the niche we came from. */
export async function morphHome(goHome) {
  const niche = lastNiche;
  lastNiche = null;
  const cover = document.querySelector('.baddyy-cat-cover');
  if (!cover || !canAnimate()) { goHome(); return; }
  const from = cover.getBoundingClientRect();
  const node = makeOverlay(getComputedStyle(cover).backgroundColor, null);
  Object.assign(node.style, box(from));
  goHome();
  await frames(3);
  const card = niche && document.querySelector(`.baddyy-shelf a[data-niche="${CSS.escape(niche)}"]`);
  if (card) {
    card.scrollIntoView({ block: 'center' });
    card.focus({ preventScroll: true });
    await frames(1);
    await node.animate([{ ...box(from), borderRadius: '0px', opacity: 1 }, { ...box(card.getBoundingClientRect()), borderRadius: '18px', opacity: .25 }],
      { duration: 480, easing: EASE, fill: 'forwards' }).finished.catch(() => {});
  } else {
    await node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.catch(() => {});
  }
  node.remove();
}

export const morphEase = EASE;
export const animatable = canAnimate;
